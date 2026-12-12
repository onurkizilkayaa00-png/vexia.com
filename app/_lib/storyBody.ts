// Haberin tam metni (Read full story): ilk ihtiyaçta yazılır ve veritabanına kaydedilir. Yalnızca sunucuda.
// Hem /api/story-body hem de haber sayfası (Google tam metni görsün diye) bunu kullanır.
// Vercel ortam değişkenleri: SUPABASE_URL, SUPABASE_SECRET_KEY, GROQ_API_KEY

const DB = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const DB_KEY = process.env.SUPABASE_SECRET_KEY || '';
const GROQ_KEY = process.env.GROQ_API_KEY || '';
const MODELS = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b'];
const BLOCKED = ['haberler.com', 'sondakika.com'];

const LANG_NAMES: Record<string, string> = {
  en: 'English', tr: 'Turkish', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese (Brazilian)', ar: 'Arabic',
};

export const bodyConfigured = () => !!(DB && DB_KEY && GROQ_KEY);

function db(path: string, init: RequestInit = {}) {
  return fetch(`${DB}/rest/v1/${path}`, {
    ...init,
    cache: 'no-store',
    headers: { apikey: DB_KEY, 'content-type': 'application/json', ...(init.headers || {}) },
  });
}

function stripTags(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

async function pageText(url: string): Promise<string> {
  try {
    const host = new URL(url).hostname;
    if (BLOCKED.some((d) => host === d || host.endsWith(`.${d}`))) return '';
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(url, { signal: ctrl.signal, headers: { 'user-agent': 'Mozilla/5.0 (compatible; TheVexiaBot/1.0)' } });
    clearTimeout(t);
    if (!res.ok) return '';
    const html = await res.text();
    return [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => stripTags(m[1]))
      .filter((p) => p.length > 60 && !/cookie|subscribe|newsletter|sign up|abonne|çerez|abone/i.test(p))
      .join('\n')
      .slice(0, 3000);
  } catch {
    return '';
  }
}

async function groq(system: string, user: string): Promise<string> {
  for (const model of MODELS) {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { authorization: `Bearer ${GROQ_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 2200,
        ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : {}),
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });
    if (!res.ok) continue; // sınıra takıldıysa sıradaki model
    const data = await res.json().catch(() => null);
    const content: string = data?.choices?.[0]?.message?.content || '';
    try {
      const body = String(JSON.parse(content.match(/\{[\s\S]*\}/)?.[0] || content).body || '').trim();
      if (body.length > 300) return body;
    } catch {
      /* sıradaki model */
    }
  }
  throw new Error('ai');
}

type Prep = { done: string } | { system: string; user: string };

async function prepare(id: string, lang: string, plain = false): Promise<Prep> {
  const res = await db(
    `stories?select=id,sources,story_translations(lang,title,summary,body)&id=eq.${id}&status=eq.published&limit=1`
  );
  const story = (await res.json().catch(() => []))?.[0];
  if (!story) throw new Error('not found');
  const tr = story.story_translations.find((t: { lang: string }) => t.lang === lang);
  if (!tr) throw new Error('not found');
  if (tr.body) return { done: tr.body };

  const raws = await db(`raw_items?select=title,description,url&story_id=eq.${id}&limit=6`).then((r) => r.json()).catch(() => []);
  const urls: string[] = [...new Set<string>([...(story.sources || []).map((s: { url: string }) => s.url), ...raws.map((r: { url: string }) => r.url)])].slice(0, 3);
  const texts = await Promise.all(urls.map(pageText));

  const material = [
    ...raws.map((r: { title: string; description?: string }, i: number) => `REPORT ${i + 1}: ${r.title}\n${r.description || ''}`),
    ...texts.filter(Boolean).map((t, i) => `SOURCE TEXT ${i + 1}:\n${t}`),
  ].join('\n\n');

  const system = `You are a reporter at The Vexia, a news site for a young, global audience.
Rules: use ONLY facts found in the material. Never invent names, numbers, quotes, dates or events.
Write entirely in your own words; never copy sentences. Keep "reportedly", "according to", "alleged" where the material uses them.
Clear, lively, neutral; no opinions, no clickbait. Respond with one JSON object only.`;
  const user = `Headline: ${tr.title}
Brief: ${tr.summary}

MATERIAL:
${material.slice(0, 9000)}

Write the full story in ${LANG_NAMES[lang]} (native, natural ${LANG_NAMES[lang]}), 5 to 7 short paragraphs, 280-450 words.
Start with what happened, then context and background, reactions, and what happens next — only as far as the material supports. Do not repeat the brief word for word. No headline, no list, no markdown.
${plain ? 'Return only the story text: paragraphs separated by one blank line, nothing before or after.' : 'Return: {"body": "paragraph 1\\n\\nparagraph 2\\n\\n..."}'}`;
  return { system: plain ? system.replace(' Respond with one JSON object only.', ' Respond with the story text only.') : system, user };
}

async function save(id: string, lang: string, body: string) {
  await db(`story_translations?story_id=eq.${id}&lang=eq.${lang}&body=is.null`, {
    method: 'PATCH',
    headers: { prefer: 'return=minimal' },
    body: JSON.stringify({ body, updated_at: new Date().toISOString() }),
  });
}

async function writeBody(id: string, lang: string): Promise<string> {
  const prep = await prepare(id, lang);
  if ('done' in prep) return prep.done;
  const body = await groq(prep.system, prep.user);
  await save(id, lang, body);
  return body;
}

// Akışlı yazım: metin model yazdıkça okuyucuya gönderilir (ilk satır ~1 sn içinde görünür), bitince kaydedilir.
// Aynı model ve aynı kurallar; yalnızca JSON yerine düz metin istenir.
export async function streamBody(id: string, lang: string): Promise<ReadableStream<Uint8Array>> {
  const enc = new TextEncoder();
  const prep = await prepare(id, lang, true);
  if ('done' in prep) {
    const text = prep.done;
    return new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } });
  }
  let upstream: Response | null = null;
  for (const model of MODELS) {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { authorization: `Bearer ${GROQ_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 2200,
        stream: true,
        ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : model.includes('qwen') ? { reasoning_effort: 'none' } : {}),
        messages: [
          { role: 'system', content: prep.system },
          { role: 'user', content: prep.user },
        ],
      }),
    });
    if (res.ok && res.body) { upstream = res; break; } // sınıra takıldıysa sıradaki model
  }
  if (!upstream?.body) throw new Error('ai');
  const reader = upstream.body.getReader();
  const dec = new TextDecoder();
  let buf = '';
  let full = '';
  return new ReadableStream<Uint8Array>({
    async pull(ctrl) {
      // Gelen parçada yazı yoksa (ör. modelin düşünme parçası) göndermeden durma: yazı gelene ya da akış bitene kadar oku.
      // (Workers'ta boş dönen pull bir daha çağrılmaz ve istek takılır.)
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          const body = full.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
          if (body.length > 300) await save(id, lang, body).catch(() => {});
          ctrl.close();
          return;
        }
        buf += dec.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        let out = '';
        for (const line of lines) {
          const m = line.match(/^data: (.*)$/);
          if (!m || m[1] === '[DONE]') continue;
          try {
            const delta = JSON.parse(m[1])?.choices?.[0]?.delta?.content;
            if (delta) out += delta;
          } catch {
            /* yarım satır */
          }
        }
        if (out) {
          full += out;
          ctrl.enqueue(enc.encode(out));
          return;
        }
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });
}


// Cloudflare Workers'ta bir isteğin başlattığı iş başka bir istek tarafından beklenemez (takılır).
// Bu yüzden aynı haber için ortak bekleme (Map) kullanılmaz; her istek kendi işini yapar.
// Çifte yazım zararsız: kayıt yalnızca body boşsa yazılır (bkz. save).
export function storyBody(id: string, lang: string): Promise<string> {
  return writeBody(id, lang);
}

// Sayfa için: en fazla `ms` bekler; yetişmezse yazım arka planda sürer ve sonraki yenilemede görünür
export async function storyBodyWithin(id: string, lang: string, ms: number): Promise<string | null> {
  if (!bodyConfigured()) return null;
  const job = storyBody(id, lang).catch(() => null);
  return Promise.race([job, new Promise<null>((r) => setTimeout(() => r(null), ms))]);
}

// Bir haberin eksik dildeki çevirisini ilk istendiğinde yazar ve kaydeder (yalnızca sunucuda).
// Örn. yalnızca Türkçe yazılmış yerel bir haberde dil Almanca'ya çevrilince çalışır.
// Vercel ortam değişkenleri: SUPABASE_URL, SUPABASE_SECRET_KEY, GROQ_API_KEY

const DB = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const DB_KEY = process.env.SUPABASE_SECRET_KEY || '';
const GROQ_KEY = process.env.GROQ_API_KEY || '';
const MODELS = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b'];

const LANG_NAMES: Record<string, string> = {
  en: 'English', tr: 'Turkish', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese (Brazilian)', ar: 'Arabic',
};

const TR_MAP: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u', ß: 'ss', æ: 'ae', ø: 'o', œ: 'oe' };

function slugify(text: string, max = 80) {
  const s = text
    .toLowerCase()
    .replace(/[çğıöşüâîûßæøœ]/g, (c) => TR_MAP[c] || c)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  return s.slice(0, max).replace(/-+$/g, '') || 'story';
}

const clean = (v: unknown, max: number) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);

function db(path: string, init: RequestInit = {}) {
  return fetch(`${DB}/rest/v1/${path}`, {
    ...init,
    cache: 'no-store',
    headers: { apikey: DB_KEY, 'content-type': 'application/json', ...(init.headers || {}) },
  });
}

// Aynı haber için aynı anda gelen istekler tek çeviriye bağlansın
const pending = new Map<string, Promise<boolean>>();

export function translateEnabled() {
  return Boolean(DB && DB_KEY && GROQ_KEY);
}

async function run(id: string, lang: string): Promise<boolean> {
  const res = await db(`story_translations?select=lang,title,summary,tag,body&story_id=eq.${id}`);
  const rows: { lang: string; title: string; summary: string; tag: string | null; body: string | null }[] = await res.json().catch(() => []);
  if (!Array.isArray(rows) || !rows.length) return false;
  if (rows.some((r) => r.lang === lang)) return true;
  const src = rows.find((r) => r.lang === 'en') || rows[0];

  for (const model of MODELS) {
    const ai = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { authorization: `Bearer ${GROQ_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 1200,
        ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : {}),
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: 'You are a news translator. Translate faithfully and naturally; keep names, numbers and facts exactly. Respond with one JSON object only.',
          },
          {
            role: 'user',
            content: `Translate this news item from ${LANG_NAMES[src.lang] || src.lang} into ${LANG_NAMES[lang]}.
Title: ${src.title}
Summary: ${src.summary}
Tag: ${src.tag || ''}
Return: {"title": "...", "summary": "...", "tag": "1-3 word uppercase section label in ${LANG_NAMES[lang]}"}`,
          },
        ],
      }),
    }).catch(() => null);
    if (!ai?.ok) continue;
    const data = await ai.json().catch(() => null);
    const content: string = data?.choices?.[0]?.message?.content || '';
    let t: { title?: string; summary?: string; tag?: string } = {};
    try {
      t = JSON.parse(content.match(/\{[\s\S]*\}/)?.[0] || content);
    } catch {
      continue;
    }
    if (!t.title || !t.summary) continue;
    const ins = await db('story_translations?on_conflict=story_id,lang', {
      method: 'POST',
      headers: { prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({
        story_id: id,
        lang,
        slug: `${slugify(t.title)}-${id.slice(0, 6)}`,
        title: clean(t.title, 160),
        summary: clean(t.summary, 1200),
        tag: clean(t.tag, 40).toUpperCase() || null,
      }),
    });
    return ins.ok;
  }
  return false;
}

// true: çeviri artık var (yeni yazıldı ya da zaten vardı)
export function ensureTranslation(id: string, lang: string): Promise<boolean> {
  if (!translateEnabled() || !LANG_NAMES[lang]) return Promise.resolve(false);
  const key = `${id}:${lang}`;
  let job = pending.get(key);
  if (!job) {
    job = run(id, lang).catch(() => false).finally(() => pending.delete(key));
    pending.set(key, job);
  }
  return job;
}

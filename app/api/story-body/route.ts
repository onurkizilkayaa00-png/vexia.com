// "Read full story": haberin tam metni ilk okunduğunda yazılır ve veritabanına kaydedilir.
import { LOCALES } from '@/app/_components/i18n';
import { bodyConfigured, storyBody, streamBody } from '@/app/_lib/storyBody';

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!bodyConfigured()) return Response.json({ error: 'not configured' }, { status: 503 });
  const { id, lang, stream } = await req.json().catch(() => ({}));
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id) || !(LOCALES as readonly string[]).includes(lang)) {
    return Response.json({ error: 'bad request' }, { status: 400 });
  }
  try {
    // Okuyucu için akışlı yanıt: metin yazıldıkça gelir
    if (stream) {
      const body = await streamBody(id, lang);
      return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    return Response.json({ body: await storyBody(id, lang) });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    return Response.json({ error: msg }, { status: msg === 'not found' ? 404 : 502 });
  }
}

// Geçici teşhis: Groq akışlı yanıtı her model için dener (GET /api/story-body?probe=1)
export async function GET(req: Request) {
  if (!new URL(req.url).searchParams.get('probe')) return new Response('ok');
  const out: Record<string, string> = {};
  for (const model of ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b']) {
    const t0 = Date.now();
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          model, stream: true, max_tokens: 200,
          ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : { reasoning_effort: 'none' }),
          messages: [{ role: 'user', content: 'Write two short sentences about the sea.' }],
        }),
      });
      const raw = await res.text();
      const content = raw.split('\n').map((l) => { try { return JSON.parse(l.replace(/^data: /, ''))?.choices?.[0]?.delta?.content || ''; } catch { return ''; } }).join('');
      out[model] = `${res.status} ${Date.now() - t0}ms content="${content.slice(0, 80)}" raw="${raw.slice(0, 160).replace(/\n/g, ' ')}"`;
    } catch (e) {
      out[model] = `error ${String(e).slice(0, 100)}`;
    }
  }
  return Response.json(out);
}

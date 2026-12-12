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
    console.error('SB error', e instanceof Error ? e.message : String(e));
    const msg = e instanceof Error ? e.message : 'error';
    return Response.json({ error: msg }, { status: msg === 'not found' ? 404 : 502 });
  }
}


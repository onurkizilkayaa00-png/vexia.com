// Haber ve kategori sayfalarını 5 dakika Cloudflare'in kendi önbelleğinde tutar (ücretsiz).
// Sayfa önbellekteyse Supabase'e ve Worker'a hiç gitmez.
// Ana sayfa, ekonomi/piyasa (ülkeye göre değişir) ve /api önbelleğe alınmaz.
// @ts-ignore .open-next klasörü derleme sırasında oluşur
import openNext from './.open-next/worker.js';

const TTL = 300;
const CACHEABLE = /^\/(?:[a-z]{2}\/)?(?:article|category)\/[^/]/;
const NOT_CACHEABLE = /\/category\/economy(?:\/|$)/;

export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    const url = new URL(request.url);
    const ok =
      request.method === 'GET' &&
      !request.headers.has('range') &&
      CACHEABLE.test(url.pathname) &&
      !NOT_CACHEABLE.test(url.pathname);
    if (!ok) return (openNext as any).fetch(request, env, ctx);

    const cache = (caches as any).default as Cache;
    const key = new Request(url.origin + url.pathname + url.search, { method: 'GET' });
    try {
      const hit = await cache.match(key);
      if (hit) {
        const r = new Response(hit.body, hit);
        r.headers.set('x-vexia-cache', 'HIT');
        return r;
      }
    } catch {}

    const res: Response = await (openNext as any).fetch(request, env, ctx);
    const type = res.headers.get('content-type') || '';
    if (res.status === 200 && type.includes('text/html') && !res.headers.has('set-cookie')) {
      const copy = new Response(res.clone().body, res);
      copy.headers.set('cache-control', `public, max-age=${TTL}`);
      ctx.waitUntil(cache.put(key, copy).catch(() => {}));
    }
    const out = new Response(res.body, res);
    out.headers.set('x-vexia-cache', 'MISS');
    return out;
  },
};

// Haber, kategori ve ana sayfaları Cloudflare'in kendi önbelleğinde tutar (ücretsiz).
// Sayfa 5 dakikadan eskiyse ziyaretçiye YİNE HEMEN gösterilir (en fazla 1 saate kadar), yenisi arkada hazırlanır; ziyaretçi beklemez.
// Ana sayfa ('/') ülkeye, dil çerezine ve bota göre farklı davranır (dil yönlendirmesi, GB/US sürümü): önbellek anahtarı bunları da içerir.
// Ekonomi/piyasa (ülkeye göre değişir) ve /api önbelleğe alınmaz.
// @ts-ignore .open-next klasörü derleme sırasında oluşur
import openNext from './.open-next/worker.js';

const TTL = 300; // bu süreden sonra sayfa 'eski' sayılır ve arkada yenilenir
const MAX = 3600; // bu süreden (1 saat) eski sayfa hiç gösterilmez
const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|vercel/i; // proxy.ts ile aynı
const CACHEABLE = /^\/(?:[a-z]{2}\/)?(?:article|category)\/[^/]/;
const HOME = /^\/(?:[a-z]{2})?$/; // '/', '/tr', '/de' ...
const NOT_CACHEABLE = /\/category\/economy(?:\/|$)/;

export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    const url = new URL(request.url);
    const ok =
      request.method === 'GET' &&
      !request.headers.has('range') &&
      (CACHEABLE.test(url.pathname) || HOME.test(url.pathname)) &&
      !NOT_CACHEABLE.test(url.pathname);
    if (!ok) return (openNext as any).fetch(request, env, ctx);

    const cache = (caches as any).default as Cache;
    // '/' adresi: ülkeye, dil çerezine ve bota göre farklı yanıt verir (yönlendirme / GB-US sürümü); her birinin kendi önbellek kaydı olur
    let extra = '';
    if (url.pathname === '/') {
      const country = (request.headers.get('cf-ipcountry') || '').toUpperCase();
      const ck = /(?:^|;\s*)vx-lang=([^;]*)/.exec(request.headers.get('cookie') || '')?.[1] || '';
      const bot = BOT_UA.test(request.headers.get('user-agent') || '') ? 1 : 0;
      extra = `&__k=${encodeURIComponent(country + '|' + ck + '|' + bot)}`;
    }
    const key = new Request(url.origin + url.pathname + url.search + (url.search ? '&' : '?') + '__v=2' + extra, { method: 'GET' });
    const store = async (res: Response) => {
      const type = res.headers.get('content-type') || '';
      if (res.status === 200 && type.includes('text/html') && !res.headers.has('set-cookie')) {
        const copy = new Response(res.clone().body, res);
        copy.headers.set('cache-control', `public, max-age=${MAX}`);
        copy.headers.set('x-cached-at', String(Date.now()));
        await cache.put(key, copy).catch(() => {});
      }
    };
    try {
      const hit = await cache.match(key);
      if (hit) {
        const age = (Date.now() - Number(hit.headers.get('x-cached-at') || 0)) / 1000;
        if (age < MAX) {
          const r = new Response(hit.body, hit);
          r.headers.set('x-vexia-cache', age < TTL ? 'HIT' : 'STALE');
          if (age >= TTL) {
            // eski sayfa hemen gösterilir, yenisi arkada hazırlanır (aynı anda birden çok yenileme başlamasın diye kısa kilit)
            const lock = new Request(key.url + '&__lock=1', { method: 'GET' });
            if (!(await cache.match(lock))) {
              await cache.put(lock, new Response('1', { headers: { 'cache-control': 'public, max-age=20' } })).catch(() => {});
              ctx.waitUntil(((openNext as any).fetch(request, env, ctx) as Promise<Response>).then(store).catch(() => {}));
            }
          }
          return r;
        }
      }
    } catch {}

    const res: Response = await (openNext as any).fetch(request, env, ctx);
    ctx.waitUntil(store(res.clone()));
    const out = new Response(res.body, res);
    out.headers.set('x-vexia-cache', 'MISS');
    return out;
  },
};

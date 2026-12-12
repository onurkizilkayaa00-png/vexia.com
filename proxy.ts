// Dil yönlendirmesi (Next.js 16'da "middleware" yerine "proxy").
//
// - thevexia.com/...      -> İngilizce sayfa (içeride /en/... olarak açılır, adres çubuğunda /en görünmez)
// - thevexia.com/tr/...   -> Türkçe (ve diğer diller)
// - thevexia.com/en/...   -> ön eksiz adrese kalıcı yönlenir (aynı sayfanın iki adresi olmasın)
// - Ana sayfaya (/) ilk kez gelen ziyaretçi, ülkesine göre kendi diline yönlendirilir.
//   Dil seçiciyle bir dil seçen ziyaretçi o dilde kalır (vx-lang çerezi).
//   Arama motoru botları yönlendirilmez.

import { NextResponse, type NextRequest } from 'next/server';
import { COUNTRY_TO_LOCALE, DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from './app/_components/i18n';

const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|vercel/i;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];

  // /en/... -> /...
  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }

  // /tr/..., /de/... -> olduğu gibi devam
  if (isLocale(first)) return NextResponse.next();

  // Ana sayfada ziyaretçiyi kendi diline yönlendir
  if (pathname === '/') {
    const ua = request.headers.get('user-agent') || '';
    if (!BOT_UA.test(ua)) {
      const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
      const country = (request.headers.get('cf-ipcountry') || request.headers.get('x-vercel-ip-country') || '').toUpperCase();
      const target = isLocale(chosen) ? chosen : COUNTRY_TO_LOCALE[country];
      if (target && target !== DEFAULT_LOCALE) {
        const url = request.nextUrl.clone();
        url.pathname = `/${target}`;
        const res = NextResponse.redirect(url, 307);
        res.headers.set('Vary', 'Cookie');
        return res;
      }
    }
  }

  // İngilizce ana sayfa: İngiltere ve ABD'den gelenler kendi ülke manşetini görür (adres yine "/")
  if (pathname === '/') {
    const country = (request.headers.get('cf-ipcountry') || request.headers.get('x-vercel-ip-country') || '').toUpperCase();
    const edition = country === 'GB' ? 'gb' : country === 'US' ? 'us' : '';
    if (edition) {
      const url = request.nextUrl.clone();
      url.pathname = `/${DEFAULT_LOCALE}/edition/${edition}`;
      url.search = search;
      return NextResponse.rewrite(url);
    }
  }

  // Ön eksiz adres = İngilizce
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Next.js iç dosyaları, Vercel analitiği ve uzantılı dosyalar (sitemap.xml, robots.txt, görseller) hariç her şey
  matcher: ['/((?!_next|_vercel|api|.*\\..*).*)'],
};

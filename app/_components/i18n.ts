// Dil sistemi ayarları: tüm site (sayfalar, proxy.ts, dil seçici) buradan okur.
// Yeni dil eklemek için: LOCALES listesine kodu, LOCALE_NAMES'e adını, istersen COUNTRY_TO_LOCALE'e ülkeleri ekle.
//
// Adres yapısı:
//   İngilizce (varsayılan): thevexia.com/...        (ön ek yok)
//   Diğer diller:           thevexia.com/tr/..., /de/..., /fr/..., /es/..., /pt/..., /ar/...

export const LOCALES = ['en', 'tr', 'de', 'fr', 'es', 'pt', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

// Dil seçicide görünen adlar (her dil kendi dilinde yazılır)
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  tr: 'Türkçe',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  pt: 'Português',
  ar: 'العربية',
};

// Sağdan sola yazılan diller
export const RTL_LOCALES: Locale[] = ['ar'];

// Google'a açık diller. Bir dili kapatmak gerekirse buradan çıkar (o dil noindex olur).
export const INDEXED_LOCALES: Locale[] = ['en', 'tr', 'de', 'fr', 'es', 'pt', 'ar'];

// Kullanıcının seçtiği dilin saklandığı çerez
export const LOCALE_COOKIE = 'vx-lang';

// Ana sayfaya ilk kez gelen ziyaretçi, ülkesine göre bu dile yönlendirilir.
// Listede olmayan ülkeler İngilizce görür.
export const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  // Türkçe
  TR: 'tr', CY: 'tr',
  // Almanca
  DE: 'de', AT: 'de', CH: 'de', LI: 'de', LU: 'de',
  // Fransızca
  FR: 'fr', BE: 'fr', MC: 'fr', SN: 'fr', CI: 'fr', CM: 'fr',
  // İspanyolca
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', GT: 'es', CU: 'es',
  BO: 'es', DO: 'es', HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', PR: 'es',
  // Portekizce
  PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt',
  // Arapça
  SA: 'ar', AE: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar', JO: 'ar', LB: 'ar', IQ: 'ar',
  MA: 'ar', DZ: 'ar', TN: 'ar', LY: 'ar', SY: 'ar', YE: 'ar', SD: 'ar', PS: 'ar',
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

// "/tr/article/x" -> { locale: 'tr', path: '/article/x' }   "/article/x" -> { locale: 'en', path: '/article/x' }
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const seg = pathname.split('/')[1];
  if (isLocale(seg)) {
    const rest = pathname.slice(seg.length + 1);
    return { locale: seg, path: rest || '/' };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || '/' };
}

// Site içi bir adresi verilen dile çevirir. Dış linklere, mailto:, # ve ?'ye dokunmaz.
//   localizeHref('/article/x', 'tr') -> '/tr/article/x'
//   localizeHref('/article/x', 'en') -> '/article/x'
//   localizeHref('/', 'de')          -> '/de'
export function localizeHref(href: string, locale: string | undefined): string {
  if (!href || !href.startsWith('/') || href.startsWith('//')) return href;
  const lang: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const m = href.match(/^([^?#]*)(.*)$/);
  const pathPart = m ? m[1] : href;
  const suffix = m ? m[2] : '';
  const { path } = splitLocale(pathPart || '/');
  if (lang === DEFAULT_LOCALE) return path + suffix;
  return (path === '/' ? `/${lang}` : `/${lang}${path}`) + suffix;
}

// Bir sayfanın canonical adresi ve diğer dillerdeki karşılıkları (hreflang).
// path: dilsiz adres, örn. '/category/economy'
export function langAlternates(path: string, lang: string) {
  const languages: Record<string, string> = {};
  for (const l of INDEXED_LOCALES) languages[l] = localizeHref(path, l);
  languages['x-default'] = localizeHref(path, DEFAULT_LOCALE);
  return { canonical: localizeHref(path, lang), languages };
}

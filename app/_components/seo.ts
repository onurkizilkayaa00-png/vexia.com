// Ortak SEO yardımcıları: site adresi, açıklama kısaltma, breadcrumb şeması.
// Bu dosya: app/_components/seo.ts

export const SITE_URL = 'https://www.thevexia.com';
export const SITE_NAME = 'The Vexia';

// Google açıklaması için 155 karakteri aşmayan, kelime ortasında kesilmeyen metin
export function shorten(text: string, max = 155) {
  const t = (text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

// Breadcrumb şeması (Google arama sonuçlarında "thevexia.com › World" gibi görünür)
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: SITE_URL + it.path,
    })),
  };
}

// <script type="application/ld+json"> içine güvenle yazmak için
export function ldJson(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

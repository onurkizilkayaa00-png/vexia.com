import type { MetadataRoute } from 'next';
import { SITE_URL } from './_components/seo';
import { categoryContent, allBiographySlugs } from '@/app/[lang]/category/[slug]/categoryData';
import { ALL_POEMS, ALL_POETS, poemLang, poetLang } from './_components/poetryData';
import { articlesData, ARTICLE_META } from './_components/articleData';
import { INDEXED_LOCALES, localizeHref } from './_components/i18n';
import { getSitemapStories } from './_lib/live';

// Saatte bir yenilenir (robotun yeni haberleri eklensin)
export const revalidate = 3600;

// Site haritası: Google'a sitedeki tüm sayfaların listesini verir.
// Adres: https://www.thevexia.com/sitemap.xml
// Yeni sayfa, kategori, biyografi, şiir veya haber eklendiğinde liste otomatik güncellenir.

// Kendi klasörü olan özel kategori sayfaları (app/category/... altında)
const SPECIAL_CATEGORIES = [
  'latest', 'economy', 'entertainment', 'movies', 'tv-series', 'imdb', 'videos',
  'biographies', 'poetry', 'poems', 'poets',
];

// Kategori dışındaki sabit sayfalar
const STATIC_PAGES = [
  { path: '/', priority: 1, changeFrequency: 'hourly' as const },
  { path: '/markets', priority: 0.7, changeFrequency: 'hourly' as const },
  { path: '/about', priority: 0.4, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/editorial-standards', priority: 0.4, changeFrequency: 'monthly' as const },
  { path: '/privacy-policy', priority: 0.2, changeFrequency: 'yearly' as const },
  { path: '/terms-of-service', priority: 0.2, changeFrequency: 'yearly' as const },
  { path: '/cookie-preferences', priority: 0.1, changeFrequency: 'yearly' as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const url = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;
  const out: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();
  const add = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'], lastModified: Date = now) => {
    if (seen.has(path)) return;
    seen.add(path);
    out.push({ url: url(path), lastModified, changeFrequency, priority });
  };
  // Her dilde ayrı adres + diğer dillerdeki karşılıkları (hreflang)
  const addAllLangs = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']) => {
    const languages = Object.fromEntries(INDEXED_LOCALES.map((l) => [l, url(localizeHref(path, l))]));
    for (const l of INDEXED_LOCALES) {
      const p = localizeHref(path, l);
      if (seen.has(p)) continue;
      seen.add(p);
      out.push({ url: url(p), lastModified: now, changeFrequency, priority, alternates: { languages } });
    }
  };

  // Her dilde çevrilmiş sayfalar: ana sayfa, kategoriler, piyasalar, kurumsal sayfalar
  STATIC_PAGES.forEach((p) => addAllLangs(p.path, p.priority, p.changeFrequency));
  [...SPECIAL_CATEGORIES, ...Object.keys(categoryContent)].forEach((slug) => addAllLangs(`/category/${slug}`, 0.8, 'hourly'));

  // Robotun haberleri (her dildeki adresiyle)
  for (const st of await getSitemapStories()) {
    const languages = Object.fromEntries(Object.entries(st.slugs).map(([l, slug]) => [l, url(localizeHref(`/article/${slug}`, l))]));
    for (const [l, slug] of Object.entries(st.slugs)) {
      const p = localizeHref(`/article/${slug}`, l);
      if (seen.has(p)) continue;
      seen.add(p);
      out.push({ url: url(p), lastModified: new Date(st.updatedAt), changeFrequency: 'hourly', priority: 0.7, alternates: { languages } });
    }
  }

  // Yalnızca İngilizce olan içerik (örnek haberler, biyografiler, şiirler)
  Object.keys(articlesData).forEach((id) => {
    const published = ARTICLE_META[id]?.published;
    const date = published ? new Date(published) : now;
    add(`/article/${id}`, 0.6, 'daily', isNaN(date.getTime()) ? now : date);
  });

  allBiographySlugs().forEach((slug) => add(`/biography/${slug}`, 0.5, 'monthly'));
  // Şiir ve şair sayfaları yalnızca asıl dillerindeki adresle
  ALL_POEMS.forEach((p) => add(localizeHref(`/poem/${p.slug}`, poemLang(p.slug)), 0.4, 'yearly'));
  ALL_POETS.forEach((p) => add(localizeHref(`/poet/${p.slug}`, poetLang(p.slug)), 0.4, 'monthly'));

  return out;
}

import type { MetadataRoute } from 'next';
import { SITE_URL } from './_components/seo';
import { categoryContent, allBiographySlugs } from '@/app/[lang]/category/[slug]/categoryData';
import { ALL_POEMS, ALL_POETS } from './_components/poetryData';
import { articlesData, ARTICLE_META } from './_components/articleData';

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

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;
  const out: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();
  const add = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'], lastModified: Date = now) => {
    if (seen.has(path)) return;
    seen.add(path);
    out.push({ url: url(path), lastModified, changeFrequency, priority });
  };

  STATIC_PAGES.forEach((p) => add(p.path, p.priority, p.changeFrequency));

  [...SPECIAL_CATEGORIES, ...Object.keys(categoryContent)].forEach((slug) => add(`/category/${slug}`, 0.8, 'hourly'));

  Object.keys(articlesData).forEach((id) => {
    const published = ARTICLE_META[id]?.published;
    const date = published ? new Date(published) : now;
    add(`/article/${id}`, 0.6, 'daily', isNaN(date.getTime()) ? now : date);
  });

  allBiographySlugs().forEach((slug) => add(`/biography/${slug}`, 0.5, 'monthly'));
  ALL_POEMS.forEach((p) => add(`/poem/${p.slug}`, 0.4, 'yearly'));
  ALL_POETS.forEach((p) => add(`/poet/${p.slug}`, 0.4, 'monthly'));

  return out;
}

import { Suspense } from 'react';
import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import SearchClient from './SearchClient';
import { buildSearchIndex, type SearchItem } from '../category/[slug]/categoryData';
import { searchStories } from '@/app/_lib/live';

// app/search/page.tsx  ->  /search?q=aranan-kelime
// Header'daki arama kutusundan yazılan her kelime bu sayfaya gelir.

const baseMeta: Metadata = {
  title: 'Search | The Vexia',
  description: 'Search The Vexia for news, analysis and biographies.',
  robots: { index: false, follow: true },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/search', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/search', lang) } } : {}),
  };
}

export default async function SearchPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ q?: string | string[] }> }) {
  const { lang } = await params;
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q) || '';
  // Arama listesi: sabit içerik + robotun yazdığı gerçek haberler (yazılan kelimeye göre veritabanından, en yeniler önde)
  const items = buildSearchIndex();
  const live: SearchItem[] = q.trim()
    ? (await searchStories(lang, q)).map((s) => ({
        href: `/article/${s.slug}`,
        title: s.title,
        subtitle: s.summary?.slice(0, 600),
        tag: s.tag || s.category.toUpperCase(),
        category: s.category.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()),
        categorySlug: s.category,
        img: s.image || undefined,
        date: s.publishedAt,
      }))
    : [];
  const seen = new Set(live.map((x) => x.href));
  return (
    <Suspense fallback={null}>
      <SearchClient items={[...live, ...items.filter((x) => !seen.has(x.href))]} />
    </Suspense>
  );
}

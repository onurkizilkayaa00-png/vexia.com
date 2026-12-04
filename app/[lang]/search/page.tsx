import { Suspense } from 'react';
import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import SearchClient from './SearchClient';
import { buildSearchIndex } from '../category/[slug]/categoryData';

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

export default function SearchPage() {
  // Arama listesi sunucuda bir kez hazırlanır, tarayıcıya sadece gerekli alanlar gider
  const items = buildSearchIndex();
  return (
    <Suspense fallback={null}>
      <SearchClient items={items} />
    </Suspense>
  );
}

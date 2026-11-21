import { Suspense } from 'react';
import type { Metadata } from 'next';
import SearchClient from './SearchClient';
import { buildSearchIndex } from '../category/[slug]/categoryData';

// app/search/page.tsx  ->  /search?q=aranan-kelime
// Header'daki arama kutusundan yazılan her kelime bu sayfaya gelir.

export const metadata: Metadata = {
  title: 'Search | The Vexia',
  description: 'Search The Vexia for news, analysis and biographies.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  // Arama listesi sunucuda bir kez hazırlanır, tarayıcıya sadece gerekli alanlar gider
  const items = buildSearchIndex();
  return (
    <Suspense fallback={null}>
      <SearchClient items={items} />
    </Suspense>
  );
}

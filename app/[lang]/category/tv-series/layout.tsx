import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/tv-series/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'TV Series: News, Premieres & Reviews | The Vexia',
  description: 'News on the biggest TV series and streaming shows: premiere dates, casting, reviews and IMDb top-rated series.',
  alternates: { canonical: '/category/tv-series' },
  openGraph: {
    title: 'TV Series: News, Premieres & Reviews | The Vexia',
    description: 'News on the biggest TV series and streaming shows: premiere dates, casting, reviews and IMDb top-rated series.',
    url: '/category/tv-series',
    type: 'website',
    siteName: 'The Vexia',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'TV Series', path: '/category/tv-series' }])) }}
      />
      {children}
    </>
  );
}

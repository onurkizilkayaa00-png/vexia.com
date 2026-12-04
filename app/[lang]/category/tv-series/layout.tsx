import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/tv-series/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

const baseMeta: Metadata = {
  title: 'TV Series: News, Premieres & Reviews | The Vexia',
  description: 'News on the biggest TV series and streaming shows: premiere dates, casting, reviews and IMDb top-rated series.',
  openGraph: {
    title: 'TV Series: News, Premieres & Reviews | The Vexia',
    description: 'News on the biggest TV series and streaming shows: premiere dates, casting, reviews and IMDb top-rated series.',
    url: '/category/tv-series',
    type: 'website',
    siteName: 'The Vexia',
  },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/tv-series', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/tv-series', lang) } } : {}),
  };
}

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

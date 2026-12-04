import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/movies/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

const baseMeta: Metadata = {
  title: 'Movies: Film News, Reviews & Box Office | The Vexia',
  description: 'Film news, box office records, casting updates and the stories behind the biggest movies, plus IMDb top-rated lists.',
  openGraph: {
    title: 'Movies: Film News, Reviews & Box Office | The Vexia',
    description: 'Film news, box office records, casting updates and the stories behind the biggest movies, plus IMDb top-rated lists.',
    url: '/category/movies',
    type: 'website',
    siteName: 'The Vexia',
  },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/movies', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/movies', lang) } } : {}),
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Movies', path: '/category/movies' }])) }}
      />
      {children}
    </>
  );
}

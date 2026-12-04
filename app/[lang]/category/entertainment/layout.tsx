import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/entertainment/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

const baseMeta: Metadata = {
  title: 'Entertainment News: Film, TV, Gaming & Culture | The Vexia',
  description: 'The latest entertainment news, from film and television to gaming, stars and pop culture, with IMDb rankings and analysis.',
  openGraph: {
    title: 'Entertainment News: Film, TV, Gaming & Culture | The Vexia',
    description: 'The latest entertainment news, from film and television to gaming, stars and pop culture, with IMDb rankings and analysis.',
    url: '/category/entertainment',
    type: 'website',
    siteName: 'The Vexia',
  },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/entertainment', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/entertainment', lang) } } : {}),
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Entertainment', path: '/category/entertainment' }])) }}
      />
      {children}
    </>
  );
}

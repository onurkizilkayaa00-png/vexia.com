import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/poets/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

const baseMeta: Metadata = {
  title: 'Poets A–Z: Profiles and Their Poems | The Vexia',
  description: 'Explore poets from A to Z: short profiles, birth year, country and their best-known poems.',
  openGraph: {
    title: 'Poets A–Z: Profiles and Their Poems | The Vexia',
    description: 'Explore poets from A to Z: short profiles, birth year, country and their best-known poems.',
    url: '/category/poets',
    type: 'website',
    siteName: 'The Vexia',
  },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/poets', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/poets', lang) } } : {}),
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Poets', path: '/category/poets' }])) }}
      />
      {children}
    </>
  );
}

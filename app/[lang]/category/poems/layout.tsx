import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/poems/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'Poems: Read Classic and Modern Poetry | The Vexia',
  description: 'Browse classic and modern poems by theme, from Shakespeare and Dickinson to Neruda and Angelou.',
  alternates: { canonical: '/category/poems' },
  openGraph: {
    title: 'Poems: Read Classic and Modern Poetry | The Vexia',
    description: 'Browse classic and modern poems by theme, from Shakespeare and Dickinson to Neruda and Angelou.',
    url: '/category/poems',
    type: 'website',
    siteName: 'The Vexia',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Poems', path: '/category/poems' }])) }}
      />
      {children}
    </>
  );
}

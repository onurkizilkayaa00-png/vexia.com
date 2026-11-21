import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '../../_components/seo';

// app/category/poets/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'Poets A–Z: Profiles and Their Poems | The Vexia',
  description: 'Explore poets from A to Z: short profiles, birth year, country and their best-known poems.',
  alternates: { canonical: '/category/poets' },
  openGraph: {
    title: 'Poets A–Z: Profiles and Their Poems | The Vexia',
    description: 'Explore poets from A to Z: short profiles, birth year, country and their best-known poems.',
    url: '/category/poets',
    type: 'website',
    siteName: 'The Vexia',
  },
};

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

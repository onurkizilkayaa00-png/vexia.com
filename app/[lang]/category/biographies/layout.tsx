import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/biographies/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'Biographies: Actors, Singers, Athletes & Directors | The Vexia',
  description: 'Biographies of the people shaping culture, sport and entertainment: careers, early life and key facts.',
  alternates: { canonical: '/category/biographies' },
  openGraph: {
    title: 'Biographies: Actors, Singers, Athletes & Directors | The Vexia',
    description: 'Biographies of the people shaping culture, sport and entertainment: careers, early life and key facts.',
    url: '/category/biographies',
    type: 'website',
    siteName: 'The Vexia',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Biographies', path: '/category/biographies' }])) }}
      />
      {children}
    </>
  );
}

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '../../_components/seo';

// app/category/entertainment/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'Entertainment News: Film, TV, Gaming & Culture | The Vexia',
  description: 'The latest entertainment news, from film and television to gaming, stars and pop culture, with IMDb rankings and analysis.',
  alternates: { canonical: '/category/entertainment' },
  openGraph: {
    title: 'Entertainment News: Film, TV, Gaming & Culture | The Vexia',
    description: 'The latest entertainment news, from film and television to gaming, stars and pop culture, with IMDb rankings and analysis.',
    url: '/category/entertainment',
    type: 'website',
    siteName: 'The Vexia',
  },
};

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

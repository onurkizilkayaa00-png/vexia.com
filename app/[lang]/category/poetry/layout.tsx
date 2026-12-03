import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/poetry/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'Poetry: Poems for a Kinder World | The Vexia',
  description: 'Read timeless and modern poems in a calm, text-first layout. Poems of the month, themes and the poets behind them.',
  alternates: { canonical: '/category/poetry' },
  openGraph: {
    title: 'Poetry: Poems for a Kinder World | The Vexia',
    description: 'Read timeless and modern poems in a calm, text-first layout. Poems of the month, themes and the poets behind them.',
    url: '/category/poetry',
    type: 'website',
    siteName: 'The Vexia',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Poetry', path: '/category/poetry' }])) }}
      />
      {children}
    </>
  );
}

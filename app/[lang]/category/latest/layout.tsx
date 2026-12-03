import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/latest/layout.tsx
// Bu sayfanın Google başlığı, açıklaması ve breadcrumb şeması. Sayfanın tasarımı ./page.tsx içinde (değişmedi).

export const metadata: Metadata = {
  title: 'Latest News | The Vexia',
  description: 'The newest stories from The Vexia across world affairs, politics, economy, technology and culture, updated throughout the day.',
  alternates: { canonical: '/category/latest' },
  openGraph: {
    title: 'Latest News | The Vexia',
    description: 'The newest stories from The Vexia across world affairs, politics, economy, technology and culture, updated throughout the day.',
    url: '/category/latest',
    type: 'website',
    siteName: 'The Vexia',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Latest', path: '/category/latest' }])) }}
      />
      {children}
    </>
  );
}

import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

const description = 'Watch the latest news videos and Shorts from The Vexia: world events, politics, economy, culture and entertainment in minutes.';

const baseMeta: Metadata = {
  title: 'Videos & Shorts: Latest News Videos | The Vexia',
  description,
  openGraph: { title: 'Videos & Shorts | The Vexia', description, url: '/category/videos', type: 'website' },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/videos', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/videos', lang) } } : {}),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const crumbs = breadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Videos', path: '/category/videos' },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      {children}
    </>
  );
}

import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

const description = 'The top 100 movies and top 100 TV series ranked by IMDb rating, with short summaries of every title.';

const baseMeta: Metadata = {
  title: 'IMDb Rankings: Top 100 Movies & TV Series | The Vexia',
  description,
  openGraph: { title: 'IMDb Rankings: Top 100 Movies & TV Series | The Vexia', description, url: '/category/imdb', type: 'website' },
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/imdb', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/imdb', lang) } } : {}),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const crumbs = breadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Entertainment', path: '/category/entertainment' },
    { name: 'IMDb Rankings', path: '/category/imdb' },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      {children}
    </>
  );
}

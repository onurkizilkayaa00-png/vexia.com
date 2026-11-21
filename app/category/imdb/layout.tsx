import type { Metadata } from 'next';
import { breadcrumbLd, ldJson } from '../../_components/seo';

const description = 'The top 100 movies and top 100 TV series ranked by IMDb rating, with short summaries of every title.';

export const metadata: Metadata = {
  title: 'IMDb Rankings: Top 100 Movies & TV Series | The Vexia',
  description,
  alternates: { canonical: '/category/imdb' },
  openGraph: { title: 'IMDb Rankings: Top 100 Movies & TV Series | The Vexia', description, url: '/category/imdb', type: 'website' },
};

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

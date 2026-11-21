import type { Metadata } from 'next';
import { breadcrumbLd, ldJson } from '../../_components/seo';

const description = 'Watch the latest news videos and Shorts from The Vexia: world events, politics, economy, culture and entertainment in minutes.';

export const metadata: Metadata = {
  title: 'Videos & Shorts: Latest News Videos | The Vexia',
  description,
  alternates: { canonical: '/category/videos' },
  openGraph: { title: 'Videos & Shorts | The Vexia', description, url: '/category/videos', type: 'website' },
};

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

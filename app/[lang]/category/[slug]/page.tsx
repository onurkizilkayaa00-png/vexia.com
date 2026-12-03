import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryTemplate from './CategoryTemplate';
import { categoryContent } from './categoryData';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

type Props = { params: Promise<{ lang: string; slug: string }> };

// Sadece categoryData.ts içinde tanımlı kategoriler oluşturulur; diğer adresler 404 verir.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryContent).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = categoryContent[slug];
  if (!content) return {};
  return {
    title: `${content.title} | The Vexia`,
    description: content.description,
    alternates: { canonical: `/category/${slug}` },
    openGraph: {
      title: `${content.title} | The Vexia`,
      description: content.description,
      url: `/category/${slug}`,
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const content = categoryContent[slug];
  if (!content) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: content.title, path: `/category/${slug}` }])) }}
      />
      <CategoryTemplate content={content} />
    </>
  );
}

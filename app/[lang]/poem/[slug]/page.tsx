import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PoemDetail from '@/app/_components/PoemDetail';
import { ALL_POEMS, POETRY_HREF, getPoem } from '@/app/_components/poetryData';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/poem/[slug]/page.tsx  ->  /poem/the-raven
// Tasarım: app/_components/PoemDetail.tsx · Veri: app/_components/poetryData.ts

type Props = { params: Promise<{ lang: string; slug: string }> };

const SITE_URL = 'https://www.thevexia.com';

// Sadece poetryData.ts içindeki şiirlerin sayfaları oluşturulur; diğer adresler 404 verir.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_POEMS.map((p) => ({ slug: p.slug }));
}

function shorten(text: string, max = 155) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const poem = getPoem(slug);
  if (!poem) return {};

  const title = `${poem.title} by ${poem.poet} | Poetry | The Vexia`;
  const description = shorten(`“${poem.title}” by ${poem.poet}. ${poem.lines}`);
  const url = `/poem/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function PoemPage({ params }: Props) {
  const { slug } = await params;
  const poem = getPoem(slug);
  if (!poem) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    genre: 'Poetry',
    name: poem.title,
    url: `${SITE_URL}/poem/${slug}`,
    author: { '@type': 'Person', name: poem.poet, url: `${SITE_URL}/poet/${poem.poetSlug}` },
    keywords: poem.theme,
    publisher: { '@type': 'Organization', name: 'The Vexia', url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson([jsonLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Poetry', path: POETRY_HREF }, { name: poem.title, path: `/poem/${slug}` }])]) }}
      />
      <PoemDetail slug={slug} />
    </>
  );
}

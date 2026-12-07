import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PoemDetail from '@/app/_components/PoemDetail';
import { ALL_POEMS, POETRY_HREF, getPoem , poemLang } from '@/app/_components/poetryData';
import { localizeHref } from '@/app/_components/i18n';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';
import { getDailyPoem } from '@/app/_lib/dailyPoems';

// app/poem/[slug]/page.tsx  ->  /poem/the-raven
// Tasarım: app/_components/PoemDetail.tsx · Veri: app/_components/poetryData.ts

type Props = { params: Promise<{ lang: string; slug: string }> };

const SITE_URL = 'https://www.thevexia.com';

// poetryData.ts'deki şiirler önceden oluşturulur; günün şiirleri (daily_poems) ilk istekte açılır.
export const dynamicParams = true;
export const revalidate = 3600;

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
  const { slug, lang } = await params;
  const daily = getPoem(slug) ? null : await getDailyPoem(slug);
  const poem = getPoem(slug) || daily;
  if (!poem) return {};
  // Asıl dil dışındaki kopyalar Google'a kapalı; standart adres asıl dildeki sayfa
  const native = daily ? daily.lang : poemLang(slug);

  const title = `${poem.title} by ${poem.poet} | Poetry | The Vexia`;
  const description = shorten(`“${poem.title}” by ${poem.poet}. ${poem.lines}`);
  const url = localizeHref(`/poem/${slug}`, native);

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(lang !== native ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url, type: 'article' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function PoemPage({ params }: Props) {
  const { slug } = await params;
  const daily = getPoem(slug) ? null : await getDailyPoem(slug);
  const poem = getPoem(slug) || daily;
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
      <PoemDetail slug={slug} data={daily || undefined} />
    </>
  );
}

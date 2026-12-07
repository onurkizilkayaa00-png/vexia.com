import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PoetProfile from '@/app/_components/PoetProfile';
import { ALL_POETS, POETS_HREF, getPoet, poemsByPoet , poetLang } from '@/app/_components/poetryData';
import { localizeHref } from '@/app/_components/i18n';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/poet/[slug]/page.tsx  ->  /poet/edgar-allan-poe
// Tasarım: app/_components/PoetProfile.tsx · Veri: app/_components/poetryData.ts

type Props = { params: Promise<{ lang: string; slug: string }> };

const SITE_URL = 'https://www.thevexia.com';

// Sadece poetryData.ts içindeki şairlerin sayfaları oluşturulur; diğer adresler 404 verir.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_POETS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const poet = getPoet(slug);
  if (!poet) return {};
  // Asıl dil dışındaki kopyalar Google'a kapalı; standart adres asıl dildeki sayfa
  const native = poetLang(slug);

  const poems = poemsByPoet(slug);
  const title = `${poet.name}: Poems & Profile | The Vexia`;
  const facts = [poet.role, poet.country, poet.born && `born ${poet.born}`].filter(Boolean).join(', ');
  const description = `${poet.name} (${facts}). Read ${poems.length > 1 ? `${poems.length} poems` : 'poetry'} by ${poet.name} on The Vexia${poems[0] ? `, including “${poems[0].title}”` : ''}.`;
  const url = localizeHref(`/poet/${slug}`, native);

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(lang !== native ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url, type: 'profile' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function PoetPage({ params }: Props) {
  const { slug } = await params;
  const poet = getPoet(slug);
  if (!poet) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/poet/${slug}`,
    name: `${poet.name} — Poet Profile`,
    mainEntity: {
      '@type': 'Person',
      name: poet.name,
      jobTitle: poet.role,
      ...(poet.country ? { nationality: { '@type': 'Country', name: poet.country } } : {}),
    },
    publisher: { '@type': 'Organization', name: 'The Vexia', url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson([jsonLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Poets', path: POETS_HREF }, { name: poet.name, path: `/poet/${slug}` }])]) }}
      />
      <PoetProfile slug={slug} />
    </>
  );
}

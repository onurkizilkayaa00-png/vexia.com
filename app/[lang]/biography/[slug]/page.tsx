import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ArticleDetail from '@/app/_components/ArticleDetail';
import { getPersonBiography } from '@/app/_lib/people';
import { allBiographySlugs, getBiography } from '../../category/[slug]/categoryData';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/biography/[slug]/page.tsx  ->  /biography/adam-driver
// Biyografiler: kategori sayfalarındaki "ANALYST / VISIONARY OF THE WEEK" kişileri + Biographies sayfasındaki kartlar.
// Tasarım haber detay sayfasıyla aynı (app/_components/ArticleDetail.tsx).

type Props = { params: Promise<{ lang: string; slug: string }> };

const SITE_URL = 'https://www.thevexia.com';

// categoryData.ts'deki kişiler önceden oluşturulur; robotun yazdığı biyografiler (people tablosu) ilk istekte açılır.
export const dynamicParams = true;
export const revalidate = 600;

export function generateStaticParams() {
  return allBiographySlugs().map((slug) => ({ slug }));
}

// Google açıklaması için 155 karakteri aşmayan, kelime ortasında kesilmeyen metin
function shorten(text: string, max = 155) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const bio = getBiography(slug) || (await getPersonBiography(slug, lang));
  if (!bio) return {};

  const name = bio.person.name;
  const title = `${name} Biography: Life, Career & Facts | The Vexia`;
  const description = shorten(bio.content[0] || bio.subtitle);
  const url = `/biography/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'profile',
      images: [{ url: bio.person.img, alt: bio.person.alt || name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [bio.person.img],
    },
  };
}

export default async function BiographyPage({ params }: Props) {
  const { slug, lang } = await params;
  const fromDb = getBiography(slug) ? null : await getPersonBiography(slug, lang);
  const bio = getBiography(slug) || fromDb;
  if (!bio) notFound();

  // Google'ın kişiyi tanıması için yapılandırılmış veri (Person şeması)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/biography/${slug}`,
    name: `${bio.person.name} Biography`,
    mainEntity: {
      '@type': 'Person',
      name: bio.person.name,
      image: bio.person.img,
      jobTitle: bio.person.role,
      description: bio.subtitle,
      ...(bio.birthYear ? { birthDate: bio.birthYear } : {}),
      ...(bio.country ? { nationality: { '@type': 'Country', name: bio.country } } : {}),
    },
    publisher: { '@type': 'Organization', name: 'The Vexia', url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson([jsonLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Biographies', path: '/category/biographies' }, { name: bio.person.name, path: `/biography/${slug}` }])]) }}
      />
      <ArticleDetail bioSlug={slug} bioData={fromDb || undefined} />
    </>
  );
}

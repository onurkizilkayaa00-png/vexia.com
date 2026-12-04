import { langAlternates, localizeHref } from '@/app/_components/i18n';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryTemplate from './CategoryTemplate';
import { categoryContent, type CategoryContent } from './categoryData';
import { getCategoryLive } from '@/app/_lib/categoryLive';
import { fillVideos, makeTaker } from '@/app/_lib/liveFill';
import { getPagePerson } from '@/app/_lib/people';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

type Props = { params: Promise<{ lang: string; slug: string }> };

// Sadece categoryData.ts içinde tanımlı kategoriler oluşturulur; diğer adresler 404 verir.
export const dynamicParams = false;

// Robotun haberleri 5 dakikada bir tazelenir
export const revalidate = 300;

export function generateStaticParams() {
  return Object.keys(categoryContent).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const content = categoryContent[slug];
  if (!content) return {};
  return {
    title: `${content.title} | The Vexia`,
    description: content.description,
    alternates: langAlternates(`/category/${slug}`, lang),
    openGraph: {
      title: `${content.title} | The Vexia`,
      description: content.description,
      url: localizeHref(`/category/${slug}`, lang),
      type: 'website',
    },
  };
}

// Örnek kutuları sırayla robotun haberleriyle doldur: manşet, yanlar, öne çıkan, trend, bloklar
async function withLive(content: CategoryContent, slug: string, lang: string): Promise<CategoryContent> {
  const [live, person] = await Promise.all([getCategoryLive(slug, lang), getPagePerson(slug, lang)]);
  // Kişi kutusu: gündemdeki gerçek isim (robotun yazdığı biyografi)
  if (person) content = { ...content, person };
  if (!live.stories.length && !live.shorts.length) return content;
  const t = makeTaker(live.stories);
  const hero = t.one(content.top.hero);
  const top = {
    hero,
    leftA: t.one(content.top.leftA),
    leftB: t.one(content.top.leftB),
    rightA: t.one(content.top.rightA),
    rightB: t.one(content.top.rightB),
  };
  const spotlight = t.one(content.spotlight);
  const trending = t.fill(content.trending);
  const blocks = content.blocks.map((b) => ({ ...b, big: t.fill(b.big), small: t.fill(b.small) }));
  return { ...content, top, spotlight, trending, blocks, videos: fillVideos(content.videos, live.shorts) };
}

export default async function CategoryPage({ params }: Props) {
  const { lang, slug } = await params;
  const base = categoryContent[slug];
  if (!base) notFound();
  const content = await withLive(base, slug, lang);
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

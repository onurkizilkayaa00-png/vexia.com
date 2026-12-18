import { permanentRedirect, redirect } from 'next/navigation';
import { cache } from 'react';
import { getArticleExtras, getPool, getShorts, getStoryById, getStoryBySlug, getStorySlugs, type ArticleExtras, type LiveStory } from '@/app/_lib/live';
import { ensureTranslation } from '@/app/_lib/translateStory';
import { categoryHref } from '@/app/_lib/categoryHref';
import type { Metadata } from 'next';
import { localizeHref, INDEXED_LOCALES, LOCALES } from '@/app/_components/i18n';
import ArticleDetail from '@/app/_components/ArticleDetail';
import { ARTICLE_META, resolveArticle, sectionFor } from '@/app/_components/articleData';
import { SITE_NAME, SITE_URL, breadcrumbLd, ldJson, shorten } from '@/app/_components/seo';

// app/article/[id]/page.tsx  ->  /article/haber-adresi
// Google başlığı, açıklaması, paylaşım görseli ve şema burada; tasarım app/_components/ArticleDetail.tsx içinde.

type Props = { params: Promise<{ lang: string; id: string }> };

// Robotun yazdığı haberler 5 dakikada bir tazelenir
export const revalidate = 300;
// Tam metin sayfa açılırken yazılabilsin
export const maxDuration = 60;

const safeDecode = (v: string) => {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

// Adres örnek haberlerden biri değilse veritabanında aranır (aynı istek içinde bir kez)
const findLive = cache(async (lang: string, id: string): Promise<LiveStory | null> => {
  if (resolveArticle(id).known || id.startsWith('bio-')) return null;
  const story = await getStoryBySlug(lang, safeDecode(id));
  // Haber bu dilde yoksa (ör. yalnızca Türkçe yazılmış yerel haber) çevirisi şimdi yazılır
  let s = story;
  if (s && s.lang !== lang && (await ensureTranslation(s.id, lang))) {
    s = (await getStoryById(s.id, lang, 0)) || s;
  }
  // Tam metin varsa sayfanın içinde gelir (robot önemli haberlerin metnini önceden yazar; diğerleri ilk tıklamada yazılır)
  return s;
});

async function liveMetadata(lang: string, story: LiveStory): Promise<Metadata> {
  const title = `${story.title} | ${SITE_NAME}`;
  const description = shorten(story.summary || (story.body || '').split(/\n+/)[0] || story.title);
  const url = localizeHref(`/article/${story.slug}`, lang);
  const slugs = await getStorySlugs(story.id);
  const languages = Object.fromEntries(
    LOCALES.filter((l) => slugs[l] && (INDEXED_LOCALES as readonly string[]).includes(l)).map((l) => [l, localizeHref(`/article/${slugs[l]}`, l)])
  );
  // Tüm haberler Google'a açık (kapatılan bir dil olursa yalnızca o dil noindex olur)
  const index = (INDEXED_LOCALES as readonly string[]).includes(lang);
  return {
    title,
    description,
    alternates: { canonical: url, ...(Object.keys(languages).length > 1 ? { languages } : {}) },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      siteName: SITE_NAME,
      ...(story.image ? { images: [{ url: story.image, alt: story.title }] } : {}),
      publishedTime: story.publishedAt,
      modifiedTime: story.updatedAt,
    },
    twitter: { card: 'summary_large_image', title, description, ...(story.image ? { images: [story.image] } : {}) },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  if (id.startsWith('bio-')) return {};
  const story = await findLive(lang, id);
  if (story) return liveMetadata(lang, story);
  const { article, known } = resolveArticle(id);
  const section = sectionFor(id);
  const title = `${article.title} | ${SITE_NAME}`;
  const description = shorten(`${article.subtitle} ${article.summary}`);
  const url = `/article/${id}`;
  const published = ARTICLE_META[id]?.published;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      siteName: SITE_NAME,
      images: [{ url: article.img, alt: article.title }],
      ...(published ? { publishedTime: published } : {}),
      section: section.label,
    },
    twitter: { card: 'summary_large_image', title, description, images: [article.img] },
    // İçeriği henüz girilmemiş (yedek metin gösteren) adresler Google'a eklenmez
    ...(known ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { lang, id } = await params;

  // Eski biyografi adresleri (/article/bio-adam-driver) yeni adrese kalıcı yönlenir (/biography/adam-driver)
  if (id.startsWith('bio-')) permanentRedirect(localizeHref(`/biography/${id.slice(4)}`, lang));

  // benzer haberler ve videolar, haberin bulunmasını beklemeden aynı anda başlar
  const pre = Promise.all([getPool(lang), getShorts(lang)]);
  pre.catch(() => {});
  const story = await findLive(lang, id);
  if (story) {
    // Başka dildeki adresle gelindiyse bu dildeki adrese geç
    if (story.slug !== safeDecode(id)) redirect(localizeHref(`/article/${encodeURIComponent(story.slug)}`, lang));
    return <LiveArticlePage lang={lang} story={story} extras={await getArticleExtras(lang, story.id, pre)} />;
  }
  const extras = await getArticleExtras(lang, undefined, pre);

  const { article } = resolveArticle(id);
  const section = sectionFor(id);
  const published = ARTICLE_META[id]?.published;
  const url = `${SITE_URL}/article/${id}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: article.title,
      description: shorten(`${article.subtitle} ${article.summary}`),
      image: [article.img],
      ...(published ? { datePublished: published, dateModified: published } : {}),
      articleSection: section.label,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-v.png` } },
    },
    breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: section.label, path: section.href },
      { name: article.title, path: `/article/${id}` },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <ArticleDetail key={id} articleId={id} extras={extras} />
    </>
  );
}

function LiveArticlePage({ lang, story, extras }: { lang: string; story: LiveStory; extras: ArticleExtras }) {
  const path = `/article/${story.slug}`;
  const url = SITE_URL + localizeHref(path, lang);
  const section = categoryHref(story.category);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: story.title,
      description: shorten(story.summary || (story.body || '').split(/\n+/)[0] || story.title),
      inLanguage: story.lang,
      ...(story.image ? { image: [story.image] } : {}),
      datePublished: story.publishedAt,
      dateModified: story.updatedAt,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-v.png` } },
      isBasedOn: story.sources.map((s) => s.url),
    },
    breadcrumbLd([
      { name: 'Home', path: localizeHref('/', lang) },
      { name: section.split('/').pop() || 'world', path: localizeHref(section, lang) },
      { name: story.title, path: localizeHref(path, lang) },
    ]),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      {/* key: habere geçişte (kaydırma, bağlantı) sayfanın durumu sıfırlansın; önceki haberin metni taşınmasın */}
      <ArticleDetail key={`${story.id}:${story.lang}`} articleId={story.slug} live={story} extras={extras} />
    </>
  );
}

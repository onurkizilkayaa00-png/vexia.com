import { permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import ArticleDetail from '../../_components/ArticleDetail';
import { ARTICLE_META, resolveArticle, sectionFor } from '../../_components/articleData';
import { SITE_NAME, SITE_URL, breadcrumbLd, ldJson, shorten } from '../../_components/seo';

// app/article/[id]/page.tsx  ->  /article/haber-adresi
// Google başlığı, açıklaması, paylaşım görseli ve şema burada; tasarım app/_components/ArticleDetail.tsx içinde.

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (id.startsWith('bio-')) return {};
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
  const { id } = await params;

  // Eski biyografi adresleri (/article/bio-adam-driver) yeni adrese kalıcı yönlenir (/biography/adam-driver)
  if (id.startsWith('bio-')) permanentRedirect(`/biography/${id.slice(4)}`);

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
      <ArticleDetail articleId={id} />
    </>
  );
}

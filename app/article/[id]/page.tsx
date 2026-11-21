import { permanentRedirect } from 'next/navigation';
import ArticleDetail from '../../_components/ArticleDetail';

// app/article/[id]/page.tsx  ->  /article/haber-id
// Haberin tasarımı app/_components/ArticleDetail.tsx içinde.

type Props = { params: Promise<{ id: string }> };

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;

  // Eski biyografi adresleri (/article/bio-adam-driver) yeni adrese kalıcı yönlenir (/biography/adam-driver)
  if (id.startsWith('bio-')) permanentRedirect(`/biography/${id.slice(4)}`);

  return <ArticleDetail articleId={id} />;
}

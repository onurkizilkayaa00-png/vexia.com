import MoviesPageClient from './MoviesPageClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';

// /category/movies: robotun haberleri ve Shorts sunucuda hazırlanır, tasarım MoviesPageClient.tsx içinde.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const { stories, shorts } = await getCategoryLive('movies', lang);
  return <MoviesPageClient live={stories} shorts={shorts} />;
}

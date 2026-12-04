import MoviesPageClient from './MoviesPageClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';
import { getPagePerson } from '@/app/_lib/people';

// /category/movies: robotun haberleri ve Shorts sunucuda hazırlanır, tasarım MoviesPageClient.tsx içinde.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const [{ stories, shorts }, person] = await Promise.all([getCategoryLive('movies', lang), getPagePerson('movies', lang)]);
  return <MoviesPageClient live={stories} shorts={shorts} person={person} />;
}

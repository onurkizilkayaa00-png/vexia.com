import TvSeriesPageClient from './TvSeriesPageClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';
import { getPagePerson } from '@/app/_lib/people';

// /category/tv-series: robotun haberleri ve Shorts sunucuda hazırlanır, tasarım TvSeriesPageClient.tsx içinde.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const [{ stories, shorts }, person] = await Promise.all([getCategoryLive('tv-series', lang), getPagePerson('tv-series', lang)]);
  return <TvSeriesPageClient live={stories} shorts={shorts} person={person} />;
}

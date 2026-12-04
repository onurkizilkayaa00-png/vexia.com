import TvSeriesPageClient from './TvSeriesPageClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';

// /category/tv-series: robotun haberleri ve Shorts sunucuda hazırlanır, tasarım TvSeriesPageClient.tsx içinde.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const { stories, shorts } = await getCategoryLive('tv-series', lang);
  return <TvSeriesPageClient live={stories} shorts={shorts} />;
}

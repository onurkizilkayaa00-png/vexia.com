import LatestClient from './LatestClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';

// /category/latest: robotun en yeni haberleri sunucuda hazırlanır, tasarım LatestClient.tsx içinde.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const { stories, shorts } = await getCategoryLive('latest', lang);
  return <LatestClient live={stories} shorts={shorts} />;
}

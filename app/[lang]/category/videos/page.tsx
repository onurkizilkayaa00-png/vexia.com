import { getShorts } from '@/app/_lib/live';
import VideosClient from './VideosClient';

// Videolar sayfası robotun topladığı güncel Shorts'larla dolar (5 dakikada bir tazelenir)
export const revalidate = 300;

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const live = await getShorts(lang);
  return <VideosClient live={live} />;
}

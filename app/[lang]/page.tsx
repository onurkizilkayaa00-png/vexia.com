import HomeClient from './HomeClient';
import { getHomeLive } from '@/app/_lib/live';
import { getHomeMarkets } from '@/app/_lib/markets';

// Ana sayfa: robotun yazdığı haberler ve Shorts videoları sunucuda hazırlanır, tasarım HomeClient.tsx içinde.
// Sayfa en geç 5 dakikada bir tazelenir.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const [live, markets] = await Promise.all([getHomeLive(lang), getHomeMarkets()]);
  return <HomeClient live={live} markets={markets} />;
}

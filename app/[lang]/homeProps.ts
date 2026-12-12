import { getHomeLive } from '@/app/_lib/live';
import { getHomeMarkets } from '@/app/_lib/markets';
import { homePoemSlugs, poemPeriod } from '@/app/_components/worldPoems';
import { POETRY_COLLECTION } from '@/app/_components/poetryData';
import { getDailyPoems } from '@/app/_lib/dailyPoems';
import { getSportsWidget } from '@/app/_lib/sportsWidget';

// Ana sayfanın sunucuda hazırlanan verisi (dünya sürümü ve ülke sürümleri ortak kullanır)
export async function homeProps(lang: string, country?: string) {
  const [live, markets, daily, sports] = await Promise.all([getHomeLive(lang, country), getHomeMarkets(), getDailyPoems(lang), getSportsWidget(lang, country)]);
  // Günün 3 şiiri (robot Vikikaynak'tan alır); henüz yoksa sabit seçki 24 saatte bir döner
  const poems = daily.length >= 3 ? daily : homePoemSlugs(lang, poemPeriod(), POETRY_COLLECTION.map((p) => p.slug));
  return { live, markets, poems, sports };
}

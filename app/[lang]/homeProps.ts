import { getHomeLive } from '@/app/_lib/live';
import { getHomeMarkets } from '@/app/_lib/markets';
import { homePoemSlugs, poemPeriod } from '@/app/_components/worldPoems';
import { POETRY_COLLECTION } from '@/app/_components/poetryData';

// Ana sayfanın sunucuda hazırlanan verisi (dünya sürümü ve ülke sürümleri ortak kullanır)
export async function homeProps(lang: string, country?: string) {
  const [live, markets] = await Promise.all([getHomeLive(lang, country), getHomeMarkets()]);
  // Şiirler 24 saatte bir değişir
  const poems = homePoemSlugs(lang, poemPeriod(), POETRY_COLLECTION.map((p) => p.slug));
  return { live, markets, poems };
}

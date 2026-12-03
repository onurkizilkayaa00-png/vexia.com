// Haber kategorisi -> sitedeki kategori sayfası
const CATEGORY_PAGE: Record<string, string> = {
  world: 'world', politics: 'politics', economy: 'economy', business: 'economy', tech: 'tech', ai: 'ai',
  science: 'tech', health: 'lifestyle', environment: 'world', entertainment: 'entertainment', movies: 'movies',
  'tv-series': 'tv-series', music: 'entertainment', celebrity: 'entertainment', culture: 'art-culture',
  lifestyle: 'lifestyle', travel: 'travel', sports: 'world',
};

export function categoryHref(category: string) {
  return `/category/${CATEGORY_PAGE[category] || 'world'}`;
}

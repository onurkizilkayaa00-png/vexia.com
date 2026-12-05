// Kategori sayfaları için robotun haberleri (yalnızca sunucuda).
// Her kategori sayfası kendi konusundaki haberleri, sayfanın dilinde gösterir; yetmeyen kutularda örnek içerik kalır.

import { getCategoryShorts, storiesInLang, type LiveShort, type LiveStory } from './live';

type Rule = { match: (s: LiveStory) => boolean; related?: (s: LiveStory) => boolean; shorts: string[] };

const cat = (...c: string[]) => (s: LiveStory) => s.scope !== 'human' && c.includes(s.category);

export const CATEGORY_RULES: Record<string, Rule> = {
  world: { match: (s) => (s.scope === 'world' || s.scope === 'local') && !s.category.startsWith('fashion'), related: cat('politics', 'environment'), shorts: ['news'] },
  politics: { match: cat('politics'), related: (s) => s.scope === 'world' || s.scope === 'local', shorts: ['news'] },
  sports: { match: cat('sports'), shorts: ['sports'] },
  science: { match: cat('science'), related: cat('tech', 'environment'), shorts: ['science', 'nature'] },
  tech: { match: cat('tech', 'ai'), related: cat('science'), shorts: ['tech', 'science'] },
  ai: { match: cat('ai'), related: cat('tech', 'science'), shorts: ['tech'] },
  lifestyle: { match: cat('lifestyle', 'health', 'travel', 'food', 'fashion-women', 'fashion-men'), related: cat('culture'), shorts: ['beauty', 'food', 'travel'] },
  'art-culture': { match: cat('culture', 'music'), related: cat('movies', 'tv-series', 'celebrity', 'entertainment'), shorts: ['culture'] },
  'tv-series': { match: cat('tv-series'), related: (s) => s.scope === 'entertainment', shorts: ['tv'] },
  'tv-shows': { match: cat('tv-series'), related: (s) => s.scope === 'entertainment', shorts: ['tv', 'entertainment'] },
  gastronomy: { match: cat('food'), related: cat('lifestyle', 'travel', 'health'), shorts: ['food'] },
  travel: { match: cat('travel'), related: cat('lifestyle', 'environment', 'culture'), shorts: ['travel', 'nature'] },
  'human-stories': { match: (s) => s.scope === 'human', related: (s) => s.scope === 'local', shorts: ['nature', 'news'] },
  movies: { match: cat('movies'), related: (s) => s.scope === 'entertainment', shorts: ['movies'] },
  'the-feed': { match: cat('tech', 'ai', 'science', 'culture', 'celebrity', 'music'), related: (s) => s.scope === 'entertainment', shorts: ['tech', 'science'] },
  entertainment: { match: (s) => s.scope === 'entertainment', related: cat('movies', 'tv-series', 'music', 'celebrity', 'culture'), shorts: ['entertainment', 'movies', 'tv'] },
  economy: { match: cat('economy', 'business'), related: cat('tech', 'ai'), shorts: ['finance', 'crypto'] },
  popular: { match: (s) => s.scope !== 'human', shorts: ['news', 'sports', 'tech', 'entertainment'] },
  latest: { match: () => true, shorts: ['news'] },
};

export type CategoryLive = { stories: LiveStory[]; shorts: LiveShort[] };

const flash = (s: LiveStory) => {
  const hours = Math.max(0, (Date.now() - new Date(s.publishedAt).getTime()) / 3600000);
  return s.importance + Math.min(s.sourceCount, 5) * 4 + (s.image ? 10 : 0) - hours * 2.5;
};

// Sıra: en büyük flaş haber başta (manşet), sonra en yeniler. Aynı görsel iki kez kullanılmaz.
export async function getCategoryLive(slug: string, lang: string): Promise<CategoryLive> {
  const rule = CATEGORY_RULES[slug];
  if (!rule) return { stories: [], shorts: [] };
  const [all, shorts] = await Promise.all([storiesInLang(lang, 24 * 14, 300), getCategoryShorts(lang, rule.shorts, 50)]);
  const byDate = (a: LiveStory, b: LiveStory) => +new Date(b.publishedAt) - +new Date(a.publishedAt);
  const primary = all.filter(rule.match).sort(byDate);
  const related = rule.related ? all.filter((s) => !rule.match(s) && rule.related!(s)).sort(byDate) : [];

  const ordered: LiveStory[] = [];
  const images = new Set<string>();
  const add = (s: LiveStory) => {
    if (ordered.some((x) => x.id === s.id)) return;
    if (s.image && images.has(s.image)) return;
    ordered.push(s);
    if (s.image) images.add(s.image);
  };
  if (slug !== 'latest') {
    const lead = [...primary].filter((s) => s.image).sort((a, b) => flash(b) - flash(a))[0];
    if (lead) add(lead);
  }
  primary.forEach(add);
  related.forEach(add);

  // Yalnızca bu kategorinin videoları (en fazla 50; az video varsa olduğu kadar)
  return { stories: ordered, shorts };
}

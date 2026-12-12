// Ana sayfadaki SPORTS bölümünün verisi: vexiasports.com'un haberleri (aynı Supabase'deki sport_news tablosu),
// ESPN'den canlı / güncel skorlar ve puan durumu. Tüm bağlantılar vexiasports.com'a gider.
const URL_BASE = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY || '';
const ESPN = 'https://site.api.espn.com/apis';
export const SPORTS_SITE = 'https://www.vexiasports.com';

export type SportsWidget = {
  base: string; // vexiasports.com (Türkçe için /tr)
  news: { id: string; tag: string; title: string; img: string; date: string; url: string }[];
  table: { name: string; logo: string; dark: boolean; href: string; cols: string[]; rows: { pos: number; name: string; logo: string; vals: string[] }[] };
};

const NEWS_COLS = 'id,lang,slug,title,image,lg,league,published_at,hero_ok';
const POPULAR = ['pl', 'ucl', 'uel', 'uecl', 'la', 'sa', 'bl', 'l1', 'sl', 'football', 'nba', 'el', 'basketball', 'f1', 'atp', 'nfl'];

async function json(url: string, revalidate: number, headers?: Record<string, string>) {
  try {
    const r = await fetch(url, { headers, next: { revalidate } });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

// Ziyaretçinin ülkesine göre puan durumu: dil (ve İngilizcede ABD / İngiltere) hangi ligi gösterir
type League = { path: string; name: string; logo: string; dark?: boolean; href: string; kind: 'football' | 'nba' };
const LEAGUES: Record<string, League> = {
  tr: { path: 'soccer/tur.1', name: 'Süper Lig', logo: '/superlig.png', dark: true, href: '/turkish-super-league', kind: 'football' },
  gb: { path: 'soccer/eng.1', name: 'Premier League', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png', href: '/premier-league', kind: 'football' },
  us: { path: 'basketball/nba', name: 'NBA', logo: 'https://a.espncdn.com/i/teamlogos/leagues/500/nba.png', href: '/nba', kind: 'nba' },
  de: { path: 'soccer/ger.1', name: 'Bundesliga', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/10.png', href: '/bundesliga', kind: 'football' },
  fr: { path: 'soccer/fra.1', name: 'Ligue 1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/9.png', href: '/ligue1', kind: 'football' },
  es: { path: 'soccer/esp.1', name: 'LaLiga', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/15.png', href: '/la-liga', kind: 'football' },
  pt: { path: 'soccer/bra.1', name: 'Brasileirão Série A', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/85.png', href: '/football', kind: 'football' },
  ar: { path: 'soccer/ksa.1', name: 'Saudi Pro League', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2488.png', href: '/football', kind: 'football' },
};

export async function getSportsWidget(lang: string, country?: string): Promise<SportsWidget> {
  const sl = lang === 'tr' ? 'tr' : 'en';
  const base = SPORTS_SITE + (sl === 'tr' ? '/tr' : '');
  const lg = LEAGUES[lang === 'en' ? (country === 'us' ? 'us' : 'gb') : lang] || LEAGUES.gb;
  const [rows, st] = await Promise.all([
    URL_BASE && KEY
      ? (async () =>
          (await json(`${URL_BASE}/rest/v1/sport_news?select=${NEWS_COLS}&lang=eq.${sl}&order=published_at.desc&limit=40`, 120, { apikey: KEY })) ||
          (await json(`${URL_BASE}/rest/v1/sport_news?select=${NEWS_COLS.replace(',hero_ok', '')}&lang=eq.${sl}&order=published_at.desc&limit=40`, 120, { apikey: KEY })))()
      : null,
    json(`${ESPN}/v2/sports/${lg.path}/standings`, 900),
  ]);

  const news = ((rows as any[]) || [])
    .filter((r) => r.image && r.hero_ok !== false && POPULAR.includes(r.lg))
    .slice(0, 4)
    .map((r) => ({ id: String(r.id), tag: String(r.league || 'Sports').toUpperCase(), title: r.title, img: r.image, date: r.published_at, url: `${base}/news/${r.slug}` }));

  const entries: any[] = ((st?.children || []) as any[]).flatMap((g) => g.standings?.entries || []);
  const stat = (e: any, n: string) => e.stats?.find((s: any) => s.name === n);
  const val = (e: any, n: string) => String(stat(e, n)?.displayValue ?? stat(e, n)?.value ?? '0');
  const nba = lg.kind === 'nba';
  const cols = nba ? ['W', 'L', 'PCT'] : ['P', 'GD', 'PTS'];
  const rowsT = entries
    .map((e, i) => ({
      pos: Number(stat(e, 'rank')?.value || stat(e, 'playoffSeed')?.value || 0),
      name: e.team?.shortDisplayName || e.team?.displayName || '',
      logo: e.team?.logos?.[0]?.href || '',
      vals: nba ? [val(e, 'wins'), val(e, 'losses'), val(e, 'winPercent')] : [val(e, 'gamesPlayed'), val(e, 'pointDifferential'), val(e, 'points')],
      _i: i,
    }))
    .sort((a, b) => (a.pos || 999) - (b.pos || 999) || a._i - b._i)
    // NBA'de iki konferans ayrı sıralanır: tek listede kazanma oranına göre diz
    .sort((a, b) => (nba ? Number(b.vals[2]) - Number(a.vals[2]) : 0))
    .map(({ _i, ...r }, i) => ({ ...r, pos: nba ? i + 1 : r.pos || i + 1 }));
  const table = { name: lg.name, logo: lg.logo, dark: !!lg.dark, href: `${base}${lg.href}`, cols, rows: rowsT };
  return { base, news, table };
}

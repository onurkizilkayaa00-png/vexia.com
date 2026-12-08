// Ana sayfadaki SPORTS bölümünün verisi: vexiasports.com'un haberleri (aynı Supabase'deki sport_news tablosu),
// ESPN'den canlı / güncel skorlar ve puan durumu. Tüm bağlantılar vexiasports.com'a gider.
const URL_BASE = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY || '';
const ESPN = 'https://site.api.espn.com/apis';
export const SPORTS_SITE = 'https://www.vexiasports.com';

export type SportsWidget = {
  base: string; // vexiasports.com (Türkçe için /tr)
  news: { id: string; tag: string; title: string; img: string; date: string; url: string }[];
  live: { id: string; league: string; score: string; home: { name: string; logo: string }; away: { name: string; logo: string } }[];
  table: { name: string; logo: string; href: string; rows: { pos: number; name: string; logo: string; p: number; gd: string; pts: number }[] };
};

const POPULAR = ['pl', 'ucl', 'uel', 'uecl', 'la', 'sa', 'bl', 'l1', 'sl', 'football', 'nba', 'el', 'basketball', 'f1', 'atp', 'nfl'];

async function json(url: string, revalidate: number, headers?: Record<string, string>) {
  try {
    const r = await fetch(url, { headers, next: { revalidate } });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

export async function getSportsWidget(lang: string): Promise<SportsWidget> {
  const sl = lang === 'tr' ? 'tr' : 'en';
  const base = SPORTS_SITE + (sl === 'tr' ? '/tr' : '');
  const [rows, boards, st] = await Promise.all([
    URL_BASE && KEY ? json(`${URL_BASE}/rest/v1/sport_news?select=*&lang=eq.${sl}&order=published_at.desc&limit=40`, 120, { apikey: KEY }) : null,
    Promise.all(
      [['soccer/uefa.champions', 'Champions League'], ['soccer/eng.1', 'Premier League'], ['soccer/esp.1', 'LaLiga'], ['soccer/ita.1', 'Serie A'], ['soccer/ger.1', 'Bundesliga'], ['soccer/fra.1', 'Ligue 1'], ['soccer/tur.1', 'Süper Lig'], ['soccer/uefa.europa', 'Europa League'], ['basketball/nba', 'NBA']].map(
        async ([p, n]) => ({ n, d: await json(`${ESPN}/site/v2/sports/${p}/scoreboard`, 60) })
      )
    ),
    json(`${ESPN}/v2/sports/soccer/${sl === 'tr' ? 'tur.1' : 'eng.1'}/standings`, 900),
  ]);

  const news = ((rows as any[]) || [])
    .filter((r) => r.image && r.hero_ok !== false && POPULAR.includes(r.lg))
    .slice(0, 4)
    .map((r) => ({ id: String(r.id), tag: String(r.league || 'Sports').toUpperCase(), title: r.title, img: r.image, date: r.published_at, url: `${base}/news/${r.slug}` }));

  const order = { in: 0, post: 1, pre: 2 } as Record<string, number>;
  const live = boards
    .flatMap(({ n, d }) =>
      ((d?.events as any[]) || []).map((e) => {
        const c = e.competitions?.[0];
        const st = e.status?.type?.state || 'pre';
        const teams = [...(c?.competitors || [])].sort((a: any) => (a.homeAway === 'home' ? -1 : 1));
        if (teams.length !== 2) return null;
        const t = (x: any) => ({ name: x.team?.abbreviation || x.team?.shortDisplayName || '', logo: x.team?.logo || '' });
        const time = new Date(e.date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
        return { id: String(e.id), st, date: e.date, league: n.toUpperCase(), score: st === 'pre' ? time : `${teams[0].score ?? 0} - ${teams[1].score ?? 0}`, home: t(teams[0]), away: t(teams[1]) };
      })
    )
    .filter(Boolean)
    .sort((a: any, b: any) => order[a.st] - order[b.st] || a.date.localeCompare(b.date))
    .slice(0, 12)
    .map(({ st, date, ...m }: any) => m);

  const entries: any[] = ((st?.children || []) as any[]).flatMap((g) => g.standings?.entries || []);
  const stat = (e: any, n: string) => e.stats?.find((s: any) => s.name === n);
  const rowsT = entries
    .map((e) => ({
      pos: Number(stat(e, 'rank')?.value || 0),
      name: e.team?.shortDisplayName || e.team?.displayName || '',
      logo: e.team?.logos?.[0]?.href || '',
      p: Number(stat(e, 'gamesPlayed')?.value || 0),
      gd: stat(e, 'pointDifferential')?.displayValue || '0',
      pts: Number(stat(e, 'points')?.value || 0),
    }))
    .sort((a, b) => a.pos - b.pos)
    .slice(0, 10);
  const table =
    sl === 'tr'
      ? { name: 'Süper Lig', logo: `${SPORTS_SITE}/logos/superlig.png`, href: `${base}/turkish-super-league`, rows: rowsT }
      : { name: 'Premier League', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png', href: `${base}/premier-league`, rows: rowsT };
  return { base, news, live, table };
}

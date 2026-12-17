// Ana sayfadaki piyasa kutusu için güncel fiyatlar (yalnızca sunucuda, 10 dakikada bir yenilenir).
// Kripto: CoinGecko · Döviz, altın, petrol: Yahoo Finance (anahtar gerekmez).
// Bir kaynak yanıt vermezse o satır boş döner ve sayfa eski değeri gösterir.

export type MarketRow = { price: string; change: number; path: string };

const REVALIDATE = 600; // 10 dakika

// Son fiyatlardan 100x30'luk küçük grafik çizgisi
function sparkPath(values: number[]): string {
  const v = values.filter((x) => Number.isFinite(x));
  if (v.length < 2) return '';
  const step = Math.max(1, Math.floor(v.length / 24));
  const pts = v.filter((_, i) => i % step === 0 || i === v.length - 1);
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const span = max - min || 1;
  return pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${Math.round((i / (pts.length - 1)) * 100)} ${Math.round(27 - ((p - min) / span) * 24)}`)
    .join(' ');
}

const fmt = (n: number, dec: number) => n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

async function crypto(): Promise<Record<string, MarketRow>> {
  try {
    const key = process.env.COINGECKO_API_KEY;
    const res = await fetch(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum&sparkline=true&price_change_percentage=24h',
      { headers: { accept: 'application/json', ...(key ? { 'x-cg-demo-api-key': key } : {}) }, next: { revalidate: REVALIDATE } }
    );
    if (!res.ok) return {};
    const data = (await res.json()) as { id: string; current_price: number; price_change_percentage_24h: number; sparkline_in_7d?: { price: number[] } }[];
    const out: Record<string, MarketRow> = {};
    for (const c of data) {
      // 7 günlük verinin son 24 saati
      const spark = (c.sparkline_in_7d?.price || []).slice(-24);
      out[c.id] = { price: `$${fmt(c.current_price, 2)}`, change: c.price_change_percentage_24h || 0, path: sparkPath(spark) };
    }
    return out;
  } catch {
    return {};
  }
}

async function yahoo(symbol: string, dec: number, prefix = ''): Promise<MarketRow | null> {
  try {
    const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=15m`, {
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', accept: 'application/json' },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const r = data?.chart?.result?.[0];
    const price: number | undefined = r?.meta?.regularMarketPrice;
    const prev: number | undefined = r?.meta?.chartPreviousClose ?? r?.meta?.previousClose;
    if (!price || !prev) return null;
    const closes: number[] = (r?.indicators?.quote?.[0]?.close || []).filter((x: number | null) => x != null);
    return { price: `${prefix}${fmt(price, dec)}`, change: ((price - prev) / prev) * 100, path: sparkPath(closes.length > 1 ? closes : [prev, price]) };
  } catch {
    return null;
  }
}

// Sıra ana sayfadaki satırlarla aynı: BTC, ETH, EUR/USD, Altın, Brent
export async function getHomeMarkets(): Promise<(MarketRow | null)[]> {
  const [c, eur, gold, brent, btcY, ethY] = await Promise.all([crypto(), yahoo('EURUSD=X', 4), yahoo('GC=F', 2), yahoo('BZ=F', 2), yahoo('BTC-USD', 2, '$'), yahoo('ETH-USD', 2, '$')]);
  // CoinGecko sunucudan yanıt vermezse (sınır / engel) kripto fiyatı Yahoo'dan alınır; sayfada örnek rakam kalmasın
  return [c.bitcoin || btcY, c.ethereum || ethY, eur, gold, brent];
}

// ---------------------------------------------------------------- Ekonomi sayfası
// Her varlık: güncel değer, bir önceki günün kapanışı, 1 ay önceki değer ve yılbaşından bu yana değişim
export type EcoQuote = { v: number; prev: number; start: number; ytd: number | null };
export type EcoLive = {
  now: number;
  quotes: Record<string, EcoQuote>;
  crypto: { sym: string; name: string; price: number; d24: number; d7: number; cap: number }[];
  btc: { price: number; cap: number; vol: number; dominance: number | null; high52: number; low52: number; chg: Record<string, number> } | null;
};

const ECO_SYMBOLS: Record<string, string> = {
  spx: '^GSPC', ndx: '^NDX', xau: 'GC=F', brent: 'BZ=F', eur: 'EURUSD=X', try: 'TRY=X', us10: '^TNX',
  bist: 'XU100.IS', dxy: 'DX-Y.NYB', ftse: '^FTSE', gbp: 'GBPUSD=X', dax: '^GDAXI', cac: '^FCHI', nikkei: '^N225', jpy: 'JPY=X',
  btc: 'BTC-USD', copper: 'HG=F',
};

async function yahooSeries(symbol: string, range: string, interval: string): Promise<{ price: number; closes: number[] } | null> {
  try {
    const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; TheVexia/1.0)', accept: 'application/json' },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    const r = (await res.json())?.chart?.result?.[0];
    const price: number | undefined = r?.meta?.regularMarketPrice;
    const closes: number[] = (r?.indicators?.quote?.[0]?.close || []).filter((x: number | null) => x != null);
    if (!price || closes.length < 2) return null;
    return { price, closes };
  } catch {
    return null;
  }
}

async function ecoQuote(symbol: string): Promise<EcoQuote | null> {
  const [m, y] = await Promise.all([yahooSeries(symbol, '1mo', '1d'), yahooSeries(symbol, 'ytd', '1wk')]);
  if (!m) return null;
  const last = m.closes[m.closes.length - 1];
  // Bugünün kapanışı listede varsa bir önceki gün, yoksa son kapanış
  const prev = Math.abs(last - m.price) / m.price < 1e-6 ? m.closes[m.closes.length - 2] : last;
  const ytd = y ? ((m.price - y.closes[0]) / y.closes[0]) * 100 : null;
  return { v: m.price, prev, start: m.closes[0], ytd };
}

export async function getEconomyLive(): Promise<EcoLive> {
  const ids = Object.keys(ECO_SYMBOLS);
  const [quotesArr, crypto, btcChart, global] = await Promise.all([
    Promise.all(ids.map((id) => ecoQuote(ECO_SYMBOLS[id]))),
    fetch(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,ripple,binancecoin,dogecoin&price_change_percentage=24h,7d',
      { headers: { accept: 'application/json' }, next: { revalidate: REVALIDATE } }
    )
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []),
    fetch('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=365&interval=daily', {
      headers: { accept: 'application/json' },
      next: { revalidate: 3600 },
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    fetch('https://api.coingecko.com/api/v3/global', { headers: { accept: 'application/json' }, next: { revalidate: 3600 } })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);
  const quotes: Record<string, EcoQuote> = {};
  ids.forEach((id, i) => {
    if (quotesArr[i]) quotes[id] = quotesArr[i] as EcoQuote;
  });

  type Coin = { symbol: string; name: string; current_price: number; price_change_percentage_24h_in_currency?: number; price_change_percentage_7d_in_currency?: number; market_cap: number; total_volume: number };
  const coins: Coin[] = Array.isArray(crypto) ? crypto : [];
  const order = ['bitcoin', 'ethereum', 'solana', 'ripple', 'binancecoin', 'dogecoin'];
  const cryptoRows = coins
    .slice()
    .sort((a, b) => order.indexOf(a.name.toLowerCase()) - order.indexOf(b.name.toLowerCase()))
    .map((c) => ({
      sym: c.symbol.toUpperCase(),
      name: c.name,
      price: c.current_price,
      d24: c.price_change_percentage_24h_in_currency || 0,
      d7: c.price_change_percentage_7d_in_currency || 0,
      cap: c.market_cap,
    }));

  let btc: EcoLive['btc'] = null;
  const b = coins.find((c) => c.symbol === 'btc');
  const series: number[] = (btcChart?.prices || []).map((p: [number, number]) => p[1]);
  if (b && series.length > 30) {
    const at = (daysAgo: number) => series[Math.max(0, series.length - 1 - daysAgo)];
    const pct = (old: number) => ((b.current_price - old) / old) * 100;
    btc = {
      price: b.current_price,
      cap: b.market_cap,
      vol: b.total_volume,
      dominance: global?.data?.market_cap_percentage?.btc ?? null,
      high52: Math.max(...series),
      low52: Math.min(...series),
      chg: { '1D': b.price_change_percentage_24h_in_currency || pct(at(1)), '1W': pct(at(7)), '1M': pct(at(30)), '3M': pct(at(90)), '1Y': pct(series[0]) },
    };
  }
  return { now: Math.floor(Date.now() / 60000) * 60000, quotes, crypto: cryptoRows, btc };
}

// ---------------------------------------------------------------- Piyasalar sayfası (/markets)
// Her varlık Yahoo Finance'ten: son fiyat, 1 gün / 7 gün / 30 gün değişimi, gün içi aralık, grafik.
// Verisi gelmeyen satır sayfada GÖSTERİLMEZ (örnek rakam yok). Tahvillerde değişim baz puandır.
export type PageQuote = { price: number; d1: number; d7: number; d30: number; spark: number[]; high?: number; low?: number };

// anahtar: MarketsClient ASSETS id'si → [Yahoo sembolü, bölen, tahvil mi]
const PAGE_SYMBOLS: Record<string, [string, number?, boolean?]> = {
  spx: ['^GSPC'], ndx: ['^NDX'], dji: ['^DJI'], rut: ['^RUT'], ftse: ['^FTSE'], dax: ['^GDAXI'], cac: ['^FCHI'], sx5e: ['^STOXX50E'],
  nikkei: ['^N225'], hsi: ['^HSI'], shcomp: ['000001.SS'], bist: ['XU100.IS'], sensex: ['^BSESN'],
  xau: ['GC=F'], xag: ['SI=F'], brent: ['BZ=F'], wti: ['CL=F'], ng: ['NG=F'], hg: ['HG=F'], xpt: ['PL=F'], zw: ['ZW=F', 100],
  dxy: ['DX-Y.NYB'], eurusd: ['EURUSD=X'], gbpusd: ['GBPUSD=X'], usdjpy: ['JPY=X'], usdtry: ['TRY=X'], eurtry: ['EURTRY=X'],
  usdchf: ['CHF=X'], audusd: ['AUDUSD=X'], usdcny: ['CNY=X'],
  us2: ['2YY=F', 1, true], us10: ['^TNX', 1, true], us30: ['^TYX', 1, true],
};
// CoinGecko yanıt vermezse kripto bu sembollerden alınır
const COIN_SYMBOLS: Record<string, [string]> = {
  btc: ['BTC-USD'], eth: ['ETH-USD'], usdt: ['USDT-USD'], bnb: ['BNB-USD'], sol: ['SOL-USD'], xrp: ['XRP-USD'],
  usdc: ['USDC-USD'], doge: ['DOGE-USD'], ada: ['ADA-USD'], trx: ['TRX-USD'],
};

async function pageQuote(symbol: string, div = 1, bond = false): Promise<PageQuote | null> {
  try {
    const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=3mo&interval=1d`, {
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', accept: 'application/json' },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    const r = (await res.json())?.chart?.result?.[0];
    const meta = r?.meta;
    const price = meta?.regularMarketPrice / div;
    const times: number[] = r?.timestamp || [];
    const raw: (number | null)[] = r?.indicators?.quote?.[0]?.close || [];
    const pts = times.map((t, i) => ({ t, c: raw[i] })).filter((p): p is { t: number; c: number } => p.c != null).map((p) => ({ t: p.t, c: p.c / div }));
    if (!Number.isFinite(price) || pts.length < 2) return null;
    const now: number = meta.regularMarketTime || pts[pts.length - 1].t;
    const day = (t: number) => Math.floor((t + (meta.gmtoffset || 0)) / 86400);
    // bir önceki işlem gününün kapanışı ve N gün öncesinin kapanışı
    const prev = [...pts].reverse().find((p) => day(p.t) < day(now))?.c ?? pts[0].c;
    const ago = (days: number) => [...pts].reverse().find((p) => p.t <= now - days * 86400)?.c ?? pts[0].c;
    const chg = (old: number) => (bond ? Math.round((price - old) * 100) : Math.round(((price - old) / old) * 10000) / 100);
    const high = meta.regularMarketDayHigh / div;
    const low = meta.regularMarketDayLow / div;
    return {
      price, d1: chg(prev), d7: chg(ago(7)), d30: chg(ago(30)),
      spark: [...pts.slice(-7).map((p) => p.c), price],
      ...(high > low ? { high, low } : {}),
    };
  } catch {
    return null;
  }
}

async function pageQuotes(map: Record<string, [string, number?, boolean?]>): Promise<Record<string, PageQuote>> {
  const out: Record<string, PageQuote> = {};
  await Promise.all(
    Object.entries(map).map(async ([id, [symbol, div, bond]]) => {
      const q = await pageQuote(symbol, div, bond);
      if (q) out[id] = q;
    })
  );
  return out;
}

export const getMarketQuotes = () => pageQuotes(PAGE_SYMBOLS);
export const getCoinQuotes = () => pageQuotes(COIN_SYMBOLS);

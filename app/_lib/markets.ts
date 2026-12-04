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
  const [c, eur, gold, brent] = await Promise.all([crypto(), yahoo('EURUSD=X', 4), yahoo('GC=F', 2), yahoo('BZ=F', 2)]);
  return [c.bitcoin || null, c.ethereum || null, eur, gold, brent];
}

import { headers } from 'next/headers';
import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import MarketsClient, { type LiveCoin } from './MarketsClient';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';
import { getCoinQuotes, getMarketQuotes } from '@/app/_lib/markets';

// app/markets/page.tsx  ->  /markets
// 1) Ziyaretçinin ülkesini okur, ilgili yerel piyasaları öne çıkarır.
// 2) İlk 200 kripto parayı (logo, fiyat, piyasa değeri, hacim, 7 günlük grafik) CoinGecko'dan çeker.
// Tasarım: ./MarketsClient.tsx
// Test: /markets?region=TR  ·  ?region=US  ·  ?region=GB  ·  ?region=DE  ·  ?region=JP  ·  ?region=XX (global)
//
// CoinGecko anahtarı (isteğe bağlı, ücretsiz "Demo" anahtar önerilir):
// Vercel > Project > Settings > Environment Variables bölümüne  COINGECKO_API_KEY  adıyla ekle.
// Anahtar yoksa da çalışır, ancak anahtarsız erişimin istek sınırı daha düşüktür.

const baseMeta: Metadata = {
  title: 'Markets: Stocks, Commodities, Currencies, Crypto & Bonds | The Vexia',
  description: 'Prices, daily moves and trends for global stock indices, commodities, currencies, the top 200 cryptocurrencies and government bonds.',
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/markets', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/markets', lang) } } : {}),
  };
}

// Kripto verisi 5 dakikada bir yenilenir (aylık istek sınırının altında kalmak için)
const CRYPTO_REVALIDATE_SECONDS = 300;

type GeckoCoin = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  market_cap_rank: number | null;
  total_volume: number | null;
  high_24h: number | null;
  low_24h: number | null;
  price_change_percentage_24h_in_currency?: number | null;
  price_change_percentage_7d_in_currency?: number | null;
  price_change_percentage_30d_in_currency?: number | null;
  sparkline_in_7d?: { price: number[] } | null;
};

// Fiyata göre ondalık basamak (1$ altı coinlerde daha fazla basamak)
const decimalsFor = (p: number) => (p >= 1000 ? 2 : p >= 1 ? 2 : p >= 0.01 ? 4 : p >= 0.0001 ? 6 : 8);
const round = (v: number | null | undefined) => Math.round((v ?? 0) * 100) / 100;

async function getTopCrypto(): Promise<LiveCoin[] | null> {
  try {
    const key = process.env.COINGECKO_API_KEY;
    const url =
      'https://api.coingecko.com/api/v3/coins/markets' +
      '?vs_currency=usd&order=market_cap_desc&per_page=200&page=1&sparkline=true&price_change_percentage=24h,7d,30d';
    const res = await fetch(url, {
      headers: { accept: 'application/json', ...(key ? { 'x-cg-demo-api-key': key } : {}) },
      next: { revalidate: CRYPTO_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as GeckoCoin[];
    if (!Array.isArray(data)) return null;

    return data
      .filter((c) => c.current_price != null)
      .map((c, i) => {
        const price = c.current_price as number;
        return {
          id: `cg-${c.id}`,
          sym: c.symbol.toUpperCase(),
          name: c.name,
          cat: 'crypto' as const,
          price,
          d1: round(c.price_change_percentage_24h_in_currency),
          d7: round(c.price_change_percentage_7d_in_currency),
          d30: round(c.price_change_percentage_30d_in_currency),
          dec: decimalsFor(price),
          pre: '$',
          vol: c.total_volume ?? undefined,
          cap: c.market_cap ?? undefined,
          color: '#6b7280',
          img: c.image,
          spark: c.sparkline_in_7d?.price?.length ? c.sparkline_in_7d.price : undefined,
          rank: c.market_cap_rank ?? i + 1,
          high: c.high_24h ?? undefined,
          low: c.low_24h ?? undefined,
        };
      });
  } catch {
    return null;
  }
}

type Props = { searchParams: Promise<{ region?: string }> };

export default async function MarketsPage({ searchParams }: Props) {
  const { region } = await searchParams;
  const h = await headers();
  const country = (region || (h.get('cf-ipcountry') || h.get('x-vercel-ip-country')) || '').toUpperCase();
  const [crypto, quotes] = await Promise.all([getTopCrypto(), getMarketQuotes()]);
  // CoinGecko yanıt vermezse kripto Yahoo'dan
  const coinQuotes = crypto?.length ? {} : await getCoinQuotes();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Economy', path: '/category/economy' }, { name: 'Markets', path: '/markets' }])) }}
      />
      <MarketsClient country={country} crypto={crypto} quotes={{ ...quotes, ...coinQuotes }} />
    </>
  );
}

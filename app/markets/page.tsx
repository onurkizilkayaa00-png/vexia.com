import { headers } from 'next/headers';
import type { Metadata } from 'next';
import MarketsClient from './MarketsClient';

// app/markets/page.tsx  ->  /markets
// Ziyaretçinin ülkesini okur, ilgili yerel piyasaları öne çıkarır. Tasarım: ./MarketsClient.tsx
// Test: /markets?region=TR  ·  ?region=US  ·  ?region=GB  ·  ?region=DE  ·  ?region=JP  ·  ?region=XX (global)

export const metadata: Metadata = {
  title: 'Markets: Stocks, Commodities, Currencies, Crypto & Bonds | The Vexia',
  description: 'Prices, daily moves and trends for global stock indices, commodities, currencies, cryptocurrencies and government bonds.',
  alternates: { canonical: '/markets' },
};

type Props = { searchParams: Promise<{ region?: string }> };

export default async function MarketsPage({ searchParams }: Props) {
  const { region } = await searchParams;
  const h = await headers();
  const country = (region || h.get('x-vercel-ip-country') || '').toUpperCase();
  return <MarketsClient country={country} />;
}

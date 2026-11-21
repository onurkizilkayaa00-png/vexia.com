import { headers } from 'next/headers';
import type { Metadata } from 'next';
import EconomyClient from './EconomyClient';

// app/category/economy/page.tsx
// Ziyaretçinin ülkesini okur ve sayfaya iletir. Tasarım: ./EconomyClient.tsx
// Test: /category/economy?region=TR  ·  ?region=US  ·  ?region=GB  ·  ?region=DE  ·  ?region=JP  ·  ?region=XX (global)

export const metadata: Metadata = {
  title: 'Economy | The Vexia',
  description: 'Markets, central banks, trade and the global economy, with the figures that matter where you are.',
  alternates: { canonical: '/category/economy' },
};

type Props = { searchParams: Promise<{ region?: string }> };

export default async function EconomyPage({ searchParams }: Props) {
  const { region } = await searchParams;
  const h = await headers();
  const country = (region || h.get('x-vercel-ip-country') || '').toUpperCase();
  return <EconomyClient country={country} />;
}

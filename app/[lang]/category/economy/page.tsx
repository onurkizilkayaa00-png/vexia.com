import { headers } from 'next/headers';
import { langAlternates, localizeHref } from '@/app/_components/i18n';
import type { Metadata } from 'next';
import EconomyClient from './EconomyClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';
import { getEconomyLive } from '@/app/_lib/markets';
import { breadcrumbLd, ldJson } from '@/app/_components/seo';

// app/category/economy/page.tsx
// Ziyaretçinin ülkesini okur ve sayfaya iletir. Tasarım: ./EconomyClient.tsx
// Test: /category/economy?region=TR  ·  ?region=US  ·  ?region=GB  ·  ?region=DE  ·  ?region=JP  ·  ?region=XX (global)

const baseMeta: Metadata = {
  title: 'Economy | The Vexia',
  description: 'Markets, central banks, trade and the global economy, with the figures that matter where you are.',
};

// Dile göre canonical adres ve hreflang
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMeta,
    alternates: langAlternates('/category/economy', lang),
    ...(baseMeta.openGraph ? { openGraph: { ...baseMeta.openGraph, url: localizeHref('/category/economy', lang) } } : {}),
  };
}

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ region?: string }> };

export default async function EconomyPage({ params, searchParams }: Props) {
  const { region } = await searchParams;
  const { lang } = await params;
  // Robotun ekonomi haberleri (sayfanın dilinde)
  const [{ stories, shorts }, eco] = await Promise.all([getCategoryLive('economy', lang), getEconomyLive()]);
  const h = await headers();
  const country = (region || (h.get('cf-ipcountry') || h.get('x-vercel-ip-country')) || '').toUpperCase();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Economy', path: '/category/economy' }])) }} />
      <EconomyClient country={country} live={stories} eco={eco} shorts={shorts} />
    </>
  );
}

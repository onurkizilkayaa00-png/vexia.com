import { notFound } from 'next/navigation';
import HomeClient from '../../HomeClient';
import { homeProps } from '../../homeProps';

// İngilizce ana sayfanın ülke sürümleri: manşette o ülkenin gündemi.
// Ziyaretçi bu adresi görmez; proxy.ts İngiltere'den gelenleri "/" adresinde buraya (gb), ABD'den gelenleri (us) yönlendirir.
// Canonical adres ana sayfadır (/), bu yüzden Google'da ayrı sayfa olarak görünmez.
export const revalidate = 300;
export const dynamicParams = false;

const EDITIONS = ['gb', 'us'];

export function generateStaticParams() {
  return EDITIONS.map((country) => ({ country }));
}

type Props = { params: Promise<{ lang: string; country: string }> };

export default async function EditionPage({ params }: Props) {
  const { lang, country } = await params;
  if (lang !== 'en' || !EDITIONS.includes(country)) notFound();
  return <HomeClient {...await homeProps(lang, country)} />;
}

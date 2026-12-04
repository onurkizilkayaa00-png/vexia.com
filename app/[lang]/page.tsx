import HomeClient from './HomeClient';
import { homeProps } from './homeProps';

// Ana sayfa: robotun yazdığı haberler ve Shorts videoları sunucuda hazırlanır, tasarım HomeClient.tsx içinde.
// İngiltere ve ABD'den gelenler aynı adreste kendi ülke sürümlerini görür (bkz. proxy.ts, edition/[country]).
// Sayfa en geç 5 dakikada bir tazelenir.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  return <HomeClient {...await homeProps(lang)} />;
}

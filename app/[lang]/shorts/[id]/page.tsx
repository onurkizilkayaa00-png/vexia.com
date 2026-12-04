import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ShortPageClient from './ShortPageClient';
import { getShortById, getShorts } from '@/app/_lib/live';
import { localizeHref } from '@/app/_components/i18n';

// /shorts/<video-id>: her YouTube Shorts videosunun kendi sayfası.
// Sitedeki oynatıcı açıkken adres çubuğu bu adresi gösterir (Analytics her videoyu ayrı sayar);
// adres doğrudan açılırsa ya da sayfa yenilenirse video burada oynar.
// İçerik YouTube'a ait olduğundan sayfa Google'a eklenmez (noindex), bağlantıları takip edilir.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const short = await getShortById(id, lang);
  if (!short) return {};
  const title = `${short.title} | Shorts | The Vexia`;
  return {
    title,
    description: `${short.title} · ${short.channel}`,
    alternates: { canonical: localizeHref(`/shorts/${id}`, lang) },
    robots: { index: false, follow: true },
    openGraph: { title, url: localizeHref(`/shorts/${id}`, lang), images: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`] },
  };
}

export default async function ShortPage({ params }: Props) {
  const { lang, id } = await params;
  const [short, all] = await Promise.all([getShortById(id, lang), getShorts(lang)]);
  if (!short) notFound();
  return <ShortPageClient short={short} more={all.filter((v) => v.id !== id).slice(0, 18)} />;
}

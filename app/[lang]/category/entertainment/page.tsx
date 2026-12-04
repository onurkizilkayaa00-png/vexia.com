import EntertainmentClient from './EntertainmentClient';
import { getCategoryLive } from '@/app/_lib/categoryLive';
import { getPagePerson } from '@/app/_lib/people';

// /category/entertainment: robotun magazin haberleri sunucuda hazırlanır, tasarım EntertainmentClient.tsx içinde.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const [{ stories }, person] = await Promise.all([getCategoryLive('entertainment', lang), getPagePerson('entertainment', lang)]);
  return <EntertainmentClient live={stories} person={person} />;
}

import { getBiographyList } from '@/app/_lib/people';
import BiographiesClient from './BiographiesClient';

// Biyografi listesi: yalnızca biyografisi yazılmış kişiler (people tablosu), alfabetik.
export const revalidate = 600;

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const people = await getBiographyList(lang);
  return <BiographiesClient people={people} />;
}

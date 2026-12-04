// "Son Dakika" paneli: sayfanın dilindeki en yeni 6 haber (başlık, adres, saat).
// /api/breaking?lang=tr
import { storiesInLang } from '@/app/_lib/live';
import { storyTag } from '@/app/_lib/categoryHref';
import { LOCALES } from '@/app/_components/i18n';

export async function GET(req: Request) {
  const lang = new URL(req.url).searchParams.get('lang') || 'en';
  if (!(LOCALES as readonly string[]).includes(lang)) return Response.json([], { status: 400 });
  const list = await storiesInLang(lang, 24, 60);
  const items = list
    .filter((s) => s.scope !== 'human' && !s.category.startsWith('fashion'))
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, 6)
    .map((s) => ({ title: s.title, slug: s.slug, publishedAt: s.publishedAt, tag: storyTag(s) }));
  return Response.json(items, { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' } });
}

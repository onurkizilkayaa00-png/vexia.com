import type { Metadata } from 'next';
import StaticPage from '@/app/_components/StaticPage';
import { localizeHref, langAlternates } from '@/app/_components/i18n';
import { pickLocale, renderSections } from '@/app/_components/legal/render';
import { ABOUT } from '@/app/_components/legal/about';

// İçerik (7 dil): app/_components/legal/about.ts
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const doc = pickLocale(ABOUT, lang);
  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
    alternates: langAlternates('/about', lang),
  };
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  const doc = pickLocale(ABOUT, lang);
  return (
    <StaticPage
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      updated={doc.updated}
      sections={renderSections(doc.sections, lang)}
    />
  );
}

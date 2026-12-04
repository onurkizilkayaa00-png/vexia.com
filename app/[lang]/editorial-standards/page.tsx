import type { Metadata } from 'next';
import StaticPage from '@/app/_components/StaticPage';
import { localizeHref, langAlternates } from '@/app/_components/i18n';
import { pickLocale, renderSections } from '@/app/_components/legal/render';
import { EDITORIAL } from '@/app/_components/legal/editorial';

// İçerik (7 dil): app/_components/legal/editorial.ts
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const doc = pickLocale(EDITORIAL, lang);
  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
    alternates: langAlternates('/editorial-standards', lang),
  };
}

export default async function EditorialStandardsPage({ params }: Props) {
  const { lang } = await params;
  const doc = pickLocale(EDITORIAL, lang);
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

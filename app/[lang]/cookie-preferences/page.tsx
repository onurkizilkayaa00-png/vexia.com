import type { Metadata } from 'next';
import StaticPage from '@/app/_components/StaticPage';
import { localizeHref, langAlternates } from '@/app/_components/i18n';
import { pickLocale, renderSections } from '@/app/_components/legal/render';
import { COOKIES } from '@/app/_components/legal/cookies';
import CookiePreferences from './CookiePreferences';

// İçerik (7 dil): app/_components/legal/cookies.ts
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const doc = pickLocale(COOKIES, lang);
  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
    alternates: langAlternates('/cookie-preferences', lang),
  };
}

export default async function CookiePreferencesPage({ params }: Props) {
  const { lang } = await params;
  const doc = pickLocale(COOKIES, lang);
  return (
    <StaticPage
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      updated={doc.updated}
      sections={renderSections(doc.sections, lang)}
    >
      <CookiePreferences />
    </StaticPage>
  );
}

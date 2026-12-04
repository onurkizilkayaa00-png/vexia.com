import type { Metadata } from 'next';
import StaticPage, { A, P } from '@/app/_components/StaticPage';
import { localizeHref, langAlternates } from '@/app/_components/i18n';
import { pickLocale, rich } from '@/app/_components/legal/render';
import { CONTACT } from '@/app/_components/legal/contact';

// İçerik (7 dil): app/_components/legal/contact.ts
const EMAIL = 'info@thevexia.com';
const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const doc = pickLocale(CONTACT, lang);
  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
    alternates: langAlternates('/contact', lang),
  };
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  const doc = pickLocale(CONTACT, lang);
  return (
    <StaticPage eyebrow={doc.eyebrow} title={doc.title} intro={doc.intro}>
      <div className="border border-current/15 rounded-md p-6 sm:p-8 mb-10 text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-600 mb-3">{doc.emailLabel}</p>
        <a href={`mailto:${EMAIL}`} className="font-serif text-2xl sm:text-4xl font-bold hover:text-red-600 transition-colors break-all">
          {EMAIL}
        </a>
        <p className="mt-4 text-sm opacity-70">{doc.replyTime}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {doc.topics.map((t) => (
          <div key={t.subject} className="border border-current/15 rounded-md p-5 flex flex-col">
            <h2 className="font-serif text-lg font-bold">{t.title}</h2>
            <p className="mt-2 text-sm leading-6 opacity-80 flex-1">{t.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={mail(t.subject)}
                className="inline-block bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-xs transition-colors"
              >
                {t.cta}
              </a>
              {t.link && <A href={t.link.href}>{t.link.label}</A>}
            </div>
          </div>
        ))}
      </div>

      <P>{rich(doc.social)}</P>
    </StaticPage>
  );
}

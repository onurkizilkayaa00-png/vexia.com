// Yasal ve kurumsal sayfaların (About, Privacy, Terms...) içeriği düz veri olarak tutulur
// ve burada sayfa bileşenlerine çevrilir. Metin içinde iki basit işaret kullanılabilir:
//   **kalın yazı**        ->  <strong>
//   [link yazısı](/adres) ->  link (site içi adresler otomatik olarak sayfanın diline çevrilir)

import React from 'react';
import Link from '@/app/_components/LocaleLink';
import { A, Callout, H3, OL, P, UL, type StaticSection } from '@/app/_components/StaticPage';
import { categories } from '@/app/[lang]/category/[slug]/categoryData';
import { categoryLabel, getDictionary } from '@/app/_components/dictionary';
import { isLocale, type Locale } from '@/app/_components/i18n';

export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { h3: string }
  | { callout: { title?: string; text: string } }
  | { steps: { n: string; title: string; text: string }[] }
  | { categories: true };

export type LegalSection = { id: string; title: string; blocks: Block[] };

export type LegalDoc = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  updated?: string;
  sections: LegalSection[];
};

// Sayfanın dilindeki içeriği seçer; o dil yoksa İngilizcesini kullanır
export function pickLocale<T>(all: Partial<Record<Locale, T>> & { en: T }, lang: string): T {
  return (isLocale(lang) && all[lang]) || all.en;
}

// **kalın** ve [link](adres) işaretlerini bileşene çevirir
export function rich(text: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={i++}>{m[1]}</strong>);
    else out.push(<A key={i++} href={m[3]}>{m[2]}</A>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : <>{out}</>;
}

function renderBlock(b: Block, lang: string, key: number): React.ReactNode {
  if ('p' in b) return <P key={key}>{rich(b.p)}</P>;
  if ('ul' in b) return <UL key={key}>{b.ul.map((li, i) => <li key={i}>{rich(li)}</li>)}</UL>;
  if ('ol' in b) return <OL key={key}>{b.ol.map((li, i) => <li key={i}>{rich(li)}</li>)}</OL>;
  if ('h3' in b) return <H3 key={key}>{b.h3}</H3>;
  if ('callout' in b) return <Callout key={key} title={b.callout.title}>{rich(b.callout.text)}</Callout>;
  if ('steps' in b) {
    return (
      <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
        {b.steps.map((s) => (
          <div key={s.n} className="border border-current/15 rounded-md p-5">
            <p className="font-mono text-xs font-bold text-red-600 tracking-widest">{s.n}</p>
            <h3 className="font-serif text-xl font-bold mt-2 mb-2">{s.title}</h3>
            <p className="text-sm leading-6 opacity-80">{s.text}</p>
          </div>
        ))}
      </div>
    );
  }
  if ('categories' in b) {
    const t = getDictionary(lang);
    return (
      <ul key={key} className="flex flex-wrap gap-2 mb-4">
        {categories.map((c) => (
          <li key={c.label}>
            <Link
              href={c.href}
              {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-block border border-current/20 rounded-full px-3.5 py-1.5 text-sm hover:border-red-600 hover:text-red-600 transition-colors"
            >
              {categoryLabel(t, c.label)}
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return null;
}

export function renderSections(sections: LegalSection[], lang: string): StaticSection[] {
  return sections.map((s) => ({
    id: s.id,
    title: s.title,
    body: <>{s.blocks.map((b, i) => renderBlock(b, lang, i))}</>,
  }));
}

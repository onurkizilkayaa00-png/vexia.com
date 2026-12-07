'use client';

import T from '@/app/_components/T';
import React, { useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import PoetryShell from './PoetryShell';
import { FeaturedPoemCard, PoetMiniCard, SectionHeading, StandardPoemCard } from './PoemCards';
import {
  ALL_POEMS,
  POEMS_HREF,
  POETRY_HREF,
  getPoem,
  getPoet,
  type Poem,
  poemHref,
  poemsByPoet,
  poetHref,
} from './poetryData';

// Şiir detay sayfası tasarımı (/poem/[slug]). Fotoğraf yok; şiirin kendisi öne çıkar.
// Bu dosya: app/_components/PoemDetail.tsx

export default function PoemDetail({ slug, data }: { slug: string; data?: Poem & { intro?: string; sourceUrl?: string } }) {
  const [darkMode, setDarkMode] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const poem = getPoem(slug) || data || null;
  if (!poem) return null;

  const poet = getPoet(poem.poetSlug);
  const text = poem.fullText || poem.lines;
  const isFull = Boolean(poem.fullText);
  const lineCount = text.split('\n').filter((l) => l.trim()).length;

  const index = ALL_POEMS.findIndex((p) => p.slug === poem.slug);
  const prev = index > 0 ? ALL_POEMS[index - 1] : ALL_POEMS[ALL_POEMS.length - 1];
  const next = index < ALL_POEMS.length - 1 ? ALL_POEMS[index + 1] : ALL_POEMS[0];

  const moreByPoet = poemsByPoet(poem.poetSlug).filter((p) => p.slug !== poem.slug);
  const sameTheme = ALL_POEMS.filter((p) => p.slug !== poem.slug && p.theme === poem.theme && p.poetSlug !== poem.poetSlug).slice(0, 2);
  const latest = ALL_POEMS.filter((p) => p.slug !== poem.slug && !moreByPoet.includes(p)).slice(0, 6);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${poem.title} by ${poem.poet}`, url });
        return;
      }
    } catch (e: any) {
      if (e?.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied');
    } catch {}
  };

  const copyPoem = async () => {
    try {
      await navigator.clipboard.writeText(`${poem.title}\n\n${text}\n\n— ${poem.poet}`);
      showToast('Poem copied');
    } catch {}
  };

  const muted = darkMode ? 'text-neutral-400' : 'text-gray-500';
  const strong = darkMode ? 'text-[#f3f1ee]' : 'text-gray-900';
  const line = darkMode ? 'border-neutral-800' : 'border-gray-200';
  const card = darkMode ? 'bg-neutral-900/40 border-neutral-800' : 'bg-gray-50 border-gray-200';

  return (
    <PoetryShell active="poems" darkMode={darkMode} setDarkMode={setDarkMode} spacer={{ fixed: 'h-[75px]', normal: 'h-[66px] sm:h-36' }}>
      <main className="font-serif">

        {/* ŞİİR */}
        <article className="max-w-3xl mx-auto px-4 pt-8 pb-10">
          {/* Yol: Poetry / Tema */}
          <nav aria-label="Breadcrumb" className="font-sans text-[11px] font-bold uppercase tracking-widest">
            <Link href={POETRY_HREF} className={`${muted} hover:text-red-600`}><T k={"Poetry"} /></Link>
            <span className={`mx-2 ${muted}`}>/</span>
            <span className="text-red-600">{poem.theme}</span>
          </nav>

          <h1 className={`mt-5 text-[38px] sm:text-[54px] font-normal italic leading-[1.08] tracking-tight ${strong}`}>
            “{poem.title}”
          </h1>

          <p className={`mt-4 text-[20px] sm:text-[23px] leading-snug ${darkMode ? 'text-neutral-300' : 'text-gray-800'}`}>
            A poem by{' '}
            {poet ? (
              <Link href={poetHref(poem.poetSlug)} className="text-red-600 hover:underline decoration-1 underline-offset-4">
                {poem.poet}
              </Link>
            ) : (
              <span className="text-red-600">{poem.poet}</span>
            )}
          </p>

          {/* Bilgi + paylaş çubuğu */}
          <div className={`relative border-y py-3 mt-7 flex flex-wrap items-center justify-between gap-3 text-[11px] font-sans font-medium tracking-wider uppercase ${line} ${darkMode ? 'text-neutral-300' : 'text-gray-700'}`}>
            <div className="flex items-center gap-3">
              <span>{poem.readTime}</span>
              <span className={muted}>•</span>
              <span>{lineCount} lines</span>
              <span className={muted}>•</span>
              <span className={isFull ? '' : 'text-red-600'}>{isFull ? 'Full text' : 'Excerpt'}</span>
            </div>
            <div className="flex items-center gap-5">
              <button type="button" onClick={copyPoem} className="hover:text-red-600 cursor-pointer"><T k={"COPY"} /></button>
              <button type="button" onClick={share} className="hover:text-red-600 flex items-center gap-1 cursor-pointer">
                <span><T k={"SHARE"} /></span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
            {toast && (
              <span className="absolute right-0 -bottom-9 bg-black text-white normal-case tracking-normal text-xs px-3 py-1.5 rounded-full shadow">
                {toast}
              </span>
            )}
          </div>

          {/* Günün şiiri: kısa tanıtım (yapay zekâ yazar; şiir metni Vikikaynak'tan) */}
          {data?.intro && (
            <p className={`mt-8 font-serif text-[17px] leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-gray-700'}`}>{data.intro}</p>
          )}

          {/* Şiir metni */}
          <div className="relative mt-12">
            <span aria-hidden="true" className="absolute -top-14 -left-3 sm:-left-8 text-[140px] leading-none font-serif text-red-600/15 select-none">
              “
            </span>
            <div className="relative pl-5 sm:pl-8 border-l-[3px] border-red-600">
              <p className={`whitespace-pre-line text-[20px] sm:text-[24px] leading-[1.75] italic ${darkMode ? 'text-neutral-100' : 'text-gray-900'}`}>
                {text}
              </p>
            </div>
            <p className={`mt-8 text-right font-sans text-xs font-bold uppercase tracking-[0.25em] ${muted}`}>
              — {poem.poet}
            </p>
            {data?.sourceUrl && (
              <p className={`mt-3 text-right font-sans text-[11px] ${muted}`}>
                <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-red-600">Wikisource</a>
              </p>
            )}
            {!isFull && (
              <p className={`mt-6 font-sans text-xs ${muted}`}>
                <T k={"This page features an excerpt from the poem."} />
              </p>
            )}
          </div>
        </article>

        {/* ŞİİR + ŞAİR BİLGİSİ */}
        <section className="max-w-3xl mx-auto px-4 pb-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-6 ${card}`}>
            <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-red-600 mb-4"><T k={"About the poem"} /></p>
            <dl className="font-sans text-sm space-y-2.5">
              {[
                ['Title', poem.title],
                ['Poet', poem.poet],
                ['Theme', poem.theme],
                ['Reading time', poem.readTime],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className={muted}>{k}</dt>
                  <dd className={`text-right font-semibold ${strong}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          {poet && (
            <div className="flex flex-col gap-3">
              <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-red-600 sm:mt-0"><T k={"About the poet"} /></p>
              <PoetMiniCard poet={poet} darkMode={darkMode} poemCount={poemsByPoet(poet.slug).length} />
              <Link href={poetHref(poet.slug)} className="font-sans text-xs font-bold uppercase tracking-widest text-red-600 hover:underline self-start">
                <T k={"View profile"} /> &rarr;
              </Link>
            </div>
          )}
        </section>

        {/* ÖNCEKİ / SONRAKİ ŞİİR */}
        <nav aria-label="More poems" className={`max-w-3xl mx-auto px-4 mb-14`}>
          <div className={`grid grid-cols-2 border-y ${line}`}>
            <Link href={poemHref(prev.slug)} className={`group py-5 pr-4 border-r ${line}`}>
              <span className={`block font-sans text-[10px] font-bold uppercase tracking-widest ${muted}`}>&larr; <T k={"Previous poem"} /></span>
              <span className={`block mt-1.5 text-[17px] sm:text-[19px] italic leading-snug group-hover:text-red-600 ${strong}`}>“{prev.title}”</span>
              <span className={`block mt-1 font-sans text-[11px] ${muted}`}>{prev.poet}</span>
            </Link>
            <Link href={poemHref(next.slug)} className="group py-5 pl-4 text-right">
              <span className={`block font-sans text-[10px] font-bold uppercase tracking-widest ${muted}`}><T k={"Next poem"} /> &rarr;</span>
              <span className={`block mt-1.5 text-[17px] sm:text-[19px] italic leading-snug group-hover:text-red-600 ${strong}`}>“{next.title}”</span>
              <span className={`block mt-1 font-sans text-[11px] ${muted}`}>{next.poet}</span>
            </Link>
          </div>
        </nav>

        {/* AYNI ŞAİRDEN */}
        {moreByPoet.length > 0 && (
          <section className={`max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-12 border-t ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
            <SectionHeading title={`More by ${poem.poet}`} href={poetHref(poem.poetSlug)} darkMode={darkMode} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreByPoet.slice(0, 3).map((p, i) => (
                <StandardPoemCard key={p.slug} poem={p} index={i} darkMode={darkMode} />
              ))}
            </div>
          </section>
        )}

        {/* BENZER TEMA */}
        {sameTheme.length > 0 && (
          <section className={`max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-12 border-t ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
            <SectionHeading title={`More on ${poem.theme}`} darkMode={darkMode} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sameTheme.map((p) => (
                <FeaturedPoemCard key={p.slug} poem={p} darkMode={darkMode} label={`✦ ${p.theme.toUpperCase()}`} />
              ))}
            </div>
          </section>
        )}

        {/* SON ŞİİRLER */}
        <section className={`max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-4 border-t ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
          <SectionHeading title="Latest Poems" href={POEMS_HREF} darkMode={darkMode} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map((p, i) => (
              <StandardPoemCard key={p.slug} poem={p} index={i} darkMode={darkMode} />
            ))}
          </div>
        </section>

      </main>
    </PoetryShell>
  );
}

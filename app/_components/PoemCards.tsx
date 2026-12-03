'use client';

import T from '@/app/_components/T';
import React from 'react';
import Link from '@/app/_components/LocaleLink';
import { poemHref, poetHref, poetInitials, type Poem, type Poet } from './poetryData';

// Şiir bölümünün ortak kartları. Kartların tamamı tıklanabilir ve şiir detay sayfasını açar (/poem/[slug]).
// Bu dosya: app/_components/PoemCards.tsx

type CardPoem = Pick<Poem, 'slug' | 'title' | 'poet' | 'lines' | 'theme' | 'readTime'>;

// Öne çıkan yatay şiir kartı (Poetry sayfası)
export function FeaturedPoemCard({ poem, darkMode, label = '✦ POEM OF THE MONTH' }: { poem: CardPoem; darkMode: boolean; label?: string }) {
  return (
    <Link
      href={poemHref(poem.slug)}
      className={`group block relative p-6 sm:p-8 rounded-xl border-l-4 border-red-600 border-y border-r transition-all hover:shadow-md ${
        darkMode
          ? "bg-neutral-900/60 border-neutral-800 hover:border-neutral-700"
          : "bg-gray-50 border-gray-200 hover:border-gray-300 shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between font-sans text-xs uppercase tracking-wider mb-3">
        <span className="text-red-600 font-bold flex items-center gap-1">{label}</span>
        <span className={darkMode ? "text-neutral-500" : "text-gray-400"}>{poem.poet}</span>
      </div>

      <h3 className={`text-2xl sm:text-3xl font-serif italic mb-4 group-hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
        “{poem.title}”
      </h3>

      <blockquote className={`text-base sm:text-lg italic font-light leading-relaxed border-l pl-4 my-4 whitespace-pre-line ${
        darkMode ? "text-neutral-300 border-neutral-700" : "text-gray-700 border-gray-300"
      }`}>
        {poem.lines}
      </blockquote>

      <div className={`flex items-center justify-between font-sans text-xs pt-4 border-t mt-6 ${darkMode ? "border-neutral-800/80" : "border-gray-200"}`}>
        <span><T k={"By"} /> <strong className={darkMode ? "text-white" : "text-gray-900"}>{poem.poet}</strong></span>
        <span className={darkMode ? "text-neutral-400" : "text-gray-500"}>{poem.readTime}</span>
      </div>
    </Link>
  );
}

// 3'lü grid kartı: sıraya göre 3 farklı görünüm (Poetry sayfası ve detay sayfalarındaki listeler)
export function StandardPoemCard({ poem, index, darkMode }: { poem: CardPoem; index: number; darkMode: boolean }) {
  const isAltVariant = index % 3 === 1;
  const isMinimalVariant = index % 3 === 2;
  const footBorder = darkMode ? "border-neutral-800" : "border-gray-200";

  if (isMinimalVariant) {
    return (
      <Link
        href={poemHref(poem.slug)}
        className={`group p-6 rounded-xl border border-dashed flex flex-col justify-between transition-all ${
          darkMode ? "border-neutral-800 bg-transparent hover:border-neutral-700" : "border-gray-300 bg-transparent hover:border-gray-400"
        }`}
      >
        <div>
          <span className="font-sans text-[11px] uppercase tracking-widest text-red-600 font-semibold mb-2 block">
            {poem.theme}
          </span>
          <h4 className={`text-xl font-serif italic mb-3 group-hover:text-red-600 transition-colors ${darkMode ? "text-neutral-200" : "text-gray-800"}`}>
            “{poem.title}”
          </h4>
          <p className={`text-sm italic font-light leading-relaxed whitespace-pre-line line-clamp-4 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
            {poem.lines}
          </p>
        </div>
        <div className={`font-sans text-xs uppercase tracking-wider pt-4 mt-6 border-t text-gray-400 ${footBorder}`}>
          BY {poem.poet}
        </div>
      </Link>
    );
  }

  if (isAltVariant) {
    return (
      <Link
        href={poemHref(poem.slug)}
        className={`group p-6 rounded-xl border flex flex-col justify-between shadow-sm transition-all ${
          darkMode
            ? "bg-neutral-900/90 border-neutral-700 hover:border-neutral-600"
            : "bg-gray-100/70 border-gray-200 hover:border-gray-300"
        }`}
      >
        <div>
          <span className={`inline-block font-sans text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded mb-3 ${
            darkMode ? "bg-red-950/60 text-red-400 border border-red-900/40" : "bg-red-100 text-red-700 border border-red-200"
          }`}>
            {poem.theme}
          </span>
          <h4 className={`text-xl font-serif italic mb-3 group-hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
            “{poem.title}”
          </h4>
          <p className={`text-sm italic leading-relaxed whitespace-pre-line line-clamp-4 border-l-2 border-red-600 pl-3 ${darkMode ? "text-neutral-300" : "text-gray-700"}`}>
            {poem.lines}
          </p>
        </div>
        <div className={`font-sans text-xs pt-4 mt-6 border-t text-gray-400 ${footBorder}`}>
          <T k={"BY"} /> <strong className={darkMode ? "text-neutral-200" : "text-gray-800"}>{poem.poet}</strong>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={poemHref(poem.slug)}
      className={`group p-6 rounded-xl border flex flex-col justify-between transition-all ${
        darkMode
          ? "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700"
          : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
      }`}
    >
      <div>
        <span className="font-sans text-[11px] uppercase tracking-widest text-gray-400 mb-2 block">
          {poem.poet}
        </span>
        <h4 className={`text-xl font-serif italic mb-3 group-hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
          “{poem.title}”
        </h4>
        <p className={`text-sm italic font-light leading-relaxed whitespace-pre-line line-clamp-4 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
          {poem.lines}
        </p>
      </div>
      <div className={`font-sans text-xs uppercase tracking-wider pt-4 mt-6 border-t text-gray-400 ${footBorder}`}>
        BY {poem.poet}
      </div>
    </Link>
  );
}

// Poems sayfasındaki 4'lü grid kartı
export function GridPoemCard({ poem, darkMode }: { poem: CardPoem; darkMode: boolean }) {
  return (
    <Link
      href={poemHref(poem.slug)}
      className={`group rounded-xl border p-7 min-h-[300px] flex flex-col justify-between transition-all hover:shadow-lg ${
        darkMode ? "bg-neutral-900/40 border-neutral-800 hover:border-neutral-700" : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
      }`}
    >
      <div>
        <div className="flex items-center justify-between font-sans text-xs uppercase tracking-wider mb-3">
          <span className="text-red-600 font-bold">{poem.theme}</span>
          <span className={darkMode ? "text-neutral-500" : "text-gray-400"}>{poem.readTime}</span>
        </div>
        <h3 className={`text-xl font-serif italic mb-3 group-hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
          “{poem.title}”
        </h3>
        <p className={`text-sm italic font-light leading-relaxed line-clamp-3 mb-6 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
          {poem.lines}
        </p>
      </div>
      <div className={`pt-4 border-t flex justify-between items-center font-sans text-xs ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
        <span><T k={"By"} /> <strong className={darkMode ? "text-white" : "text-gray-800"}>{poem.poet}</strong></span>
        <span className="font-semibold text-red-600 group-hover:text-red-500 transition-colors"><T k={"READ"} /> &rarr;</span>
      </div>
    </Link>
  );
}

// Küçük şair kartı (şair profili ve şiir detay sayfalarında)
export function PoetMiniCard({ poet, darkMode, poemCount }: { poet: Poet; darkMode: boolean; poemCount?: number }) {
  return (
    <Link
      href={poetHref(poet.slug)}
      className={`group flex items-center gap-4 p-5 rounded-xl border transition-all hover:shadow-md ${
        darkMode ? "bg-neutral-900/40 border-neutral-800 hover:border-neutral-700" : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
      }`}
    >
      <span className="flex-none w-14 h-14 rounded-full border-2 border-red-600 text-red-600 flex items-center justify-center font-serif italic text-lg">
        {poetInitials(poet.name)}
      </span>
      <span className="min-w-0">
        <span className={`block font-serif text-lg leading-tight group-hover:underline truncate ${darkMode ? "text-white" : "text-gray-900"}`}>{poet.name}</span>
        <span className="block mt-1 font-sans text-[11px] uppercase tracking-wider text-red-600 font-semibold truncate">{poet.role}</span>
        <span className={`block mt-0.5 font-sans text-[11px] ${darkMode ? "text-neutral-500" : "text-gray-500"}`}>
          {[poet.country, poet.born && `b. ${poet.born}`, poemCount ? `${poemCount} ${poemCount === 1 ? 'poem' : 'poems'}` : null].filter(Boolean).join(' · ')}
        </span>
      </span>
    </Link>
  );
}

// Bölüm başlığı (kırmızı eğik çizgi + başlık + isteğe bağlı "View all")
export function SectionHeading({ title, href, darkMode }: { title: string; href?: string; darkMode: boolean }) {
  return (
    <div className={`flex justify-between items-center pb-2 mb-6 border-b ${darkMode ? 'border-neutral-700' : 'border-black'}`}>
      <div className="flex items-center space-x-2">
        <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
        <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className={`text-xs font-mono font-bold tracking-widest uppercase hover:text-red-600 ${darkMode ? 'text-neutral-400' : 'text-gray-800'}`}
        >
          <T k={"VIEW ALL"} /> &rarr;
        </Link>
      )}
    </div>
  );
}

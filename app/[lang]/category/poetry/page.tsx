'use client';

import T from '@/app/_components/T';
import React, { useState } from 'react';
import PoetryShell from '@/app/_components/PoetryShell';
import { FeaturedPoemCard, StandardPoemCard } from '@/app/_components/PoemCards';
import { POETRY_COLLECTION, collectionFor } from '@/app/_components/poetryData';
import { useLocale } from '@/app/_components/LocaleLink';

// app/category/poetry/page.tsx
// Şiir verisi: app/_components/poetryData.ts · Kartlar tıklanınca /poem/[slug] açılır.

export default function PoetryPage() {
  // Sayfanın dilindeki şiirler/şairler önce
  const COLLECTION = collectionFor(useLocale());
  const [darkMode, setDarkMode] = useState(false);

  return (
    <PoetryShell active="poems" darkMode={darkMode} setDarkMode={setDarkMode}>

      {/* SAYFA BAŞLIĞI (Menü ile aynı renk arka plan ve hafif küçültülmüş başlık) */}
      <header className={`py-12 border-b ${darkMode ? "bg-[#0a0a0b] border-neutral-800" : "bg-white border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-600 mb-2">
            <span><T k={"Words That Stay"} /></span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-light tracking-tight">
            <T k={"Poetry for a"} /> <span className="italic font-serif text-red-600"><T k={"kinder world."} /></span>
          </h1>
          <p className={`mt-2 text-sm sm:text-base font-light max-w-xl ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
            Read. Reflect. Feel. A purely text-first architectural layout for verses and immortal lines.
          </p>
        </div>
      </header>

      {/* İÇERİK ALANI */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14 font-serif">

        {/* --- HALKA 1 --- */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[COLLECTION[0], COLLECTION[1]].filter(Boolean).map((poem) => (
            <FeaturedPoemCard key={poem.id} poem={poem} darkMode={darkMode} />
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTION.slice(2, 8).map((poem, idx) => (
            <StandardPoemCard key={poem.id} poem={poem} index={idx} darkMode={darkMode} />
          ))}
        </section>

        {/* --- HALKA 2 --- */}
        <section className={`grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-dashed ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          {[COLLECTION[8], COLLECTION[9]].filter(Boolean).map((poem) => (
            <FeaturedPoemCard key={poem.id} poem={poem} darkMode={darkMode} />
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTION.slice(10, 16).map((poem, idx) => (
            <StandardPoemCard key={poem.id} poem={poem} index={idx} darkMode={darkMode} />
          ))}
        </section>

        {/* --- HALKA 3 --- */}
        <section className={`grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-dashed ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          {[COLLECTION[16], COLLECTION[17]].filter(Boolean).map((poem) => (
            <FeaturedPoemCard key={poem.id} poem={poem} darkMode={darkMode} />
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTION.slice(18, 24).map((poem, idx) => (
            <StandardPoemCard key={poem.id} poem={poem} index={idx} darkMode={darkMode} />
          ))}
        </section>

      </main>

    </PoetryShell>
  );
}

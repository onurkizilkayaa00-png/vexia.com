'use client';

import React, { useState } from 'react';
import PoetryShell from '@/app/_components/PoetryShell';
import { GridPoemCard } from '@/app/_components/PoemCards';
import { POETRY_COLLECTION, collectionFor } from '@/app/_components/poetryData';
import { useLocale } from '@/app/_components/LocaleLink';

// app/category/poems/page.tsx
// Şiir verisi: app/_components/poetryData.ts · Kartlar tıklanınca /poem/[slug] açılır.

export default function PoemsPage() {
  // Sayfanın dilindeki şiirler/şairler önce
  const COLLECTION = collectionFor(useLocale());
  const [darkMode, setDarkMode] = useState(false);

  return (
    <PoetryShell active="poems" darkMode={darkMode} setDarkMode={setDarkMode} spacer={{ fixed: 'h-[75px]', normal: 'h-[66px] sm:h-36' }}>

      {/* ANA İÇERİK: 24 ŞİİR KARTI GRID */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-serif">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTION.map((poem) => (
            <GridPoemCard key={poem.id} poem={poem} darkMode={darkMode} />
          ))}
        </div>

        {/* Sayfalama (Pagination) */}
        <div className={`flex items-center justify-center gap-2 pt-16 ${COLLECTION.length <= 12 ? "hidden" : ""}`}>
          <button aria-label="Previous Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&lt;</button>
          <button className="w-9 h-9 rounded-lg bg-red-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-sm">1</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>2</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>3</button>
          <span className={darkMode ? "text-neutral-600" : "text-gray-400"}>...</span>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>12</button>
          <button aria-label="Next Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&gt;</button>
        </div>

      </main>

    </PoetryShell>
  );
}

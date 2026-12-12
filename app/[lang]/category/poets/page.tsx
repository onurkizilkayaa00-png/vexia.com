'use client';

import T from '@/app/_components/T';
import React, { useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useLocaleRouter as useRouter, useLocale } from '@/app/_components/LocaleLink';
import PoetryShell from '@/app/_components/PoetryShell';
import { POETS_DIRECTORY, poetsFor, poemHref, poetHref, poetSlugFor } from '@/app/_components/poetryData';

// app/category/poets/page.tsx
// Şair verisi: app/_components/poetryData.ts
// Kart tıklanınca şair profili (/poet/[slug]), şiir başlığı tıklanınca şiir detayı (/poem/[slug]) açılır.

const ALPHABET = ["All", "A", "B", "C", "Ç", "D", "E", "F", "G", "H", "I", "İ", "J", "K", "L", "M", "N", "O", "Ö", "P", "R", "S", "Ş", "T", "U", "Ü", "V", "Y", "Z"];

export default function PoetsPage() {
  // Sayfanın dilindeki şiirler/şairler önce
  const DIRECTORY = poetsFor(useLocale());
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState("All");

  const filteredPoets = selectedLetter === "All"
    ? DIRECTORY
    : DIRECTORY.filter(p => p.letter === selectedLetter);

  return (
    <PoetryShell active="poets" darkMode={darkMode} setDarkMode={setDarkMode} spacer={{ fixed: 'h-[75px]', normal: 'h-[50px] sm:h-28' }}>

      {/* ANA İÇERİK: UYARI VE ALFABETİK FİLTRE (Logonun altına, sayfa akışına düzgünce yerleştirildi) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-serif">
        
        {/* Şair seçimi için İngilizce uyarı */}
        <div className="mb-4 text-center">
          <p className={`text-xs sm:text-sm font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
            <T k={"Select a letter below to explore poets and their verses alphabetically."} />
          </p>
        </div>

        {/* Küçültülmüş Harf Seçim Barı */}
        <div className={`flex items-center justify-start sm:justify-center overflow-x-auto gap-1.5 p-3 rounded-xl border mb-10 scrollbar-none ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-gray-50 border-gray-200"}`}>
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              className={`w-7 h-7 sm:w-8 sm:h-8 text-[11px] font-mono font-bold rounded-full flex items-center justify-center transition-all flex-shrink-0 cursor-pointer ${
                selectedLetter === letter
                  ? "bg-red-600 text-white shadow-md scale-105"
                  : darkMode ? "bg-neutral-800 text-neutral-300 hover:bg-neutral-700" : "bg-white text-gray-800 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* ŞAİR KARTLARI GRID (Artırılmış Yükseklik) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPoets.length > 0 ? (
            filteredPoets.map((poet) => {
              const profile = poetHref(poetSlugFor(poet.poetName));
              return (
                // Kartın tamamı şairin profil sayfasını açar; şiir başlığı şiirin detay sayfasını açar
                <div
                  key={poet.id}
                  role="link"
                  tabIndex={0}
                  aria-label={`${poet.poetName} profile`}
                  onClick={() => router.push(profile)}
                  onKeyDown={(e) => { if (e.key === 'Enter') router.push(profile); }}
                  className={`group cursor-pointer rounded-xl border p-7 min-h-[300px] flex flex-col justify-between transition-all hover:shadow-lg ${
                    darkMode ? "bg-neutral-900/40 border-neutral-800 hover:border-neutral-700" : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-sans text-xs uppercase tracking-wider mb-3">
                      <span className="text-red-600 font-bold group-hover:underline">{poet.poetName}</span>
                      <span className={darkMode ? "text-neutral-500" : "text-gray-400"}>{poet.readTime}</span>
                    </div>

                    <Link href={poemHref(poet.slug)} onClick={(e) => e.stopPropagation()}>
                      <h3 className={`text-xl font-serif italic mb-3 hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
                        “{poet.poemTitle}”
                      </h3>
                    </Link>

                    <p className={`text-sm italic font-light leading-relaxed line-clamp-3 mb-6 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                      {poet.poemLines}
                    </p>
                  </div>

                  <div className={`pt-4 border-t space-y-3 font-sans text-xs ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                    <div className={`flex justify-between ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                      <span><T k={"Role:"} /> <strong className={darkMode ? "text-white" : "text-gray-800"}>{poet.role}</strong></span>
                      <span><T k={"Born:"} /> <strong className={darkMode ? "text-white" : "text-gray-800"}>{poet.born}</strong></span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-red-600 font-mono font-semibold uppercase">{poet.country}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-red-600 group-hover:text-red-500 transition-colors">
                        <T k={"VIEW PROFILE"} /> &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className={`text-base font-serif italic ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                No poets or verses found under letter '{selectedLetter}'.
              </p>
            </div>
          )}
        </div>

        {/* Sayfalama (Pagination) */}
        <div className={`flex items-center justify-center gap-2 pt-12 ${DIRECTORY.length <= 12 ? "hidden" : ""}`}>
          <button aria-label="Previous Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&lt;</button>
          <button className="w-9 h-9 rounded-lg bg-red-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-sm">1</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>2</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>3</button>
          <span className={darkMode ? "text-neutral-600" : "text-gray-400"}>...</span>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>5</button>
          <button aria-label="Next Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&gt;</button>
        </div>

      </main>

    </PoetryShell>
  );
}

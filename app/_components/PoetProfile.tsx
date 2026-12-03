'use client';

import T from '@/app/_components/T';
import React, { useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import PoetryShell from './PoetryShell';
import { PoetMiniCard, SectionHeading, StandardPoemCard, FeaturedPoemCard } from './PoemCards';
import { ALL_POETS, POETS_HREF, getPoet, poemsByPoet, poetInitials } from './poetryData';

// Şair profil sayfası tasarımı (/poet/[slug]). Fotoğraf yerine isim baş harfleri kullanılır.
// Bu dosya: app/_components/PoetProfile.tsx

const withArticle = (word: string) => (/^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`);

export default function PoetProfile({ slug }: { slug: string }) {
  const [darkMode, setDarkMode] = useState(false);

  const poet = getPoet(slug);
  if (!poet) return null;

  const poems = poemsByPoet(poet.slug);
  const featured = poems[0];
  const others = ALL_POETS.filter((p) => p.slug !== poet.slug);
  // Önce aynı harf / aynı ülkeden şairler, sonra diğerleri
  const related = [
    ...others.filter((p) => p.letter === poet.letter || (poet.country && p.country === poet.country)),
    ...others.filter((p) => !(p.letter === poet.letter || (poet.country && p.country === poet.country))),
  ].slice(0, 4);

  // Kayıttaki bilgilerden oluşan kısa profil metni
  const role = poet.role.toLowerCase();
  const profile = [
    `${poet.name} is ${withArticle(role)}${poet.country ? ` associated with ${poet.country}` : ''}${poet.born ? ` (born ${poet.born})` : ''}.`,
    poems.length
      ? `The Vexia's poetry collection features ${poems.length} ${poems.length === 1 ? 'work' : 'works'} by ${poet.name}, including “${featured.title}”. Each poem is presented in a clean, text-first layout designed for slow, attentive reading.`
      : `Works by ${poet.name} will be added to The Vexia's poetry collection soon.`,
    `Explore the poems below, or browse more voices from our A–Z poets directory.`,
  ];

  const muted = darkMode ? 'text-neutral-400' : 'text-gray-500';
  const strong = darkMode ? 'text-[#f3f1ee]' : 'text-gray-900';
  const line = darkMode ? 'border-neutral-800' : 'border-gray-200';

  return (
    <PoetryShell active="poets" darkMode={darkMode} setDarkMode={setDarkMode} spacer={{ fixed: 'h-[75px]', normal: 'h-[66px] sm:h-36' }}>
      <main className="font-serif">

        {/* PROFİL BAŞLIĞI */}
        <section className="max-w-3xl mx-auto px-4 pt-8 pb-10">
          <nav aria-label="Breadcrumb" className="font-sans text-[11px] font-bold uppercase tracking-widest">
            <Link href={POETS_HREF} className={`${muted} hover:text-red-600`}><T k={"Poets"} /></Link>
            <span className={`mx-2 ${muted}`}>/</span>
            <span className="text-red-600">{poet.letter}</span>
          </nav>

          <div className="mt-6 flex items-center gap-5 sm:gap-7">
            <span className="flex-none w-20 h-20 sm:w-28 sm:h-28 rounded-full border-[3px] border-red-600 text-red-600 flex items-center justify-center font-serif italic text-3xl sm:text-4xl">
              {poetInitials(poet.name)}
            </span>
            <div className="min-w-0">
              <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-red-600"><T k={"Poet profile"} /></p>
              <h1 className={`mt-1 text-[36px] sm:text-[52px] font-normal leading-[1.05] tracking-tight ${strong}`}>{poet.name}</h1>
              <p className={`mt-2 text-[18px] sm:text-[21px] italic ${darkMode ? 'text-neutral-300' : 'text-gray-700'}`}>{poet.role}</p>
            </div>
          </div>

          {/* Bilgi çubuğu */}
          <div className={`mt-8 grid grid-cols-3 border-y ${line} font-sans text-center`}>
            {[
              ['Born', poet.born || '—'],
              ['Country', poet.country || '—'],
              ['Poems', String(poems.length)],
            ].map(([k, v], i) => (
              <div key={k} className={`py-4 ${i < 2 ? `border-r ${line}` : ''}`}>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${muted}`}>{k}</p>
                <p className={`mt-1 text-[15px] sm:text-[17px] font-semibold ${strong}`}>{v}</p>
              </div>
            ))}
          </div>

          {/* Profil metni */}
          <div className="mt-10">
            <p className="mb-2 text-[18px] sm:text-[20px] font-sans font-bold tracking-[0.25em] text-red-600 uppercase"><T k={"The Profile"} /></p>
            <div className="pl-5 border-l-[3px] border-red-600 space-y-4">
              {profile.map((p, i) => (
                <p key={i} className={`text-[18px] sm:text-[21px] leading-[1.6] ${i === 0 ? 'italic' : ''} ${darkMode ? 'text-neutral-200' : 'text-gray-900'}`}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ÖNE ÇIKAN ŞİİR */}
        {featured && (
          <section className="max-w-3xl mx-auto px-4 pb-12">
            <FeaturedPoemCard poem={featured} darkMode={darkMode} label="✦ FEATURED POEM" />
          </section>
        )}

        {/* ŞAİRİN ŞİİRLERİ */}
        {poems.length > 1 && (
          <section className={`max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-12 border-t ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
            <SectionHeading title={`Poems by ${poet.name}`} darkMode={darkMode} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {poems.slice(1).map((p, i) => (
                <StandardPoemCard key={p.slug} poem={p} index={i} darkMode={darkMode} />
              ))}
            </div>
          </section>
        )}

        {/* DİĞER ŞAİRLER */}
        <section className={`max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-4 border-t ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
          <SectionHeading title="More Poets" href={POETS_HREF} darkMode={darkMode} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <PoetMiniCard key={p.slug} poet={p} darkMode={darkMode} poemCount={poemsByPoet(p.slug).length} />
            ))}
          </div>
        </section>

      </main>
    </PoetryShell>
  );
}

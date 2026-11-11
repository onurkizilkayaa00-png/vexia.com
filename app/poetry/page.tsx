"use client";

import React, { useState } from "react";
import Link from "next/link";

// 18 Adet Şiir Veri Kümesi (6'lı gruplar ve 2'li yatay kutular için)
const POETRY_COLLECTION = [
  // Halka 1: 2 Yatay + 6 Grid
  { id: "p1", title: "The Wild Swans at Coole", poet: "W. B. Yeats", lines: "The trees are in their autumn beauty,\nThe woodland paths are dry,\nUnder the October twilight the water\nMirrors a still sky...", slug: "the-wild-swans-at-coole", theme: "Nature" },
  { id: "p2", title: "Tonight I Can Write", poet: "Pablo Neruda", lines: "Tonight I can write the saddest lines.\nWrite, for example: 'The night is starry\nand the blue wind shakes the window...'", slug: "tonight-i-can-write", theme: "Melancholy" },
  { id: "p3", title: "Wild Geese", poet: "Mary Oliver", lines: "You do not have to be good.\nYou do not have to walk on your knees\nfor a hundred miles through the desert...", slug: "wild-geese", theme: "Self-Reflection" },
  { id: "p4", title: "Hope is the thing with feathers", poet: "Emily Dickinson", lines: "Hope is the thing with feathers\nThat perches in the soul,\nAnd sings the tune without the words...", slug: "hope-is-the-thing-with-feathers", theme: "Hope" },
  { id: "p5", title: "Do Not Go Gentle Into That Good Night", poet: "Dylan Thomas", lines: "Do not go gentle into that good night,\nOld age should burn and rave at close of day;\nRage, rage against the dying of the light.", slug: "do-not-go-gentle", theme: "Mortality" },
  { id: "p6", title: "The Road Not Taken", poet: "Robert Frost", lines: "Two roads diverged in a yellow wood,\nAnd sorry I could not travel both\nAnd be one traveler, long I stood...", slug: "the-road-not-taken", theme: "Choices" },
  { id: "p7", title: "Ozymandias", poet: "Percy Bysshe Shelley", lines: "I met a traveller from an antique land,\nWho said—'Two vast and trunkless legs of stone\nStand in the desert...'", slug: "ozymandias", theme: "Legacy" },
  { id: "p8", title: "Sonnet 18", poet: "William Shakespeare", lines: "Shall I compare thee to a summer's day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May...", slug: "sonnet-18", theme: "Love" },

  // Halka 2: 2 Yatay + 6 Grid
  { id: "p9", title: "Phenomenal Woman", poet: "Maya Angelou", lines: "Pretty women wonder where my secret lies.\nI'm not cute or built to suit a fashion model's size\nBut when I start to tell them...", slug: "phenomenal-woman", theme: "Empowerment" },
  { id: "p10", title: "The Love Song of J. Alfred Prufrock", poet: "T. S. Eliot", lines: "Let us go then, you and I,\nWhen the evening is spread out against the sky\nLike a patient etherized upon a table...", slug: "prufrock", theme: "Modernism" },
  { id: "p11", title: "If—", poet: "Rudyard Kipling", lines: "If you can keep your head when all about you\nAre losing theirs and blaming it on you,\nIf you can trust yourself when all men doubt you...", slug: "if-kipling", theme: "Wisdom" },
  { id: "p12", title: "A Red, Red Rose", poet: "Robert Burns", lines: "O my Luve is like a red, red rose\nThat’s newly sprung in June;\nO my Luve is like the melodie\nThat’s sweetly played in tune.", slug: "a-red-red-rose", theme: "Romance" },
  { id: "p13", title: "Kubla Khan", poet: "Samuel Taylor Coleridge", lines: "In Xanadu did Kubla Khan\nA stately pleasure-dome decree:\nWhere Alph, the sacred river, ran\nThrough caverns measureless to man...", slug: "kubla-khan", theme: "Imagination" },
  { id: "p14", title: "The Raven", poet: "Edgar Allan Poe", lines: "Once upon a midnight dreary, while I pondered, weak and weary,\nOver many a quaint and curious volume of forgotten lore—\nWhile I nodded, nearly napping, suddenly there came a tapping...", slug: "the-raven", theme: "Gothic" },
  { id: "p15", title: "Annabel Lee", poet: "Edgar Allan Poe", lines: "It was many and many a year ago,\nIn a kingdom by the sea,\nThat a maiden there lived whom you may know\nBy the name of Annabel Lee...", slug: "annabel-lee", theme: "Devotion" },
  { id: "p16", title: "Stop all the clocks", poet: "W. H. Auden", lines: "Stop all the clocks, cut off the telephone,\nPrevent the dog from barking with a juicy bone,\nSilence the pianos and with muffled drum\nBring out the coffin, let the mourners come.", slug: "stop-all-the-clocks", theme: "Grief" },

  // Halka 3: 2 Yatay + 6 Grid
  { id: "p17", title: "Invictus", poet: "William Ernest Henley", lines: "Out of the night that covers me,\nBlack as the pit from pole to pole,\nI thank whatever gods may be\nFor my unconquerable soul.", slug: "invictus", theme: "Resilience" },
  { id: "p18", title: "Still I Rise", poet: "Maya Angelou", lines: "You may write me down in history\nWith your bitter, twisted lies,\nYou may trod me in the very dirt\nBut still, like dust, I'll rise.", slug: "still-i-rise", theme: "Strength" },
  { id: "p19", title: "She Walks in Beauty", poet: "Lord Byron", lines: "She walks in beauty, like the night\nOf cloudless climes and starry skies;\nAnd all that’s best of dark and bright\nMeet in her aspect and her eyes...", slug: "she-walks-in-beauty", theme: "Beauty" },
  { id: "p20", title: "Fire and Ice", poet: "Robert Frost", lines: "Some say the world will end in fire,\nSome say in ice.\nFrom what I’ve tasted of desire\nI hold with those who favor fire.", slug: "fire-and-ice", theme: "Passions" },
  { id: "p21", title: "Harlem", poet: "Langston Hughes", lines: "What happens to a dream deferred?\n\nDoes it dry up\nlike a raisin in the sun?\nOr fester like a sore—\nAnd then run?", slug: "harlem", theme: "Dreams" },
  { id: "p22", title: "Daffodils", poet: "William Wordsworth", lines: "I wandered lonely as a cloud\nThat floats on high o'er vales and hills,\nWhen all at once I saw a crowd,\nA host, of golden daffodils...", slug: "daffodils", theme: "Nature" },
  { id: "p23", title: "Jabberwocky", poet: "Lewis Carroll", lines: "’Twas brillig, and the slithy toves\nDid gyre and gimble in the wabe:\nAll mimsy were the borogoves,\nAnd the mome raths outgrabe.", slug: "jabberwocky", theme: "Whimsy" },
  { id: "p24", title: "Carry", poet: "Linda Hogan", lines: "From water’s depths, we come forth,\nCarrying memory of the ancient tide,\nSilent waters holding secrets,\nWhere spirit and world collide...", slug: "carry", theme: "Solitude" }
];

export default function PoetryPage() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? "bg-neutral-950 text-neutral-100 min-h-screen transition-colors duration-300" : "bg-white text-neutral-900 min-h-screen transition-colors duration-300"}>
      
      {/* 1. ÜST MENÜ (NAVBAR - AI Sayfası İle Birebir Aynı) */}
      <nav className={`border-b sticky top-0 z-50 backdrop-blur-md ${isDark ? "bg-neutral-950/90 border-neutral-800" : "bg-white/90 border-neutral-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-extrabold text-2xl tracking-tighter">
              THE <span className="text-red-600">VEXIA</span>
            </span>
          </Link>

          {/* Menü Linkleri */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/ai" className={`hover:text-red-500 transition-colors ${isDark ? "text-neutral-300" : "text-neutral-600"}`}>AI</Link>
            <Link href="/politics" className={`hover:text-red-500 transition-colors ${isDark ? "text-neutral-300" : "text-neutral-600"}`}>Politics</Link>
            <Link href="/poetry" className="text-red-600 font-bold border-b-2 border-red-600 pb-0.5">Poetry</Link>
            <Link href="/arts" className={`hover:text-red-500 transition-colors ${isDark ? "text-neutral-300" : "text-neutral-600"}`}>Arts</Link>
            <Link href="/lifestyle" className={`hover:text-red-500 transition-colors ${isDark ? "text-neutral-300" : "text-neutral-600"}`}>Lifestyle</Link>
          </div>

          {/* Dark / Light Mode Toggle Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-2 transition-all ${
                isDark 
                  ? "bg-neutral-900 border-neutral-700 text-neutral-200 hover:bg-neutral-800" 
                  : "bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"
              }`}
              title="Toggle Theme"
            >
              {isDark ? (
                <>
                  <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* SAYFA BAŞLIĞI */}
      <header className={`py-12 border-b ${isDark ? "border-neutral-800 bg-neutral-950" : "border-neutral-200 bg-neutral-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-600 mb-2">
            <span>Words That Stay</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-light tracking-tight">
            Poetry for a <span className="italic font-serif text-red-600">kinder world.</span>
          </h1>
          <p className={`mt-2 text-sm sm:text-base font-light max-w-xl ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
            Read. Reflect. Feel. A purely text-first architectural layout for verses and immortal lines.
          </p>
        </div>
      </header>

      {/* İÇERİK ALANI */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14 font-serif">

        {/* --- HALKA 1 --- */}
        {/* Yatay 2'li Öne Çıkan Şiir Kutuları */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[POETRY_COLLECTION[0], POETRY_COLLECTION[1]].map((poem) => (
            <FeaturedPoemCard key={poem.id} poem={poem} isDark={isDark} />
          ))}
        </section>

        {/* 2 Satır Toplam 6'lı Şiir Grid'i */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POETRY_COLLECTION.slice(2, 8).map((poem, idx) => (
            <StandardPoemCard key={poem.id} poem={poem} index={idx} isDark={isDark} />
          ))}
        </section>

        {/* --- HALKA 2 --- */}
        {/* Yatay 2'li Öne Çıkan Şiir Kutuları */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-dashed border-neutral-300 dark:border-neutral-800">
          {[POETRY_COLLECTION[8], POETRY_COLLECTION[9]].map((poem) => (
            <FeaturedPoemCard key={poem.id} poem={poem} isDark={isDark} />
          ))}
        </section>

        {/* 2 Satır Toplam 6'lı Şiir Grid'i */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POETRY_COLLECTION.slice(10, 16).map((poem, idx) => (
            <StandardPoemCard key={poem.id} poem={poem} index={idx} isDark={isDark} />
          ))}
        </section>

        {/* --- HALKA 3 --- */}
        {/* Yatay 2'li Öne Çıkan Şiir Kutuları */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-dashed border-neutral-300 dark:border-neutral-800">
          {[POETRY_COLLECTION[16], POETRY_COLLECTION[17]].map((poem) => (
            <FeaturedPoemCard key={poem.id} poem={poem} isDark={isDark} />
          ))}
        </section>

        {/* 2 Satır Toplam 6'lı Şiir Grid'i */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POETRY_COLLECTION.slice(18, 24).map((poem, idx) => (
            <StandardPoemCard key={poem.id} poem={poem} index={idx} isDark={isDark} />
          ))}
        </section>

      </main>

      {/* FOOTER (AI Sayfası İle Birebir Aynı) */}
      <footer className={`border-t py-12 mt-20 ${isDark ? "bg-neutral-950 border-neutral-800 text-neutral-400" : "bg-neutral-50 border-neutral-200 text-neutral-600"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className={`font-extrabold text-xl tracking-tighter ${isDark ? "text-white" : "text-neutral-900"}`}>
                THE <span className="text-red-600">VEXIA</span>
              </span>
              <p className="text-xs mt-1">© 2026 The Vexia Network. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-6 text-xs font-sans">
              <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
              <Link href="/terms" className="hover:underline">Terms of Service</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// BİLEŞEN 1: Yatay Öne Çıkan Şiir Kartı (Görseldeki Kırmızı Çizgili Kutu Yapısı)
function FeaturedPoemCard({ poem, isDark }: { poem: any; isDark: boolean }) {
  return (
    <div className={`relative p-6 sm:p-8 rounded-xl border-l-4 border-red-600 border-y border-r transition-all ${
      isDark 
        ? "bg-neutral-900/60 border-neutral-800 hover:border-neutral-700" 
        : "bg-neutral-50 border-neutral-200 hover:border-neutral-300 shadow-sm"
    }`}>
      <div className="flex items-center justify-between font-sans text-xs uppercase tracking-wider mb-3">
        <span className="text-red-600 font-bold flex items-center gap-1">
          ✦ POEM OF THE MONTH
        </span>
        <span className={isDark ? "text-neutral-500" : "text-neutral-400"}>{poem.poet}</span>
      </div>

      <Link href={`/poetry/${poem.slug}`}>
        <h3 className={`text-2xl sm:text-3xl font-serif italic mb-4 hover:text-red-600 transition-colors ${
          isDark ? "text-white" : "text-neutral-900"
        }`}>
          “{poem.title}”
        </h3>
      </Link>

      <blockquote className={`text-base sm:text-lg italic font-light leading-relaxed border-l border-neutral-400 dark:border-neutral-700 pl-4 my-4 whitespace-pre-line ${
        isDark ? "text-neutral-300" : "text-neutral-700"
      }`}>
        {poem.lines}
      </blockquote>

      <div className="flex items-center justify-between font-sans text-xs pt-4 border-t border-neutral-200 dark:border-neutral-800/80 mt-6">
        <span>By <strong className={isDark ? "text-white" : "text-neutral-900"}>{poem.poet}</strong></span>
        <span className={isDark ? "text-neutral-400" : "text-neutral-500"}>3 min read</span>
      </div>
    </div>
  );
}

// BİLEŞEN 2: 3'lü Grid Kartı (Farklı Varyasyonlu Tasarımlar)
function StandardPoemCard({ poem, index, isDark }: { poem: any; index: number; isDark: boolean }) {
  // Tek düzeliği kırmak için 3 ayrı görsel varyasyon:
  const isAltVariant = index % 3 === 1;
  const isMinimalVariant = index % 3 === 2;

  if (isMinimalVariant) {
    return (
      <div className={`p-6 rounded-xl border border-dashed flex flex-col justify-between transition-all ${
        isDark ? "border-neutral-800 bg-transparent hover:border-neutral-700" : "border-neutral-300 bg-transparent hover:border-neutral-400"
      }`}>
        <div>
          <span className="font-sans text-[11px] uppercase tracking-widest text-red-600 font-semibold mb-2 block">
            {poem.theme}
          </span>
          <Link href={`/poetry/${poem.slug}`}>
            <h4 className={`text-xl font-serif italic mb-3 hover:text-red-600 transition-colors ${isDark ? "text-neutral-200" : "text-neutral-800"}`}>
              “{poem.title}”
            </h4>
          </Link>
          <p className={`text-sm italic font-light leading-relaxed whitespace-pre-line ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
            {poem.lines}
          </p>
        </div>
        <div className="font-sans text-xs uppercase tracking-wider pt-4 mt-6 border-t border-neutral-200 dark:border-neutral-800 text-neutral-400">
          BY {poem.poet}
        </div>
      </div>
    );
  }

  if (isAltVariant) {
    return (
      <div className={`p-6 rounded-xl border flex flex-col justify-between shadow-sm transition-all ${
        isDark 
          ? "bg-neutral-900/90 border-neutral-700 hover:border-neutral-600" 
          : "bg-neutral-100/70 border-neutral-200 hover:border-neutral-300"
      }`}>
        <div>
          <span className={`inline-block font-sans text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded mb-3 ${
            isDark ? "bg-red-950/60 text-red-400 border border-red-900/40" : "bg-red-100 text-red-700 border border-red-200"
          }`}>
            {poem.theme}
          </span>
          <Link href={`/poetry/${poem.slug}`}>
            <h4 className={`text-xl font-serif italic mb-3 hover:text-red-600 transition-colors ${isDark ? "text-white" : "text-neutral-900"}`}>
              “{poem.title}”
            </h4>
          </Link>
          <p className={`text-sm italic leading-relaxed whitespace-pre-line border-l-2 border-red-600 pl-3 ${isDark ? "text-neutral-300" : "text-neutral-700"}`}>
            {poem.lines}
          </p>
        </div>
        <div className="font-sans text-xs pt-4 mt-6 border-t border-neutral-200 dark:border-neutral-800 text-neutral-400">
          BY <strong className={isDark ? "text-neutral-200" : "text-neutral-800"}>{poem.poet}</strong>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-xl border flex flex-col justify-between transition-all ${
      isDark 
        ? "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700" 
        : "bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"
    }`}>
      <div>
        <span className="font-sans text-[11px] uppercase tracking-widest text-neutral-400 mb-2 block">
          {poem.poet}
        </span>
        <Link href={`/poetry/${poem.slug}`}>
          <h4 className={`text-xl font-serif italic mb-3 hover:text-red-600 transition-colors ${isDark ? "text-white" : "text-neutral-900"}`}>
            “{poem.title}”
          </h4>
        </Link>
        <p className={`text-sm italic font-light leading-relaxed whitespace-pre-line ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
          {poem.lines}
        </p>
      </div>
      <div className="font-sans text-xs uppercase tracking-wider pt-4 mt-6 border-t border-neutral-200 dark:border-neutral-800 text-neutral-400">
        BY {poem.poet}
      </div>
    </div>
  );
}

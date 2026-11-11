'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// 24 Adet Şiir Veri Kümesi (Poems Sayfası İçin)
const POEMS_DATABASE = [
  { id: "p1", title: "The Wild Swans at Coole", poet: "W. B. Yeats", lines: "The trees are in their autumn beauty,\nThe woodland paths are dry,\nUnder the October twilight the water\nMirrors a still sky...", slug: "the-wild-swans-at-coole", theme: "Nature", readTime: "3 min read" },
  { id: "p2", title: "Tonight I Can Write", poet: "Pablo Neruda", lines: "Tonight I can write the saddest lines.\nWrite, for example: 'The night is starry\nand the blue wind shakes the window...'", slug: "tonight-i-can-write", theme: "Melancholy", readTime: "4 min read" },
  { id: "p3", title: "Wild Geese", poet: "Mary Oliver", lines: "You do not have to be good.\nYou do not have to walk on your knees\nfor a hundred miles through the desert...", slug: "wild-geese", theme: "Self-Reflection", readTime: "3 min read" },
  { id: "p4", title: "Hope is the thing with feathers", poet: "Emily Dickinson", lines: "Hope is the thing with feathers\nThat perches in the soul,\nAnd sings the tune without the words...", slug: "hope-is-the-thing-with-feathers", theme: "Hope", readTime: "2 min read" },
  { id: "p5", title: "Do Not Go Gentle Into That Good Night", poet: "Dylan Thomas", lines: "Do not go gentle into that good night,\nOld age should burn and rave at close of day;\nRage, rage against the dying of the light.", slug: "do-not-go-gentle", theme: "Mortality", readTime: "3 min read" },
  { id: "p6", title: "The Road Not Taken", poet: "Robert Frost", lines: "Two roads diverged in a yellow wood,\nAnd sorry I could not travel both\nAnd be one traveler, long I stood...", slug: "the-road-not-taken", theme: "Choices", readTime: "3 min read" },
  { id: "p7", title: "Ozymandias", poet: "Percy Bysshe Shelley", lines: "I met a traveller from an antique land,\nWho said—'Two vast and trunkless legs of stone\nStand in the desert...'", slug: "ozymandias", theme: "Legacy", readTime: "4 min read" },
  { id: "p8", title: "Sonnet 18", poet: "William Shakespeare", lines: "Shall I compare thee to a summer's day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May...", slug: "sonnet-18", theme: "Love", readTime: "3 min read" },
  { id: "p9", title: "Phenomenal Woman", poet: "Maya Angelou", lines: "Pretty women wonder where my secret lies.\nI'm not cute or built to suit a fashion model's size\nBut when I start to tell them...", slug: "phenomenal-woman", theme: "Empowerment", readTime: "4 min read" },
  { id: "p10", title: "The Love Song of J. Alfred Prufrock", poet: "T. S. Eliot", lines: "Let us go then, you and I,\nWhen the evening is spread out against the sky\nLike a patient etherized upon a table...", slug: "prufrock", theme: "Modernism", readTime: "5 min read" },
  { id: "p11", title: "If—", poet: "Rudyard Kipling", lines: "If you can keep your head when all about you\nAre losing theirs and blaming it on you,\nIf you can trust yourself when all men doubt you...", slug: "if-kipling", theme: "Wisdom", readTime: "4 min read" },
  { id: "p12", title: "A Red, Red Rose", poet: "Robert Burns", lines: "O my Luve is like a red, red rose\nThat’s newly sprung in June;\nO my Luve is like the melodie\nThat’s sweetly played in tune.", slug: "a-red-red-rose", theme: "Romance", readTime: "3 min read" },
  { id: "p13", title: "Kubla Khan", poet: "Samuel Taylor Coleridge", lines: "In Xanadu did Kubla Khan\nA stately pleasure-dome decree:\nWhere Alph, the sacred river, ran\nThrough caverns measureless to man...", slug: "kubla-khan", theme: "Imagination", readTime: "5 min read" },
  { id: "p14", title: "The Raven", poet: "Edgar Allan Poe", lines: "Once upon a midnight dreary, while I pondered, weak and weary,\nOver many a quaint and curious volume of forgotten lore—\nWhile I nodded, nearly napping, suddenly there came a tapping...", slug: "the-raven", theme: "Gothic", readTime: "6 min read" },
  { id: "p15", title: "Annabel Lee", poet: "Edgar Allan Poe", lines: "It was many and many a year ago,\nIn a kingdom by the sea,\nThat a maiden there lived whom you may know\nBy the name of Annabel Lee...", slug: "annabel-lee", theme: "Devotion", readTime: "4 min read" },
  { id: "p16", title: "Stop all the clocks", poet: "W. H. Auden", lines: "Stop all the clocks, cut off the telephone,\nPrevent the dog from barking with a juicy bone,\nSilence the pianos and with muffled drum\nBring out the coffin, let the mourners come.", slug: "stop-all-the-clocks", theme: "Grief", readTime: "3 min read" },
  { id: "p17", title: "Invictus", poet: "William Ernest Henley", lines: "Out of the night that covers me,\nBlack as the pit from pole to pole,\nI thank whatever gods may be\nFor my unconquerable soul.", slug: "invictus", theme: "Resilience", readTime: "3 min read" },
  { id: "p18", title: "Still I Rise", poet: "Maya Angelou", lines: "You may write me down in history\nWith your bitter, twisted lies,\nYou may trod me in the very dirt\nBut still, like dust, I'll rise.", slug: "still-i-rise", theme: "Strength", readTime: "4 min read" },
  { id: "p19", title: "She Walks in Beauty", poet: "Lord Byron", lines: "She walks in beauty, like the night\nOf cloudless climes and starry skies;\nAnd all that’s best of dark and bright\nMeet in her aspect and her eyes...", slug: "she-walks-in-beauty", theme: "Beauty", readTime: "3 min read" },
  { id: "p20", title: "Fire and Ice", poet: "Robert Frost", lines: "Some say the world will end in fire,\nSome say in ice.\nFrom what I’ve tasted of desire\nI hold with those who favor fire.", slug: "fire-and-ice", theme: "Passions", readTime: "2 min read" },
  { id: "p21", title: "Harlem", poet: "Langston Hughes", lines: "What happens to a dream deferred?\n\nDoes it dry up\nlike a raisin in the sun?\nOr fester like a sore—\nAnd then run?", slug: "harlem", theme: "Dreams", readTime: "3 min read" },
  { id: "p22", title: "Daffodils", poet: "William Wordsworth", lines: "I wandered lonely as a cloud\nThat floats on high o'er vales and hills,\nWhen all at once I saw a crowd,\nA host, of golden daffodils...", slug: "daffodils", theme: "Nature", readTime: "3 min read" },
  { id: "p23", title: "Jabberwocky", poet: "Lewis Carroll", lines: "’Twas brillig, and the slithy toves\nDid gyre and gimble in the wabe:\nAll mimsy were the borogoves,\nAnd the mome raths outgrabe.", slug: "jabberwocky", theme: "Whimsy", readTime: "3 min read" },
  { id: "p24", title: "Carry", poet: "Linda Hogan", lines: "From water’s depths, we come forth,\nCarrying memory of the ancient tide,\nSilent waters holding secrets,\nWhere spirit and world collide...", slug: "carry", theme: "Solitude", readTime: "3 min read" }
];

const exploreLinks = [
  { label: "World", href: "/world" },
  { label: "Politics", href: "/politics" },
  { label: "Tech", href: "/ai" },
  { label: "Sports", href: "#" },
  { label: "Lifestyle", href: "/lifestyle" },
  { label: "Art-Culture", href: "/arts" },
  { label: "Biographies", href: "#" },
  { label: "Economy", href: "#" },
  { label: "Games", href: "#" },
  { label: "Tv-series", href: "/tv-series" },
  { label: "Tv-shows", href: "/tv-shows" },
  { label: "Poetry", href: "/poetry" },
  { label: "Gastronomy", href: "#" },
  { label: "Travel", href: "#" },
  { label: "AI", href: "#" },
  { label: "Human-Stories", href: "#" },
  { label: "Movies", href: "#" },
  { label: "Poems", href: "#" },
  { label: "Poets", href: "#" },
  { label: "The Feed", href: "/the-feed" }
];

export default function PoemsPage() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 30) {
        setScrollStage(0);
      } else if (y >= 30 && y < 100) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* 2. HEADER */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b ${
          darkMode ? "bg-[#0a0a0b] border-neutral-800" : "bg-white border-gray-200"
        } ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative pt-4 pb-4 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            
            {/* SOL KISIM */}
            <div className={`flex items-center space-x-0.5 sm:space-x-5 pr-1 sm:pr-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-1.5 sm:mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
              </div>

              <button type="button" aria-label="Menu" className={`focus:outline-none cursor-pointer p-0.5 sm:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className={`focus:outline-none cursor-pointer p-0.5 sm:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Mobil: dark mode butonu arama butonunun yanında */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`sm:hidden p-0.5 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              <Link href="/poems" className="text-[13px] font-bold tracking-wide text-red-600 hidden md:inline border-b-2 border-red-600 pb-0.5">Poems</Link>
              <Link href="/poets" className={`text-[13px] font-normal tracking-wide hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Poets</Link>
            </div>

            {/* ORTA KISIM: LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 mt-16 sm:mt-25">
              <div
                className={`transition-all duration-300 flex items-center justify-center px-6 py-1 pointer-events-auto ${
                  darkMode ? "bg-[#0a0a0b]" : "bg-white"
                } ${
                  scrollStage === 0
                    ? "h-20 md:h-36 opacity-100"
                    : scrollStage === 1
                    ? "h-10 opacity-50 -translate-y-1"
                    : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img
                  src={darkMode ? "/kırmızı_beyaz_logo.png" : "/logo.png"}
                  alt="The Vexia Logo"
                  className="h-full w-auto object-contain"
                />
              </div>

              <div
                className={`transition-all duration-300 px-0 sm:px-4 pointer-events-auto ${
                  darkMode ? "sm:bg-[#0a0a0b]" : "sm:bg-white"
                } ${
                  scrollStage === 2 ? "h-3.5 sm:h-6 opacity-100 block -mt-10 sm:-mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-1 sm:pl-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 hidden sm:flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              <a href="#" className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[75px]" /> : <div className="h-[66px] sm:h-36" />}

      {/* ANA İÇERİK: 24 ŞİİR KARTI GRID */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-serif">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POEMS_DATABASE.map((poem) => (
            <div 
              key={poem.id} 
              className={`rounded-xl border p-7 min-h-[300px] flex flex-col justify-between transition-all hover:shadow-lg ${
                darkMode ? "bg-neutral-900/40 border-neutral-800 hover:border-neutral-700" : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-sans text-xs uppercase tracking-wider mb-3">
                  <span className="text-red-600 font-bold">{poem.theme}</span>
                  <span className={darkMode ? "text-neutral-500" : "text-gray-400"}>{poem.readTime}</span>
                </div>

                <Link href={`/poetry/${poem.slug}`}>
                  <h3 className={`text-xl font-serif italic mb-3 hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
                    “{poem.title}”
                  </h3>
                </Link>

                <p className={`text-sm italic font-light leading-relaxed line-clamp-3 mb-6 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  {poem.lines}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-neutral-800 flex justify-between items-center font-sans text-xs">
                <span>By <strong className={darkMode ? "text-white" : "text-gray-800"}>{poem.poet}</strong></span>
                <Link
                  href={`/poetry/${poem.slug}`}
                  className="font-semibold text-red-600 hover:text-red-500 transition-colors"
                >
                  READ &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Sayfalama (Pagination) */}
        <div className="flex items-center justify-center gap-2 pt-16">
          <button aria-label="Previous Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&lt;</button>
          <button className="w-9 h-9 rounded-lg bg-red-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-sm">1</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>2</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>3</button>
          <span className={darkMode ? "text-neutral-600" : "text-gray-400"}>...</span>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>12</button>
          <button aria-label="Next Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&gt;</button>
        </div>

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-10 md:pt-14 pb-8 md:pb-10 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-6 md:space-y-10">

          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-6 md:gap-x-8 gap-y-7 md:gap-y-10 pb-6 md:pb-10 border-b ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}>

            {/* EXPLORE */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600 md:text-center">Explore</h4>
              <ul className={`grid grid-cols-3 gap-x-4 gap-y-2 md:grid-flow-col md:grid-rows-10 md:grid-cols-2 md:gap-x-10 md:gap-y-2.5 md:w-fit md:mx-auto text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-red-600 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* WATCH & LISTEN */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2 md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shorts Video</a></li>
              </ul>
            </div>

            {/* ABOUT */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2 md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Standards</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* FOLLOW */}
            <div className="col-span-2 md:col-span-1 space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Tiktok</a></li>
              </ul>
            </div>

            {/* MARKA KARTI */}
            <div className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-4 md:p-6 border space-y-3 md:space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-10 md:w-14 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-3 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-[13px] md:text-sm text-center md:text-left font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`block text-center md:text-left text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                </span>
              </div>
            </div>

          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between text-[11px] md:text-xs font-mono space-y-3 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
            <div className="flex items-center space-x-2 md:space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-4 md:h-5 w-auto opacity-90" />
              <span className="text-left">&copy; {new Date().getFullYear()} The VEXIA World News Group. All Rights Reserved.</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:gap-x-6 text-[11px] md:text-xs font-bold">
              <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-red-600 transition-colors">Cookie Preferences</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

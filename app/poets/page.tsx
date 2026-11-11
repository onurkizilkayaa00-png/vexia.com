'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// 24 Adet Şiir ve Şair Veri Kümesi (Default 24 adet gösterim için)
const POETS_DATABASE = [
  { id: "p1", poetName: "Ahmet Hamdi Tanpınar", letter: "A", born: "1901", country: "Turkey", role: "Novelist & Poet", poemTitle: "Peace", poemLines: "In the silence of the night, between the shadows of an ancient city, a soul lost in thought...", readTime: "3 min read", slug: "peace" },
  { id: "p2", poetName: "Ahmet Haşim", letter: "A", born: "1884", country: "Turkey", role: "Symbolist Poet", poemTitle: "The Ladder", poemLines: "A ladder, a shadow, and a lonely dusk... And you again, far away...", readTime: "5 min read", slug: "the-ladder" },
  { id: "p3", poetName: "Atillâ İlhan", letter: "A", born: "1925", country: "Turkey", role: "Poet & Journalist", poemTitle: "I Am Bound To You", poemLines: "I am bound to you because I am human, because I loved you, because I will love...", readTime: "3 min read", slug: "i-am-bound-to-you" },
  { id: "p4", poetName: "Arthur Rimbaud", letter: "A", born: "1854", country: "France", role: "Avant-garde Poet", poemTitle: "The Drunken Boat", poemLines: "As I was descending down impassable Rivers, I no longer felt myself guided by haulers...", readTime: "6 min read", slug: "the-drunken-boat" },
  { id: "p5", poetName: "Anna Akhmatova", letter: "A", born: "1889", country: "Russia", role: "Modernist Poet", poemTitle: "Requiem", poemLines: "No, not under a foreign sky, and not under foreign wings—I was with my people then...", readTime: "4 min read", slug: "requiem" },
  { id: "p6", poetName: "Audre Lorde", letter: "A", born: "1934", country: "USA", role: "Intersection Poet", poemTitle: "A Litany for Survival", poemLines: "For those of us who live at the shoreline standing upon the salt of rages...", readTime: "4 min read", slug: "a-litany-for-survival" },
  { id: "p7", poetName: "Aristophanes", letter: "A", born: "446 BC", country: "Greece", role: "Classical Playwright", poemTitle: "Chorus of Clouds", poemLines: "Eternal clouds, arise from the deep-resounding sea, to our crests of leafy woods...", readTime: "5 min read", slug: "chorus-of-clouds" },
  { id: "p8", poetName: "Adonis", letter: "A", born: "1930", country: "Syria", role: "Essayist & Poet", poemTitle: "A Grave for New York", poemLines: "Cities of asphalt, towering steel, and the endless march of human ambition...", readTime: "5 min read", slug: "grave-for-new-york" },
  { id: "p9", poetName: "Baudelaire", letter: "B", born: "1821", country: "France", role: "Decadent Poet", poemTitle: "The Flowers of Evil", poemLines: "Folly and error, sin and stingy greed, occupy our minds and work our souls...", readTime: "4 min read", slug: "flowers-of-evil" },
  { id: "p10", poetName: "Bedri Rahmi Eyüboğlu", letter: "B", born: "1911", country: "Turkey", role: "Painter & Poet", poemTitle: "Black Tutu", poemLines: "Let me hold your hands, my love, let the world spin faster...", readTime: "3 min read", slug: "black-tutu" },
  { id: "p11", poetName: "Cemal Süreya", letter: "C", born: "1931", country: "Turkey", role: "Modernist Poet", poemTitle: "Üvercinka", poemLines: "Love comes riding on the wing of a bird, and that very moment, everything begins anew...", readTime: "4 min read", slug: "uvercinka" },
  { id: "p12", poetName: "Cahit Sıtkı Tarancı", letter: "C", born: "1910", country: "Turkey", role: "Lyric Poet", poemTitle: "Age Thirty-Five", poemLines: "Thirty-five is the middle of the road! Dante leaves us halfway...", readTime: "3 min read", slug: "age-thirty-five" },
  { id: "p13", poetName: "Dante Alighieri", letter: "D", born: "1265", country: "Italy", role: "Epic Poet", poemTitle: "The Divine Comedy", poemLines: "Midway upon the journey of our life I found myself within a forest dark...", readTime: "7 min read", slug: "divine-comedy" },
  { id: "p14", poetName: "Dylan Thomas", letter: "D", born: "1914", country: "Wales", role: "Lyric Poet", poemTitle: "Do Not Go Gentle", poemLines: "Do not go gentle into that good night, old age should burn and rave at close of day...", readTime: "3 min read", slug: "do-not-go-gentle" },
  { id: "p15", poetName: "Emily Dickinson", letter: "E", born: "1830", country: "USA", role: "Recluse Poet", poemTitle: "Hope is the thing", poemLines: "Hope is the thing with feathers that perches in the soul...", readTime: "2 min read", slug: "hope-is-the-thing" },
  { id: "p16", poetName: "Edgar Allan Poe", letter: "E", born: "1809", country: "USA", role: "Gothic Poet", poemTitle: "The Raven", poemLines: "Once upon a midnight dreary, while I pondered, weak and weary...", readTime: "6 min read", slug: "the-raven" },
  { id: "p17", poetName: "Friedrich Hölderlin", letter: "F", born: "1770", country: "Germany", role: "Romantic Poet", poemTitle: "The Half of Life", poemLines: "With yellow pears dowsed and full of wild roses hangs the land into the lake...", readTime: "4 min read", slug: "half-of-life" },
  { id: "p18", poetName: "Federico García Lorca", letter: "F", born: "1898", country: "Spain", role: "Playwright & Poet", poemTitle: "Ballad of the Spanish Guard", poemLines: "Their horses are black, their horses are black...", readTime: "4 min read", slug: "spanish-guard" },
  { id: "p19", poetName: "Goethe", letter: "G", born: "1749", country: "Germany", role: "Polymath & Poet", poemTitle: "Wanderer's Nightsong", poemLines: "Over all the peaks is peace, in all the treetops you feel...", readTime: "3 min read", slug: "wanderers-nightsong" },
  { id: "p20", poetName: "George Gordon Byron", letter: "G", born: "1788", country: "United Kingdom", role: "Romantic Poet", poemTitle: "She Walks in Beauty", poemLines: "She walks in beauty, like the night of cloudless climes and starry skies...", readTime: "3 min read", slug: "she-walks-in-beauty" },
  { id: "p21", poetName: "Homer", letter: "H", born: "8th BC", country: "Greece", role: "Epic Bard", poemTitle: "The Odyssey", poemLines: "Tell me, O muse, of that ingenious hero who travelled far and wide...", readTime: "8 min read", slug: "the-odyssey" },
  { id: "p22", poetName: "Heinrich Heine", letter: "H", born: "1797", country: "Germany", role: "Lyric Poet", poemTitle: "Lorelei", poemLines: "I know not what it should augur that I am so sorrowful...", readTime: "4 min read", slug: "lorelei" },
  { id: "p23", poetName: "İsmet Özel", letter: "İ", born: "1944", country: "Turkey", role: "Modernist Poet", poemTitle: "A Wayfarer", poemLines: "A wayfarer knows the roads are long and mountains are steep...", readTime: "4 min read", slug: "a-wayfarer" },
  { id: "p24", poetName: "John Keats", letter: "J", born: "1795", country: "United Kingdom", role: "Romantic Poet", poemTitle: "Ode on a Grecian Urn", poemLines: "Thou still unravished bride of quietness, thou foster-child of silence...", readTime: "5 min read", slug: "grecian-urn" }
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

const ALPHABET = ["All", "A", "B", "C", "Ç", "D", "E", "F", "G", "H", "I", "İ", "J", "K", "L", "M", "N", "O", "Ö", "P", "R", "S", "Ş", "T", "U", "Ü", "V", "Y", "Z"];

export default function PoetsPage() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState("All");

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

  const filteredPoets = selectedLetter === "All"
    ? POETS_DATABASE
    : POETS_DATABASE.filter(p => p.letter === selectedLetter);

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

              <Link href="/poetry" className={`text-[13px] font-normal tracking-wide hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Poems</Link>
              <Link href="/poets" className="text-[13px] font-bold tracking-wide text-red-600 hidden md:inline border-b-2 border-red-600 pb-0.5">Poets</Link>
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
      {scrollStage === 2 ? <div className="h-[75px]" /> : <div className="h-[50px] sm:h-28" />}

      {/* ANA İÇERİK: UYARI VE ALFABETİK FİLTRE (Logonun altına, sayfa akışına düzgünce yerleştirildi) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-serif">
        
        {/* Şair seçimi için İngilizce uyarı */}
        <div className="mb-4 text-center">
          <p className={`text-xs sm:text-sm font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
            Select a letter below to explore poets and their verses alphabetically.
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
            filteredPoets.map((poet) => (
              <div 
                key={poet.id} 
                className={`rounded-xl border p-7 min-h-[300px] flex flex-col justify-between transition-all hover:shadow-lg ${
                  darkMode ? "bg-neutral-900/40 border-neutral-800 hover:border-neutral-700" : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-sans text-xs uppercase tracking-wider mb-3">
                    <span className="text-red-600 font-bold">{poet.poetName}</span>
                    <span className={darkMode ? "text-neutral-500" : "text-gray-400"}>{poet.readTime}</span>
                  </div>

                  <Link href={`/poetry/${poet.slug}`}>
                    <h3 className={`text-xl font-serif italic mb-3 hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
                      “{poet.poemTitle}”
                    </h3>
                  </Link>

                  <p className={`text-sm italic font-light leading-relaxed line-clamp-3 mb-6 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                    {poet.poemLines}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-neutral-800 space-y-3 font-sans text-xs">
                  <div className="flex justify-between text-gray-500 dark:text-neutral-400">
                    <span>Role: <strong className={darkMode ? "text-white" : "text-gray-800"}>{poet.role}</strong></span>
                    <span>Born: <strong className={darkMode ? "text-white" : "text-gray-800"}>{poet.born}</strong></span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-red-600 font-mono font-semibold uppercase">{poet.country}</span>
                    <Link
                      href={`/poets/${poet.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-500 transition-colors"
                    >
                      VIEW PROFILE &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className={`text-base font-serif italic ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                No poets or verses found under letter '{selectedLetter}'.
              </p>
            </div>
          )}
        </div>

        {/* Sayfalama (Pagination) */}
        <div className="flex items-center justify-center gap-2 pt-12">
          <button aria-label="Previous Page" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>&lt;</button>
          <button className="w-9 h-9 rounded-lg bg-red-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-sm">1</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>2</button>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>3</button>
          <span className={darkMode ? "text-neutral-600" : "text-gray-400"}>...</span>
          <button className={`w-9 h-9 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors cursor-pointer ${darkMode ? "border-neutral-800 hover:bg-neutral-800" : "border-gray-200 hover:bg-gray-100"}`}>5</button>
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

'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';

// Video veritabanı (Duotone / Gradyan renkler + Unsplash fotoğrafları)
const videoExplainers = [
  {
    id: 1,
    title: "European Security Council: New idea or a repackaged hybrid toolbox?",
    duration: "02:29",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "The EU agrees on new Return Order, longer detention and return hubs",
    duration: "02:42",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "What does it mean to be an ‘associate member’ of the EU?",
    duration: "02:36",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "The 'EU Kids Act' targets addictive apps to protect children online",
    duration: "02:14",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "EU digital wallet: 24 members will miss deadline",
    duration: "02:43",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    title: "Quantum computing breakthrough in European research centers",
    duration: "03:10",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    badge: "TECH",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

// Temiz Görselli Normal Kartlar (Efektsiz)
const bottomArticles = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80",
    alt: "Rabbit",
    source: "Illustration by Adam Maida / The Atlantic",
    title: "How the Rabbit Revolution Went Too Far",
    desc: "The golden age of vibrators is not what it seems.",
    author: "SARAH NEPOLA",
    borderClass: "sm:border-r border-gray-200 sm:pr-4"
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    alt: "People working",
    source: "Bloomberg / Getty",
    title: "America Has a Police Shortage",
    desc: "Many Americans have decided that their country has too many police officers.",
    author: "MALCOLM GLADWELL",
    borderClass: "lg:border-r border-gray-200 lg:pr-4"
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    alt: "Discussion",
    source: "The Atlantic",
    title: "Are We Too Political?",
    desc: "Long careers spent covering politicians have taught David Brooks the importance.",
    author: "DAVID BROOKS",
    borderClass: "sm:border-r border-gray-200 sm:pr-4"
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    alt: "Retro computer",
    source: "Illustration by Adam Maida",
    title: "Theranos-Style Fraud Has Become the Norm",
    desc: "Elizabeth Holmes was ahead of her time.",
    author: "IDREES KAHLOON",
    borderClass: ""
  }
];

// Premier League Match Data (Dinamik Canlı Sonuçlar)
const premierLeagueMatches = [
  { id: 1, home: "Arsenal", homeScore: 2, away: "Chelsea", awayScore: 1, status: "FT", minute: "90'", highlight: "Saka 78'" },
  { id: 2, home: "Man City", homeScore: 3, away: "Liverpool", awayScore: 2, status: "LIVE", minute: "74'", highlight: "Haaland 62'" },
  { id: 3, home: "Aston Villa", homeScore: 0, away: "Tottenham", awayScore: 0, status: "LIVE", minute: "38'", highlight: "HT Approaching" },
  { id: 4, home: "Newcastle", homeScore: 1, away: "Man United", awayScore: 1, status: "FT", minute: "90'", highlight: "Isak 44'" },
  { id: 5, home: "Brighton", homeScore: 0, away: "Everton", awayScore: 0, status: "21:00", minute: "TODAY", highlight: "Upcoming" }
];

const premierLeagueStandings = [
  { rank: 1, team: "Arsenal", mp: 9, gd: "+14", pts: 22 },
  { rank: 2, team: "Man City", mp: 9, gd: "+12", pts: 20 },
  { rank: 3, team: "Liverpool", mp: 9, gd: "+9", pts: 18 },
  { rank: 4, team: "Aston Villa", mp: 9, gd: "+5", pts: 17 },
  { rank: 5, team: "Chelsea", mp: 9, gd: "+4", pts: 15 }
];

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* HEADER */}
      <header className="w-full bg-white pt-6 pb-12">
        <div className="w-full px-4 sm:px-8 relative">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-300"></div>

          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
                <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                <button type="button" aria-label="Search" className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Popular</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Latest</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Newsletters</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-white px-8 py-2">
                <a href="/" className="block">
                  <img src="/logo.png" alt="The Vexia Logo" className="h-28 md:h-36 w-auto object-contain" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <div className="flex items-center space-x-5 bg-white pl-6 py-2 font-sans -translate-y-12">
                <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-2 pb-16 space-y-12">

        {/* TOP NEWS GRID (NEWS CATEGORY MANŞETI - EN YUKARIDA) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-3 space-y-6 border-r border-gray-200 pr-0 lg:pr-6">
            <Link href="/article/3" className="block group">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Harnik / Getty</p>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">
                  Siding With Putin Is a Huge Mistake
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
                  </p>
                </div>
              </article>
            </Link>

            <Link href="/article/4" className="block group">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                  Mamdani Is the Centrist We Have Been Waiting For
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    JONATHAN CHAIT
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE - TRUMP & PUTIN WORKING IMAGE */}
          <div className="lg:col-span-6 space-y-6 lg:px-4">
            <Link href="/article/main" className="block group">
              <article className="space-y-3 cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80" 
                    alt="Donald Trump and Vladimir Putin summit" 
                    className="w-full h-[400px] object-cover group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">
                  Mikhail Metzel / Sputnik / Kremlin via Reuters
                </p>

                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className="text-[38px] font-normal text-gray-900 leading-[1.12] group-hover:underline decoration-1 underline-offset-4">
                    America Is Now an Ally of Russia
                  </h1>

                  <p className="text-[24px] leading-[32px] text-black mx-auto max-w-[665px] font-normal not-italic text-center">
                    Donald Trump has abandoned the Western order.
                  </p>

                  <div className="pt-2">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-gray-900">
                      TOM NICHOLS
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
            <Link href="/article/5" className="block group">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Stephanie Hayes" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">The Atlantic Staff</p>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    STEPHANIE HAYES
                  </p>
                </div>
              </article>
            </Link>

            <Link href="/article/6" className="block group">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Philippe Lagasse" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                  Decoupling From the US Is Awkward
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    PHILIPPE LAGASSE
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* EURONEWS-STYLE SHORT VIDEO EXPLAINERS SECTION (ORİJİNAL YERİNDE) */}
        <section className="pt-8 border-t border-gray-300 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-extrabold font-sans text-gray-900 tracking-tight">
              Watch our video explainers
            </h2>
          </div>

          <div className="relative group">
            {/* Left Scroll Arrow */}
            <button
              type="button"
              onClick={() => scroll('left')}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Scrollable Video Cards Row */}
            <div 
              ref={scrollRef}
              className="flex space-x-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videoExplainers.map((video) => (
                <div 
                  key={video.id} 
                  onClick={() => setActiveVideo({ title: video.title, embedUrl: video.embedUrl })}
                  className={`flex-none w-[220px] sm:w-[240px] h-[380px] relative rounded-lg overflow-hidden group/card cursor-pointer shadow-sm border border-gray-200 ${video.bg}`}
                >
                  <img 
                    src={video.img} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" 
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

                  {/* Badge */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="bg-yellow-400 text-black text-[10px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                      {video.badge}
                    </span>
                  </div>

                  {/* Title & Play Duration */}
                  <div className="absolute bottom-4 left-4 right-4 space-y-2 text-white font-sans">
                    <p className="text-sm font-semibold leading-snug line-clamp-3">
                      {video.title}
                    </p>
                    <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                      <div className="w-6 h-6 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span>{video.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Scroll Arrow */}
            <button
              type="button"
              onClick={() => scroll('right')}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* BOTTOM EIGHT-CARD GRID (ORİJİNAL YERİNDE) */}
        <section className="pt-8 border-t border-gray-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomArticles.map((item) => (
              <Link key={item.id} href={`/article/${item.id}`} className="block group">
                <article className={`space-y-3 cursor-pointer pb-6 ${item.borderClass}`}>
                  <div className="relative h-44 rounded-xs overflow-hidden bg-gray-100">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <p className="text-[10px] text-gray-500 font-sans tracking-wide">
                    {item.source}
                  </p>

                  <h3 className="text-[20px] font-bold text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2">
                    {item.title}
                  </h3>

                  <p className="text-[20px] leading-[28px] font-normal text-gray-800">
                    {item.desc}
                  </p>

                  <div className="pt-1">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                      {item.author}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {/* THE ATLANTIC GAMES (BIREBIR GÖRSELDEN ALINAN KUSURSUZ TEMIZ TASARIM - image_7a2d5d.png) */}
        <section className="pt-8 pb-8 border-t border-gray-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-sm font-bold font-sans tracking-wider uppercase text-gray-900">
              THE ATLANTIC GAMES
            </h2>
            <a href="#" className="text-xs font-sans font-semibold text-gray-700 hover:text-black hover:underline flex items-center space-x-1">
              <span>See All Games</span>
              <span>&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans">

            {/* Game 1: Bracket City (Purple) */}
            <div className="bg-[#5b1d8f] text-white p-6 rounded-md flex flex-col justify-between h-[200px] shadow-xs hover:opacity-95 transition-opacity cursor-pointer">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-purple-200 block mb-2">
                  NEW GAME
                </span>
                <h3 className="text-2xl font-black tracking-tight text-white leading-tight">
                  Bracket City
                </h3>
              </div>
              <p className="text-xs font-medium text-purple-100">
                Daily Trivia League
              </p>
            </div>

            {/* Game 2: The Crossword (Dark Green) */}
            <div className="bg-[#006341] text-white p-6 rounded-md flex flex-col justify-between h-[200px] shadow-xs hover:opacity-95 transition-opacity cursor-pointer">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-200 block mb-2">
                  DAILY PUZZLE
                </span>
                <h3 className="text-2xl font-black tracking-tight text-white leading-tight">
                  The Crossword
                </h3>
              </div>
              <p className="text-xs font-medium text-emerald-100">
                Test your knowledge
              </p>
            </div>

            {/* Game 3: Anagrams (Orange) */}
            <div className="bg-[#e66c00] text-white p-6 rounded-md flex flex-col justify-between h-[200px] shadow-xs hover:opacity-95 transition-opacity cursor-pointer">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-100 block mb-2">
                  WORD PUZZLE
                </span>
                <h3 className="text-2xl font-black tracking-tight text-white leading-tight">
                  Anagrams
                </h3>
              </div>
              <p className="text-xs font-medium text-amber-50">
                Unscramble words
              </p>
            </div>

            {/* Game 4: Flux (Deep Blue) */}
            <div className="bg-[#1c3a94] text-white p-6 rounded-md flex flex-col justify-between h-[200px] shadow-xs hover:opacity-95 transition-opacity cursor-pointer">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-200 block mb-2">
                  LOGIC
                </span>
                <h3 className="text-2xl font-black tracking-tight text-white leading-tight">
                  Flux
                </h3>
              </div>
              <p className="text-xs font-medium text-blue-100">
                Connect the patterns
              </p>
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* SPORDAN SONRAKI KATEGORI WIDGET'LARI (BEYAZ BACKGROUND SPOR + 4 KATEGORI) */}
        {/* ========================================================================= */}

        {/* 1. SPORTS CATEGORY (BEYAZ ZEMIN / WHITE BACKGROUND - SITE ILE TAM UYUMLU) */}
        <section className="pt-10 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 bg-blue-600 inline-block"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-sans text-gray-900">
                SPORTS & PREMIER LEAGUE LIVE
              </h2>
            </div>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-blue-600">
              Live Sports Center &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Live Matches & Scores (White Background Style) */}
            <div className="lg:col-span-5 bg-white p-5 rounded-xs border border-gray-300 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between border-b border-gray-200 pb-2 font-sans">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center space-x-2">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
                  <span>CANLI SKORLAR & MAÇLAR</span>
                </span>
                <span className="font-mono text-[10px] bg-blue-50 text-blue-800 px-2 py-0.5 rounded border border-blue-200 font-bold">
                  PREMIER LEAGUE
                </span>
              </div>

              <div className="space-y-2.5 font-sans">
                {premierLeagueMatches.map((match) => (
                  <div key={match.id} className="bg-gray-50 hover:bg-gray-100 p-3 rounded border border-gray-200 flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-3 flex-1">
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${
                        match.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' :
                        match.status === 'FT' ? 'bg-gray-700 text-white' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {match.status} {match.minute !== 'TODAY' && match.minute}
                      </span>
                      <div className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-gray-900">
                        <span>{match.home}</span>
                        <span className="bg-white px-2 py-0.5 rounded border border-gray-300 text-blue-700 font-mono">
                          {match.homeScore} - {match.awayScore}
                        </span>
                        <span>{match.away}</span>
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-500 font-serif italic hidden sm:inline">
                      {match.highlight}
                    </span>
                  </div>
                ))}
              </div>

              {/* Standings Table inside Sports */}
              <div className="pt-2 border-t border-gray-200 font-sans">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">CANLI PUAN DURUMU</span>
                  <span className="text-[10px] text-gray-500 font-mono">TOP 5</span>
                </div>
                <table className="w-full text-xs text-left text-gray-800">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500 text-[10px] uppercase font-mono">
                      <th className="py-1">#</th>
                      <th className="py-1">Takım</th>
                      <th className="py-1 text-center">OM</th>
                      <th className="py-1 text-center">AV</th>
                      <th className="py-1 text-right">P</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {premierLeagueStandings.map((row) => (
                      <tr key={row.rank} className={row.rank === 1 ? 'font-bold text-blue-700 bg-blue-50/50' : ''}>
                        <td className="py-1 font-mono text-gray-500">{row.rank}</td>
                        <td className="py-1 font-medium">{row.team}</td>
                        <td className="py-1 text-center font-mono">{row.mp}</td>
                        <td className="py-1 text-center font-mono">{row.gd}</td>
                        <td className="py-1 text-right font-bold font-mono">{row.pts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Main Sports Featured Stories Column */}
            <div className="lg:col-span-7 space-y-6">
              <Link href="/article/sports-main" className="block group">
                <div className="overflow-hidden rounded-xs bg-gray-100 mb-3 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80" 
                    alt="Football Stadium" 
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-blue-700 font-sans text-xs font-bold uppercase tracking-widest">
                  CHAMPIONS LEAGUE & TACTICAL ANALYSIS
                </span>
                <h3 className="text-2xl font-normal text-gray-900 group-hover:underline leading-snug mt-1">
                  How High-Pressing Systems Are Redefining Modern European Squad Depth and Market Values
                </h3>
                <p className="text-sm text-gray-700 font-serif line-clamp-2 mt-1">
                  Analytical deep-dive into how data analytics from Transfermarkt and Opta dictate summer transfer budgets across top-tier European leagues.
                </p>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-2">
                  BY MICHAEL COX &bull; 45 MINS AGO
                </p>
              </Link>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <Link href="/article/sports-2" className="block group">
                  <span className="text-[10px] font-sans font-bold text-blue-600 uppercase tracking-wider block mb-1">
                    FORMULA 1 &bull; MOTORSPORTS
                  </span>
                  <h4 className="text-base font-normal text-gray-900 group-hover:underline leading-snug">
                    Aerodynamic Upgrades Alter Title Race Dynamics Heading Into Silverstone
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">2 HOURS AGO</p>
                </Link>

                <Link href="/article/sports-3" className="block group">
                  <span className="text-[10px] font-sans font-bold text-blue-600 uppercase tracking-wider block mb-1">
                    TENNIS &bull; GRAND SLAM
                  </span>
                  <h4 className="text-base font-normal text-gray-900 group-hover:underline leading-snug">
                    Next-Gen Baseline Tactics Dominate Clay Season Strategy
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">4 HOURS AGO</p>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* 2. CULTURE CATEGORY (CELEBRITIES, MUSIC, MOVIES, STREAMING, FASHION) */}
        <section className="pt-10 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 bg-purple-600 inline-block"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-sans text-gray-900">
                CULTURE
              </h2>
            </div>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-purple-600">
              Explore Culture &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Culture Story 1 */}
            <Link href="/article/culture-1" className="block group">
              <article className="space-y-3">
                <div className="relative h-52 rounded-xs overflow-hidden bg-gray-100 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" 
                    alt="Music & Cinema" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-purple-600 font-sans text-[11px] font-bold uppercase tracking-widest block">
                  CINEMA & STREAMING
                </span>
                <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                  The Resurgence of Celluloid Film in the Age of Infinite Digital Streaming
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  Why auteur filmmakers and young audiences alike are turning back to analog physical media.
                </p>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900">
                  STEPHANIE HAYES
                </p>
              </article>
            </Link>

            {/* Culture Story 2 */}
            <Link href="/article/culture-2" className="block group">
              <article className="space-y-3">
                <div className="relative h-52 rounded-xs overflow-hidden bg-gray-100 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80" 
                    alt="Fashion & Society" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-purple-600 font-sans text-[11px] font-bold uppercase tracking-widest block">
                  FASHION & STYLE
                </span>
                <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                  How Micro-Trends on Social Media Destroyed the Concept of Seasons
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  From "Quiet Luxury" to hyper-niche aesthetics, fashion cycles now mutate faster than manufacturing.
                </p>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900">
                  ANNA HOLMES
                </p>
              </article>
            </Link>

            {/* Culture Story 3 */}
            <Link href="/article/culture-3" className="block group">
              <article className="space-y-3">
                <div className="relative h-52 rounded-xs overflow-hidden bg-gray-100 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80" 
                    alt="Music concert" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-purple-600 font-sans text-[11px] font-bold uppercase tracking-widest block">
                  MUSIC & INDUSTRY
                </span>
                <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                  The Stadium Tour Boom and the Financial Economics of Live Concerts
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  Global touring revenues hit record peaks as live experiences replace recorded music sales.
                </p>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900">
                  SPENCER KORNHABER
                </p>
              </article>
            </Link>
          </div>
        </section>

        {/* 3. TRENDS CATEGORY (VIRAL STORIES, TIKTOK TRENDS, MEMES, SOCIAL MEDIA DRAMA) */}
        <section className="pt-10 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 bg-amber-500 inline-block"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-sans text-gray-900">
                TRENDS & VIRAL CULTURE
              </h2>
            </div>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-amber-600">
              Viral Feed &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/article/trend-1" className="block group">
              <div className="bg-amber-50/60 p-5 rounded-xs border border-amber-200/80 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-black px-2 py-0.5 rounded-full uppercase">
                      #TikTokViral
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">1.4M SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    The Unexpected Revival of Early 2000s Web Aesthetics Across Social Platforms
                  </h3>
                  <p className="text-xs text-gray-600 font-serif">
                    Retro digital nostalgic design formats are taking over short-form feeds.
                  </p>
                </div>
                <p className="font-mono text-[10px] font-bold text-gray-700 uppercase">
                  TRENDING NOW &bull; 18K READS
                </p>
              </div>
            </Link>

            <Link href="/article/trend-2" className="block group">
              <div className="bg-amber-50/60 p-5 rounded-xs border border-amber-200/80 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-black px-2 py-0.5 rounded-full uppercase">
                      #MEME_CULTURE
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">850K SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    Why Absurdist Humor Is Dominating Gen-Z Workplace Discussions Online
                  </h3>
                  <p className="text-xs text-gray-600 font-serif">
                    Satirical remote work memes are becoming mainstream corporate commentary.
                  </p>
                </div>
                <p className="font-mono text-[10px] font-bold text-gray-700 uppercase">
                  VIRAL DISCUSSIONS &bull; 24K READS
                </p>
              </div>
            </Link>

            <Link href="/article/trend-3" className="block group">
              <div className="bg-amber-50/60 p-5 rounded-xs border border-amber-200/80 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-black px-2 py-0.5 rounded-full uppercase">
                      #CREATOR_ECONOMY
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">2.1M SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    Algorithm Shifts Force Content Creators Beyond Single Video Platforms
                  </h3>
                  <p className="text-xs text-gray-600 font-serif">
                    Influencers pivot toward independent newsletters and pod networks.
                  </p>
                </div>
                <p className="font-mono text-[10px] font-bold text-gray-700 uppercase">
                  CREATOR INSIGHTS &bull; 32K READS
                </p>
              </div>
            </Link>

            <Link href="/article/trend-4" className="block group">
              <div className="bg-amber-50/60 p-5 rounded-xs border border-amber-200/80 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-black px-2 py-0.5 rounded-full uppercase">
                      #SOCIAL_DRAMA
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">3.8M SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    The Ethics of Public Feuds Played Out in Live Comments Sections
                  </h3>
                  <p className="text-xs text-gray-600 font-serif">
                    When digital drama becomes national spectacle and entertainment news.
                  </p>
                </div>
                <p className="font-mono text-[10px] font-bold text-gray-700 uppercase">
                  HOT TOPIC &bull; 41K READS
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* 4. GAMING CATEGORY (OYUN HABERLERI, YENI OYUNLAR, E-SPOR, REHBERLER) */}
        <section className="pt-10 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 bg-emerald-600 inline-block"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-sans text-gray-900">
                GAMING & ESPORTS
              </h2>
            </div>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-emerald-600">
              Gaming Hub &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <Link href="/article/gaming-main" className="block group">
                <div className="overflow-hidden rounded-xs bg-gray-100 mb-3 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80" 
                    alt="Next-Gen Gaming Engine" 
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-emerald-700 font-sans text-xs font-bold uppercase tracking-widest">
                  ENGINE & HARDWARE BREAKTHROUGH
                </span>
                <h3 className="text-2xl font-normal text-gray-900 group-hover:underline leading-snug mt-1">
                  Unreal Engine 6 Preview: Photorealism Meets Procedural Open-World Generation
                </h3>
                <p className="text-sm text-gray-700 font-serif line-clamp-2 mt-1">
                  Next-generation graphics pipelines promise real-time physics and ray tracing on mainstream GPU hardware.
                </p>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-1">
                  BY JASON SCHREIER &bull; 1 HOUR AGO
                </p>
              </Link>
            </div>

            <div className="lg:col-span-5 space-y-4 divide-y divide-gray-200">
              <div className="pb-3">
                <span className="text-[10px] font-sans font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                  ESPORTS & WORLD FINALS
                </span>
                <Link href="/article/gaming-1" className="group">
                  <h4 className="text-base font-normal text-gray-900 group-hover:underline leading-snug">
                    Global Championship Finals Break All-Time Concurrent Streaming Records
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">2 HOURS AGO</p>
                </Link>
              </div>

              <div className="py-3">
                <span className="text-[10px] font-sans font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                  STEAM & INDIE REVIEWS
                </span>
                <Link href="/article/gaming-2" className="group">
                  <h4 className="text-base font-normal text-gray-900 group-hover:underline leading-snug">
                    Indie RPG Novelties Overthrow Triple-A Blockbusters in Steam Best-Seller List
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">5 HOURS AGO</p>
                </Link>
              </div>

              <div className="py-3">
                <span className="text-[10px] font-sans font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                  COMMUNITY & GUIDES
                </span>
                <Link href="/article/gaming-3" className="group">
                  <h4 className="text-base font-normal text-gray-900 group-hover:underline leading-snug">
                    Essential Performance Optimization Settings for Handheld PC Gaming
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">1 DAY AGO</p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. EXPLORE CATEGORY (EXPLAINERS, TEKNOLOJI, BILIM, REHBERLER, QUIZLER) */}
        <section className="pt-10 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 bg-teal-600 inline-block"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-sans text-gray-900">
                EXPLORE & EXPLAINERS
              </h2>
            </div>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-teal-600">
              Discover All &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/article/explore-1" className="block group">
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/80 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    EXPLAINER &bull; TECH
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:underline leading-snug">
                    How Quantum Encryption Actually Works
                  </h3>
                  <p className="text-xs text-gray-700 font-serif">
                    A simple step-by-step breakdown of post-quantum cybersecurity.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-bold text-teal-700 uppercase">
                  5 MIN READ &rarr;
                </span>
              </div>
            </Link>

            <Link href="/article/explore-2" className="block group">
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/80 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    INTERACTIVE QUIZ
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:underline leading-snug">
                    Which Geopolitical Archetype Matches Your Worldview?
                  </h3>
                  <p className="text-xs text-gray-700 font-serif">
                    Take our 8-question assessment to discover your diplomatic stance.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-bold text-teal-700 uppercase">
                  START QUIZ &rarr;
                </span>
              </div>
            </Link>

            <Link href="/article/explore-3" className="block group">
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/80 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    SCIENCE & NATURE
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:underline leading-snug">
                    The Deep Ocean Carbon Sink Mystery
                  </h3>
                  <p className="text-xs text-gray-700 font-serif">
                    How marine ecosystems absorb atmospheric emissions naturally.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-bold text-teal-700 uppercase">
                  7 MIN READ &rarr;
                </span>
              </div>
            </Link>

            <Link href="/article/explore-4" className="block group">
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/80 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    AI GUIDE
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:underline leading-snug">
                    Understanding Autonomous AI Agents
                  </h3>
                  <p className="text-xs text-gray-700 font-serif">
                    Everything you need to know about autonomous LLM software agents.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-bold text-teal-700 uppercase">
                  4 MIN READ &rarr;
                </span>
              </div>
            </Link>
          </div>
        </section>

      </main>

      {/* YOUTUBE SHORTS STYLE MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-[360px] h-[640px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col">
            {/* Close Button */}
            <button 
              type="button" 
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-30 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors"
            >
              ✕
            </button>

            {/* Video Header */}
            <div className="absolute top-4 left-4 right-12 z-20 font-sans text-white text-xs font-semibold drop-shadow-md line-clamp-1">
              {activeVideo.title}
            </div>

            {/* Embed / Video Player Placeholder */}
            <div className="w-full h-full relative bg-gray-900 flex items-center justify-center">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1&mute=0`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

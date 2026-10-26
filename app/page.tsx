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

        {/* THE ATLANTIC GAMES (BIREBIR GÖNDERİLEN EKRAN GÖRÜNTÜSÜNE SADIK BİREBİR TASARIM - source 10) */}
        <section className="pt-8 pb-8 border-t border-gray-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-extrabold font-serif tracking-wider uppercase text-gray-900">
              THE ATLANTIC GAMES
            </h2>
            <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
              VIEW ALL GAMES
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 font-serif">

            {/* Game 1: Bracket City (Orange) */}
            <div className="bg-[#f06e42] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3L2 12h3v8h14v-8h3L12 3zm1 14h-2v-4h2v4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                  Bracket City
                </h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">
                  Solve nested clues to reveal a fun fact about history.
                </p>
              </div>

              <div className="space-y-2 pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">
                  PLAY GAME
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors">
                  ARCHIVE
                </button>
              </div>
            </div>

            {/* Game 2: Crossword (Yellow) */}
            <div className="bg-[#f3ca40] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-purple-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H7v-4h4v4zm0-6H7V7h4v4zm6 6h-4v-4h4v4zm0-6h-4V7h4v4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                  Crossword
                </h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">
                  This mini puzzle gets a little more challenging every weekday.
                </p>
              </div>

              <div className="space-y-2 pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">
                  PLAY GAME
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors">
                  ARCHIVE
                </button>
              </div>
            </div>

            {/* Game 3: Rabbithole (Pink) */}
            <div className="bg-[#f1a1b8] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-pink-200">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                  Rabbithole
                </h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">
                  Go down a tunnel of trivia where each answer turns into the next question.
                </p>
              </div>

              <div className="space-y-2 pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">
                  PLAY GAME
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors">
                  ARCHIVE
                </button>
              </div>
            </div>

            {/* Game 4: Mystery Detective (Light Blue / Lavender) */}
            <div className="bg-[#b4b7f5] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-cyan-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                  Mystery Detective
                </h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">
                  Step into the role of detective and unravel an interactive murder mystery.
                </p>
              </div>

              <div className="pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">
                  START SOLVING
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* SPOR BÖLÜMÜ (SOL DÜZEN KORUNDU, SAĞDA 5 HABERLI 2 SÜTUNLU WİDGET YAPI)    */}
        {/* ========================================================================= */}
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
            
            {/* SOL TARAF (KORUNAN CANLI SKORLAR & PUAN DURUMU) */}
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

            {/* SAĞ TARAF (5 HABERDEN OLUŞAN WİDGET: SAĞ SÜTUN 1 [2 BÜYÜK HABER] + SAĞ SÜTUN 2 [3 HABER]) */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6">

              {/* SAĞ SÜTUN 1: İLK 2 HABER (BÜYÜK GÖRSELLİ DİKEY SIRADA) */}
              <div className="md:col-span-5 space-y-6 border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-6">
                
                {/* Haber 1 */}
                <Link href="/article/sports-1" className="block group border-b border-gray-200 pb-5">
                  <div className="overflow-hidden rounded-xs bg-gray-100 mb-2.5 border border-gray-200">
                    <img 
                      src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80" 
                      alt="Champions League Press" 
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-lg font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                    How High-Pressing Tactics Are Reshaping European Champions League Squad Depth
                  </h3>
                  <div className="mt-2 font-mono text-[10px] text-gray-600 uppercase font-bold">
                    MICHAEL COX &bull; 10:02 AM ET
                  </div>
                </Link>

                {/* Haber 2 */}
                <Link href="/article/sports-2" className="block group">
                  <div className="overflow-hidden rounded-xs bg-gray-100 mb-2.5 border border-gray-200">
                    <img 
                      src="https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=600&q=80" 
                      alt="Formula 1 Race" 
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-lg font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                    Aerodynamic Floor Upgrades Shift Title Fight Dynamics Heading to Silverstone
                  </h3>
                  <div className="mt-2 font-mono text-[10px] text-gray-600 uppercase font-bold">
                    ANNA HOLMES &bull; 9:00 AM ET
                  </div>
                </Link>

              </div>

              {/* SAĞ SÜTUN 2: SON 3 HABER (GÖRSELLİ SATIR DÜZENİNDE DİKEY LİSTE) */}
              <div className="md:col-span-7 space-y-5 divide-y divide-gray-200">

                {/* Haber 3 */}
                <Link href="/article/sports-3" className="block group pt-0 first:pt-0">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img 
                        src="https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=400&q=80" 
                        alt="Swimming Finals" 
                        className="w-full h-24 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Netanyahu & World Leaders Face New Sports Boycott Threats
                      </h4>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold">
                        GRAEME WOOD &bull; 10:02 AM ET
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Haber 4 */}
                <Link href="/article/sports-4" className="block group pt-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img 
                        src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=400&q=80" 
                        alt="Football Stadium" 
                        className="w-full h-24 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        A Map for Loving America’s Premier Grassroots Academies
                      </h4>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold">
                        ANNA HOLMES &bull; 9:00 AM ET
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Haber 5 */}
                <Link href="/article/sports-5" className="block group pt-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img 
                        src="https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=400&q=80" 
                        alt="Basketball Game" 
                        className="w-full h-24 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        The Collapse of Traditional League Broadcasting Contracts
                      </h4>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold">
                        ROBERT F. WORTH &bull; 9:00 AM ET
                      </p>
                    </div>
                  </div>
                </Link>

              </div>

            </div>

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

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

        {/* TOP NEWS GRID (NEWS CATEGORY MANŞETİ - EN YUKARIDA) */}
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

        {/* EURONEWS-STYLE SHORT VIDEO EXPLAINERS SECTION */}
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

        {/* ========================================================================= */}
        {/* YENİ EKLENEN BÖLÜM: SHORT VİDEOLAR İLE OYUN KARTLARI ARASI (FASHION & STYLE) */}
        {/* Solda 2 Dikey Görsel (Kadın ve Erkek Model Kombini), Ortada 4 Liste Haber, Sağda 2 Büyük Highlight */}
        {/* ========================================================================= */}
        <section className="pt-8 pb-8 border-t border-gray-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold font-sans tracking-tight uppercase text-gray-900">
              FASHION & STYLE
            </h2>
            <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
              EXPLORE STYLE &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* SOL TARAF: İKİ DİKEY GÖRSEL (KADIN MODEL VE ERKEK MODEL KOMBİNİ) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Kadın Model Kombini */}
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-[420px]">
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80" 
                    alt="Kadın Model Kombini" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  WOMEN&apos;S EDIT
                </span>
                <h3 className="text-2xl font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                  Autumn Tailoring and Oversized Outerwear Combinations for Modern Wardrobes
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  Exploring minimalist aesthetic layers and neutral earth tones for the upcoming season.
                </p>
                <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">
                  BY ZARA STYLE TEAM &bull; 2 HOURS AGO
                </p>
              </div>

              {/* Erkek Model Kombini */}
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-[420px]">
                  <img 
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80" 
                    alt="Erkek Model Kombini" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  MEN&apos;S EDIT
                </span>
                <h3 className="text-2xl font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                  The Return of Structured Streetwear and Baggy Silhouettes in Menswear
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  How oversized fits and technical jackets are redefining casual contemporary style.
                </p>
                <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">
                  BY PULL&BEAR STUDIO &bull; 4 HOURS AGO
                </p>
              </div>

            </div>

            {/* ORTA TARAF: 4 LİSTE HABER (Görseller büyütüldü ve dikey boşluk mükemmel dengelendi) */}
            <div className="lg:col-span-3 border-l border-r border-gray-200 px-0 lg:px-4 flex flex-col justify-between h-full">
              <div className="space-y-6 divide-y divide-gray-200 my-auto">

                <Link href="/article/style-1" className="block group pt-0 first:pt-0">
                  <div className="grid grid-cols-12 gap-3.5 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=80" alt="Style" className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Jabra&apos;s Elite Earbuds Forge a Niceties Price Cut
                      </h4>
                      <p className="font-mono text-[10px] text-gray-500 uppercase font-bold pt-0.5">TECH &bull; 1H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/style-2" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-3.5 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80" alt="Tech" className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        AMD Ryzen 9 Review: Zen 4 Has Pricing Problem
                      </h4>
                      <p className="font-mono text-[10px] text-gray-500 uppercase font-bold pt-0.5">HARDWARE &bull; 3H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/style-3" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-3.5 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=300&q=80" alt="Audio" className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Bose QuietComfort Earbuds II Reviewed
                      </h4>
                      <p className="font-mono text-[10px] text-gray-500 uppercase font-bold pt-0.5">AUDIO &bull; 5H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/style-4" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-3.5 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=300&q=80" alt="VR" className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Review of Oculus Studios: 9 VR Studios Owned by Meta
                      </h4>
                      <p className="font-mono text-[10px] text-gray-500 uppercase font-bold pt-0.5">GAMING &bull; 6H AGO</p>
                    </div>
                  </div>
                </Link>

              </div>
            </div>

            {/* SAĞ TARAF: HIGHLIGHTS (2 BÜYÜK DİKEY KART) */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex justify-between items-baseline border-b border-black pb-2">
                <h3 className="text-xl font-bold font-sans uppercase tracking-tight text-gray-900">
                  HIGHLIGHTS
                </h3>
              </div>

              <div className="space-y-6">
                <Link href="/article/high-1" className="block group">
                  <div className="overflow-hidden rounded-xs bg-gray-100 mb-2.5 border border-gray-200">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" alt="Team" className="w-full h-36 object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest">LIFESTYLE</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    How to Watch Euro 2024 Qualifier From Anywhere FREE
                  </h4>
                </Link>

                <Link href="/article/high-2" className="block group">
                  <div className="overflow-hidden rounded-xs bg-gray-100 mb-2.5 border border-gray-200">
                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Wall street" className="w-full h-36 object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest">WORLD</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Wall Street Opens 2024 With Mix of Optimism, Pessimism and Mystery
                  </h4>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* THE ATLANTIC GAMES (SHORT VİDEOLARIN ARDINDAN GELEN BÖLÜMÜN HEMEN SONRASI) */}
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
        {/* SPOR BÖLÜMÜ (SOLDA 7 COL / ~700PX: ÜSTTE CANLI SKORLAR + ALTTA PUAN DURUMU; SAĞDA 5 COL: 2 BÜYÜK + 3 KÜÇÜK GÖRSEL) */}
        {/* ========================================================================= */}
        <section className="pt-10 pb-8 border-t-2 border-black font-sans">
          {/* TOP HEADER: ■ SPORTS ... ALL MATCHES → */}
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center space-x-2.5">
              <span className="w-3.5 h-3.5 bg-red-600 inline-block flex-shrink-0"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase text-gray-900 font-serif">
                SPORTS
              </h2>
            </div>
            <a href="#" className="text-xs font-mono font-bold uppercase tracking-widest text-gray-900 hover:underline flex items-center space-x-1">
              <span>ALL MATCHES</span>
              <span>&rarr;</span>
            </a>
          </div>

          {/* MAIN GRID: 12 COLUMNS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* SOL TARAF (lg:col-span-7 / ~700px): CANLI SKORLAR (ÜSTTE) + PUAN DURUMU (ALTTA) AYNI GENİŞLİKTE */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* LIVE SCORES BOX (Puan durumu ile aynı genişlikte - 700px) */}
              <div className="bg-white border border-gray-300 rounded-none p-4 shadow-2xs">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span>
                    <span className="text-xs font-black uppercase tracking-wider text-gray-900 font-mono">LIVE SCORES</span>
                  </div>
                  <a href="#" className="text-xs font-mono font-bold text-gray-600 hover:text-black">All Matches &rarr;</a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200 gap-4">
                  
                  {/* Premier League Match */}
                  <div className="space-y-2 text-center px-2 pb-2 md:pb-0">
                    <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">PREMIER LEAGUE</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span className="w-5 h-5 bg-red-600 text-white rounded-full text-[10px] flex items-center justify-center font-bold">A</span>
                        <span>Arsenal</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900">
                        2 - 1
                      </span>
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span>Liverpool</span>
                        <span className="w-5 h-5 bg-red-700 text-white rounded-full text-[10px] flex items-center justify-center font-bold">L</span>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] text-red-600 font-bold">78&apos;</p>
                  </div>

                  {/* Serie A Match */}
                  <div className="space-y-2 text-center px-2 pb-2 md:pb-0 pt-2 md:pt-0">
                    <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">SERIE A</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span className="w-5 h-5 bg-blue-800 text-white rounded-full text-[10px] flex items-center justify-center font-bold">I</span>
                        <span>Inter</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900">
                        1 - 0
                      </span>
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span>Milan</span>
                        <span className="w-5 h-5 bg-red-800 text-white rounded-full text-[10px] flex items-center justify-center font-bold">M</span>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] text-red-600 font-bold">56&apos;</p>
                  </div>

                  {/* La Liga Match */}
                  <div className="space-y-2 text-center px-2 pb-2 md:pb-0 pt-2 md:pt-0">
                    <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">LA LIGA</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span className="w-5 h-5 bg-blue-600 text-white rounded-full text-[10px] flex items-center justify-center font-bold">B</span>
                        <span>Barcelona</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900 text-center leading-tight">
                        3 - 2
                      </span>
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span className="text-right">Real Madrid</span>
                        <span className="w-5 h-5 bg-amber-500 text-white rounded-full text-[10px] flex items-center justify-center font-bold flex-shrink-0">R</span>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] text-red-600 font-bold">67&apos;</p>
                  </div>

                  {/* Bundesliga Match */}
                  <div className="space-y-2 text-center px-2 pt-2 md:pt-0">
                    <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">BUNDESLIGA</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span className="w-5 h-5 bg-red-600 text-white rounded-full text-[10px] flex items-center justify-center font-bold">B</span>
                        <span>Bayern</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900">
                        4 - 1
                      </span>
                      <div className="flex items-center space-x-1.5 font-bold text-xs text-gray-900">
                        <span>Dortmund</span>
                        <span className="w-5 h-5 bg-yellow-500 text-black rounded-full text-[10px] flex items-center justify-center font-bold">D</span>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] text-red-600 font-bold">72&apos;</p>
                  </div>

                </div>
              </div>

              {/* PREMIER LEAGUE STANDINGS TABLE (~700PX) */}
              <div className="bg-white p-6 rounded-none border border-gray-300 shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-600 text-lg">🌐</span>
                    <h3 className="text-xl font-bold font-serif text-gray-900">Premier League</h3>
                    <span className="text-xs text-gray-400 font-serif italic">Standings</span>
                  </div>
                  <a href="#" className="text-xs font-mono font-bold text-gray-800 hover:text-black uppercase tracking-wider">FULL TABLE &rarr;</a>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-gray-800 font-sans">
                    <thead>
                      <tr className="border-b border-gray-300 text-gray-400 text-[10px] uppercase font-mono">
                        <th className="py-2 px-1">#</th>
                        <th className="py-2 px-2">TEAM</th>
                        <th className="py-2 px-2 text-center">P</th>
                        <th className="py-2 px-2 text-center">W</th>
                        <th className="py-2 px-2 text-center">D</th>
                        <th className="py-2 px-2 text-center">L</th>
                        <th className="py-2 px-2 text-center">GD</th>
                        <th className="py-2 px-2 text-right">PTS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs font-semibold">
                      {/* Row 1 */}
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">1</td>
                        <td className="py-3 px-2 flex items-center space-x-2">
                          <span className="w-4 h-4 rounded-full bg-sky-500 text-[9px] text-white flex items-center justify-center font-bold flex-shrink-0">M</span>
                          <span className="font-bold text-gray-900">Manchester City</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">7</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">1</td>
                        <td className="py-3 px-2 text-center font-mono">+15</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">23</td>
                      </tr>
                      {/* Row 2 */}
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">2</td>
                        <td className="py-3 px-2 flex items-center space-x-2">
                          <span className="w-4 h-4 rounded-full bg-red-600 text-[9px] text-white flex items-center justify-center font-bold flex-shrink-0">A</span>
                          <span>Arsenal</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">7</td>
                        <td className="py-3 px-2 text-center font-mono">1</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">+12</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">22</td>
                      </tr>
                      {/* Row 3 */}
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">3</td>
                        <td className="py-3 px-2 flex items-center space-x-2">
                          <span className="w-4 h-4 rounded-full bg-red-700 text-[9px] text-white flex items-center justify-center font-bold flex-shrink-0">L</span>
                          <span>Liverpool</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">6</td>
                        <td className="py-3 px-2 text-center font-mono">3</td>
                        <td className="py-3 px-2 text-center font-mono">1</td>
                        <td className="py-3 px-2 text-center font-mono">+10</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">21</td>
                      </tr>
                      {/* Row 4 */}
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">4</td>
                        <td className="py-3 px-2 flex items-center space-x-2">
                          <span className="w-4 h-4 rounded-full bg-amber-600 text-[9px] text-white flex items-center justify-center font-bold flex-shrink-0">V</span>
                          <span>Aston Villa</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">6</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">+8</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">20</td>
                      </tr>
                      {/* Row 5 */}
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">5</td>
                        <td className="py-3 px-2 flex items-center space-x-2">
                          <span className="w-4 h-4 rounded-full bg-blue-900 text-[9px] text-white flex items-center justify-center font-bold flex-shrink-0">T</span>
                          <span>Tottenham</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">5</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">3</td>
                        <td className="py-3 px-2 text-center font-mono">+5</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">17</td>
                      </tr>
                      {/* Row 6 */}
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">6</td>
                        <td className="py-3 px-2 flex items-center space-x-2">
                          <span className="w-4 h-4 rounded-full bg-red-800 text-[9px] text-white flex items-center justify-center font-bold flex-shrink-0">U</span>
                          <span>Manchester United</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">5</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">3</td>
                        <td className="py-3 px-2 text-center font-mono">+4</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">17</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* SAĞ TARAF (lg:col-span-5 - 2 ALT SÜTUN: SOLDA 2 BÜYÜK GÖRSEL, SAĞDA 3 KÜÇÜK GÖRSEL) */}
            <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* SOL SUB-COLUMN: 2 BÜYÜK GÖRSELLİ MANŞET HABER */}
              <div className="space-y-6">
                {/* Haber 1: Haaland */}
                <Link href="/article/sports-1" className="block group border-b border-gray-200 pb-5">
                  <div className="overflow-hidden rounded-none bg-gray-100 mb-2.5 border border-gray-200 h-40">
                    <img 
                      src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=700&q=80" 
                      alt="Haaland" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">PREMIER LEAGUE</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Haaland Scores Again as City Keep Pressure on Arsenal
                  </h4>
                  <p className="font-mono text-[9px] text-gray-400 uppercase font-bold mt-1">CLOCKWISE; 3H AGO</p>
                </Link>

                {/* Haber 2: Mbappé */}
                <Link href="/article/sports-2" className="block group">
                  <div className="overflow-hidden rounded-none bg-gray-100 mb-2.5 border border-gray-200 h-40">
                    <img 
                      src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=700&q=80" 
                      alt="Mbappe" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">LA LIGA</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Mbappé Fires Real Madrid to Crucial Win
                  </h4>
                  <p className="font-mono text-[9px] text-gray-400 uppercase font-bold mt-1">CLOCKWISE; 4H AGO</p>
                </Link>
              </div>

              {/* SAĞ SUB-COLUMN: 3 KÜÇÜK THUMBNAIL HABER */}
              <div className="space-y-4">
                {/* Haber 3: Champions League Draw */}
                <Link href="/article/sports-3" className="block group border-b border-gray-200 pb-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-4 overflow-hidden rounded-none bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=300&q=80" alt="Sport 3" className="w-full h-16 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-0.5">
                      <h5 className="text-xs font-bold font-serif text-gray-900 group-hover:underline leading-tight">
                        Champions League Draw Yields Heavyweight Group Stage Clashes
                      </h5>
                      <p className="font-mono text-[9px] text-gray-400 uppercase font-bold">CHAMPIONS LEAGUE &bull; 5H AGO</p>
                    </div>
                  </div>
                </Link>

                {/* Haber 4: Grassroots Academies */}
                <Link href="/article/sports-4" className="block group border-b border-gray-200 pb-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-4 overflow-hidden rounded-none bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=300&q=80" alt="Sport 4" className="w-full h-16 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-0.5">
                      <h5 className="text-xs font-bold font-serif text-gray-900 group-hover:underline leading-tight">
                        Grassroots Academies Transforming European Talent Pipeline
                      </h5>
                      <p className="font-mono text-[9px] text-gray-400 uppercase font-bold">DEVELOPMENT &bull; 7H AGO</p>
                    </div>
                  </div>
                </Link>

                {/* Haber 5: High-Tech Analytics */}
                <Link href="/article/sports-5" className="block group pt-1">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-4 overflow-hidden rounded-none bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1628891890377-5712215bf23d?auto=format&fit=crop&w=300&q=80" alt="Sport 5" className="w-full h-16 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-0.5">
                      <h5 className="text-xs font-bold font-serif text-gray-900 group-hover:underline leading-tight">
                        High-Tech Player Analytics Revolutionize Grand Slam Training
                      </h5>
                      <p className="font-mono text-[9px] text-gray-400 uppercase font-bold">TENNIS &bull; 8H AGO</p>
                    </div>
                  </div>
                </Link>
              </div>

            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* SPORDAN SONRAKİ UZUN 3-SÜTUNLU DÜZEN                                      */}
        {/* ========================================================================= */}
        <section className="pt-10 pb-8 border-t-2 border-black font-serif">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* SÜTUN 1: MAGAZINE & PODCASTS */}
            <div className="lg:col-span-3 space-y-8 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-6">
              
              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                    MAGAZINE
                  </h2>
                  <a href="#" className="text-[11px] font-serif italic text-gray-700 hover:underline">
                    Past Issues
                  </a>
                </div>

                <div className="grid grid-cols-12 gap-3 items-center pt-2">
                  <p className="col-span-8 text-sm leading-snug font-serif text-gray-900">
                    Enjoy unlimited access to all of <span className="italic font-normal">The Atlantic’s</span> journalism, in the print edition and online.
                  </p>
                  <div className="col-span-4 border border-gray-200 shadow-xs rounded-xs overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80" alt="Magazine Cover" className="w-full h-auto object-cover" />
                  </div>
                </div>

                <button type="button" className="w-full bg-black text-white text-xs font-mono font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">
                  Subscribe
                </button>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                    PODCASTS
                  </h2>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">
                    See All
                  </a>
                </div>

                <div className="space-y-2">
                  <div className="border border-gray-200 overflow-hidden bg-red-600">
                    <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80" alt="Radio Atlantic" className="w-full h-44 object-cover" />
                  </div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">
                    RADIO ATLANTIC &bull; <span className="text-red-600">EPISODE 225</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 hover:underline cursor-pointer leading-snug">
                    Maria Bamford on OCD, Pugs, and Getting Paid
                  </h3>
                  <p className="text-xs text-gray-700 leading-relaxed font-serif">
                    An interview with the comedian about <span className="italic">Paralyzed by Hope</span>, a new Netflix documentary about her.
                  </p>
                  <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">HANNA ROSIN</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="border border-gray-200 overflow-hidden bg-gray-100">
                    <img src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80" alt="Podcast" className="w-full h-36 object-cover" />
                  </div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">
                    THE PERMANENT QUESTIONS &bull; <span className="text-red-600">EPISODE 7</span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-snug">
                    Do Miracles Really Happen?
                  </h3>
                  <p className="text-xs text-gray-700 leading-relaxed font-serif">
                    People throughout history have claimed to witness impossible occurrences. Historians investigate.
                  </p>
                </div>

              </div>

            </div>

            {/* SÜTUN 2: LATEST */}
            <div className="lg:col-span-6 space-y-6 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:px-4">
              
              <div className="flex justify-between items-baseline border-b border-black pb-2">
                <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                  LATEST
                </h2>
                <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">
                  See All
                </a>
              </div>

              <div className="space-y-6 divide-y divide-gray-200">

                <Link href="/article/latest-1" className="block group pt-0 first:pt-0">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Netanyahu Goes Into Full Panic Mode
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">GRAEME WOOD &bull; 10:02 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/latest-2" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        A Map for Loving America
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">ANNA HOLMES &bull; 9:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/latest-3" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        The Collapse of Cuba
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">ROBERT F. WORTH &bull; 9:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/latest-4" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        A Halloween Myth That Can Finally Die
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">OLGA KHAZAN &bull; 8:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/latest-5" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        A Public Option for ... Groceries?
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">ROGÉ KARMA &bull; 7:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/latest-6" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Some Parents Are Rejecting Trump’s Free Money
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">TOLUSE OLORUNNIPA &bull; 7:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/latest-7" className="block group pt-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Losing the ‘Big-Ass Truck’ Vote
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">NICK MIROFF &bull; 6:00 AM ET</p>
                    </div>
                  </div>
                </Link>

              </div>

            </div>

            {/* SÜTUN 3: POPULAR + AI WATCHDOG + NEWSLETTERS */}
            <div className="lg:col-span-3 space-y-8 lg:pl-2">
              
              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                    POPULAR
                  </h2>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">
                    See All
                  </a>
                </div>

                <div className="space-y-4 divide-y divide-gray-200 font-serif">
                  
                  <div className="flex space-x-3 pt-0 first:pt-0">
                    <span className="text-red-600 font-serif italic font-normal text-xl">1</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">The Collapse of Cuba</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">ROBERT F. WORTH</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">2</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">Losing the ‘Big-Ass Truck’ Vote</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">NICK MIROFF</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">3</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">A Public Option for ... Groceries?</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">ROGÉ KARMA</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">4</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">Some Parents Are Rejecting Trump’s Free Money</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">TOLUSE OLORUNNIPA</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">5</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">A Halloween Myth That Can Finally Die</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">OLGA KHAZAN</p>
                    </div>
                  </div>

                </div>
              </div>

              <div className="bg-gradient-to-b from-sky-900 via-blue-900 to-sky-950 text-white p-6 rounded-none text-center space-y-4 border border-blue-700 shadow-md">
                <p className="text-[11px] font-serif italic text-sky-200">The Atlantic</p>
                <h3 className="text-xl font-bold font-mono tracking-widest text-white uppercase">AI WATCHDOG</h3>
                <div className="bg-black/60 border border-sky-400/40 py-2 px-3 rounded font-mono text-xl font-bold tracking-widest text-sky-300">
                  108,623,915
                </div>
                <p className="text-[10px] font-mono tracking-widest text-sky-200 uppercase">WORKS TAKEN</p>
                <p className="text-xs font-serif text-sky-100 leading-relaxed px-1">
                  Track the creative works that tech companies are using to train their large language models.
                </p>
                <button type="button" className="bg-white text-black text-xs font-mono font-bold px-5 py-2 uppercase tracking-wider hover:bg-sky-100 transition-colors">
                  Search Now
                </button>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <h2 className="text-xl font-bold font-serif uppercase tracking-tight text-gray-900">NEWSLETTERS</h2>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">See All</a>
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer">The Atlantic Daily</h4>
                  <p className="text-xs text-gray-700 leading-snug">Our daily guide to the biggest stories and ideas of the day.</p>
                </div>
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

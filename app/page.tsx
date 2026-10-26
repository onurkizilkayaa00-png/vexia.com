# Build the updated page.tsx with all 6 categories added below The Atlantic Games section.

updated_page_tsx = ''''use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';

// Video veritabanı (Duotone / Gradyan renk renk verilmiş + Unsplash fotoğrafları)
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

        {/* TOP NEWS GRID (5 ARTICLES TOTAL) */}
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

        {/* EURONEWS-STYLE SHORT VIDEO EXPLAINERS SECTION (WITH DUOTONE COLORS) */}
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

        {/* BOTTOM EIGHT-CARD GRID (CLEAN/NATURAL COLORS, NO DUOTONE) */}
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

        {/* THE ATLANTIC GAMES */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase">
              THE ATLANTIC GAMES
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline">
              View All Games
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-[#f2703f] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">🏛️</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">Bracket City</h3>
                <p className="text-sm leading-relaxed">
                  Solve nested clues to reveal a fun fact about history.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Play Game
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-black/5 transition-colors">
                  Archive
                </button>
              </div>
            </div>

            <div className="bg-[#fcd138] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">♟️</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">Crossword</h3>
                <p className="text-sm leading-relaxed">
                  This mini puzzle gets more challenging every weekday.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Play Game
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-black/5 transition-colors">
                  Archive
                </button>
              </div>
            </div>

            <div className="bg-[#f0a6be] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">🐰</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">Rabbithole</h3>
                <p className="text-sm leading-relaxed">
                  Go down a tunnel of trivia where each answer turns into the next question.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Play Game
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-black/5 transition-colors">
                  Archive
                </button>
              </div>
            </div>

            <div className="bg-[#b3b4f5] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">🔍</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">
                  Mystery Detective
                </h3>
                <p className="text-sm leading-relaxed">
                  Step into the role of detective and unravel an interactive murder mystery.
                </p>
              </div>
              <div className="mt-6">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Start Solving
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* 1. NEWS CATEGORY WIDGET - CLASSIC WIRE GRID */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase font-sans flex items-center space-x-2">
              <span className="w-3 h-3 bg-red-600 inline-block"></span>
              <span>NEWS</span>
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-red-600">
              View All News &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Featured News Story */}
            <div className="lg:col-span-7 space-y-4">
              <Link href="/article/news-main" className="block group cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1000&q=80" 
                    alt="Global Economy Summit" 
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-widest">
                    GLOBAL ECONOMY & POLITICS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-normal leading-tight text-gray-900 group-hover:underline">
                    Central Banks Signal Shift as Global Trade Alliances Fracture
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed font-serif">
                    An unprecedented realignment in international commerce is forcing monetary authorities to re-examine decade-old inflation frameworks amidst rising energy volatility.
                  </p>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-1">
                    BY VEXIA NEWS DESK &bull; 12 MINS AGO
                  </p>
                </div>
              </Link>
            </div>

            {/* Breaking News Feed Column */}
            <div className="lg:col-span-5 space-y-4 divide-y divide-gray-200">
              <div className="pb-4">
                <span className="text-[10px] font-sans font-bold text-gray-500 uppercase tracking-wider block mb-1">
                  BREAKING WIRE &bull; SCIENCE & TECH
                </span>
                <Link href="/article/news-1" className="group">
                  <h4 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    Deep-Sea Exploration Uncovers New Geothermal Vent Systems in the Pacific
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">24 MINS AGO</p>
                </Link>
              </div>

              <div className="py-4">
                <span className="text-[10px] font-sans font-bold text-gray-500 uppercase tracking-wider block mb-1">
                  WORLD &bull; EUROPE
                </span>
                <Link href="/article/news-2" className="group">
                  <h4 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    European Parliament Reaches Landmark Consensus on AI Infrastructure Funding
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">1 HOUR AGO</p>
                </Link>
              </div>

              <div className="py-4">
                <span className="text-[10px] font-sans font-bold text-gray-500 uppercase tracking-wider block mb-1">
                  POLITICS &bull; ASIA
                </span>
                <Link href="/article/news-3" className="group">
                  <h4 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    Diplomatic Summits in Tokyo Target Supply Chain Resilience across APAC
                  </h4>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-1 uppercase">2 HOURS AGO</p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CULTURE CATEGORY WIDGET - MAGAZINE SPOTLIGHT */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase font-sans flex items-center space-x-2">
              <span className="w-3 h-3 bg-purple-600 inline-block"></span>
              <span>CULTURE</span>
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-purple-600">
              Explore Culture &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Culture Spotlight Card 1 */}
            <Link href="/article/culture-1" className="block group">
              <div className="relative h-96 rounded-xs overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80" 
                  alt="Music & Cinema" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                  <span className="bg-purple-600 text-white text-[10px] font-sans font-black px-2 py-0.5 rounded-xs uppercase tracking-widest">
                    CINEMA & STREAMING
                  </span>
                  <h3 className="text-2xl font-normal leading-snug group-hover:underline">
                    The Resurgence of Celluloid in the Age of Infinite Digital Streaming
                  </h3>
                  <p className="text-xs text-gray-300 font-sans line-clamp-2">
                    Why auteur filmmakers and young audiences alike are turning back to analog physical media for cinematic intimacy.
                  </p>
                </div>
              </div>
            </Link>

            {/* Culture Spotlight Card 2 */}
            <Link href="/article/culture-2" className="block group">
              <div className="relative h-96 rounded-xs overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80" 
                  alt="Fashion & Society" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                  <span className="bg-purple-600 text-white text-[10px] font-sans font-black px-2 py-0.5 rounded-xs uppercase tracking-widest">
                    FASHION & INTERNET CULTURE
                  </span>
                  <h3 className="text-2xl font-normal leading-snug group-hover:underline">
                    How Micro-Trends on Social Media Destroyed the Concept of Seasons
                  </h3>
                  <p className="text-xs text-gray-300 font-sans line-clamp-2">
                    From "Quiet Luxury" to hyper-niche aesthetics, fashion cycles now mutate faster than manufacturing can deliver.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* 3. TRENDS CATEGORY WIDGET - THE PULSE / LIVE FEED */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase font-sans flex items-center space-x-2">
              <span className="w-3 h-3 bg-amber-500 inline-block"></span>
              <span>TRENDS</span>
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-amber-600">
              Viral Feed &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Link href="/article/trend-1" className="block group">
              <div className="bg-amber-50/50 p-5 rounded-xs border border-amber-200/60 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-bold px-2 py-0.5 rounded-full uppercase">
                      #TikTokViral
                    </span>
                    <span className="text-[11px] font-mono text-gray-500">1.4M SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    The Unexpected Revival of Early 2000s Web Design Aesthetics Across Social Platforms
                  </h3>
                </div>
                <p className="font-mono text-[11px] font-bold text-gray-600 uppercase">
                  TRENDING NOW &bull; 18K READS
                </p>
              </div>
            </Link>

            <Link href="/article/trend-2" className="block group">
              <div className="bg-amber-50/50 p-5 rounded-xs border border-amber-200/60 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-bold px-2 py-0.5 rounded-full uppercase">
                      #MEME_CULTURE
                    </span>
                    <span className="text-[11px] font-mono text-gray-500">850K SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    Why Absurdist Humor Is Dominating Gen-Z Workplace Discussions Online
                  </h3>
                </div>
                <p className="font-mono text-[11px] font-bold text-gray-600 uppercase">
                  VIRAL DISCUSSIONS &bull; 24K READS
                </p>
              </div>
            </Link>

            <Link href="/article/trend-3" className="block group">
              <div className="bg-amber-50/50 p-5 rounded-xs border border-amber-200/60 hover:border-amber-400 transition-colors h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-amber-500 text-black text-[10px] font-sans font-bold px-2 py-0.5 rounded-full uppercase">
                      #SOCIAL_DRAMA
                    </span>
                    <span className="text-[11px] font-mono text-gray-500">2.1M SHARES</span>
                  </div>
                  <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                    Algorithm Shifts Force Content Creators to Diversify Beyond Single Video Platforms
                  </h3>
                </div>
                <p className="font-mono text-[11px] font-bold text-gray-600 uppercase">
                  CREATOR ECONOMY &bull; 32K READS
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* 4. GAMING CATEGORY WIDGET - DARK MODE IMMERSIVE CARD */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="bg-[#121318] text-white p-6 sm:p-8 rounded-xs shadow-xl">
            <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
              <h2 className="text-2xl font-bold tracking-tight uppercase font-sans flex items-center space-x-2">
                <span className="w-3 h-3 bg-emerald-400 inline-block"></span>
                <span className="text-white">GAMING</span>
              </h2>
              <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-emerald-400">
                Gaming Hub &rarr;
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <Link href="/article/gaming-main" className="block group cursor-pointer">
                  <div className="overflow-hidden rounded-xs mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80" 
                      alt="Next-Gen Gaming Engine" 
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-emerald-400 font-sans text-xs font-bold uppercase tracking-widest">
                    HARDWARE & ENGINE BREAKTHROUGH
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-normal text-white group-hover:text-emerald-300 leading-snug mt-1">
                    Unreal Engine 6 Preview: Photorealism Meets Procedural Open-World Generation
                  </h3>
                </Link>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-gray-900/90 p-4 rounded border border-gray-800 space-y-1">
                  <span className="text-[10px] font-sans font-bold text-emerald-400 uppercase">ESPORTS & COMMUNITY</span>
                  <Link href="/article/gaming-1" className="block group">
                    <h4 className="text-base font-semibold text-gray-200 group-hover:text-white leading-snug">
                      Global Championship Finals Break All-Time Concurrent Streaming Records
                    </h4>
                  </Link>
                </div>

                <div className="bg-gray-900/90 p-4 rounded border border-gray-800 space-y-1">
                  <span className="text-[10px] font-sans font-bold text-emerald-400 uppercase">GAME REVIEWS</span>
                  <Link href="/article/gaming-2" className="block group">
                    <h4 className="text-base font-semibold text-gray-200 group-hover:text-white leading-snug">
                      Indie RPG Novelties Overthrow Triple-A Blockbusters in Steam Best-Seller List
                    </h4>
                  </Link>
                </div>

                <div className="bg-gray-900/90 p-4 rounded border border-gray-800 space-y-1">
                  <span className="text-[10px] font-sans font-bold text-emerald-400 uppercase">INDUSTRY ANALYSIS</span>
                  <Link href="/article/gaming-3" className="block group">
                    <h4 className="text-base font-semibold text-gray-200 group-hover:text-white leading-snug">
                      Cloud Gaming Subscriptions Reach Critical Mass Across Mobile Platforms
                    </h4>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SPORTS CATEGORY WIDGET - DATA & SCOREBOARD HUB */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase font-sans flex items-center space-x-2">
              <span className="w-3 h-3 bg-blue-600 inline-block"></span>
              <span>SPORTS & TRANSFERMARKT DATA</span>
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-blue-600">
              Live Sports Portal &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Live Scoreboard / Transfer Tracker Column */}
            <div className="lg:col-span-5 bg-gray-50 p-5 rounded-xs border border-gray-200 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-300 pb-2">
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-blue-700">
                  CANLI TRANSFER SÖYLENTİLERİ (RUMORS)
                </span>
                <span className="font-mono text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">
                  TRANSFERMARKT
                </span>
              </div>

              <div className="space-y-3 font-sans">
                <div className="bg-white p-3 rounded shadow-2xs border border-gray-200 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-gray-900">Florian Wirtz &rarr; Real Madrid</p>
                    <p className="text-[11px] text-gray-500">Piyasa Değeri: €130.00m</p>
                  </div>
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-1 rounded">
                    %85 Olasılık
                  </span>
                </div>

                <div className="bg-white p-3 rounded shadow-2xs border border-gray-200 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-gray-900">Victor Osimhen &rarr; Galatasaray</p>
                    <p className="text-[11px] text-gray-500">Piyasa Değeri: €75.00m</p>
                  </div>
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-1 rounded">
                    %92 Olasılık
                  </span>
                </div>

                <div className="bg-white p-3 rounded shadow-2xs border border-gray-200 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-gray-900">Alexander Isak &rarr; Arsenal</p>
                    <p className="text-[11px] text-gray-500">Piyasa Değeri: €75.00m</p>
                  </div>
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-1 rounded">
                    %60 Olasılık
                  </span>
                </div>
              </div>
            </div>

            {/* Main Sports Article Grid */}
            <div className="lg:col-span-7 space-y-4">
              <Link href="/article/sports-main" className="block group">
                <div className="overflow-hidden rounded-xs bg-gray-100 mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80" 
                    alt="Football Stadium" 
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-blue-600 font-sans text-xs font-bold uppercase tracking-widest">
                  CHAMPIONS LEAGUE TACTICAL ANALYSIS
                </span>
                <h3 className="text-2xl font-normal text-gray-900 group-hover:underline leading-snug mt-1">
                  How High-Pressing Systems Are Redefining Modern European Squad Depth and Market Values
                </h3>
                <p className="text-sm text-gray-700 font-serif line-clamp-2 mt-1">
                  Analytical deep-dive into how data analytics from Transfermarkt and Opta dictate summer transfer budgets across top-tier European leagues.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* 6. EXPLORE CATEGORY WIDGET - INTERACTIVE & EXPLAINERS */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase font-sans flex items-center space-x-2">
              <span className="w-3 h-3 bg-teal-600 inline-block"></span>
              <span>EXPLORE & EXPLAINERS</span>
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline font-sans text-teal-600">
              Discover All &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/article/explore-1" className="block group">
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/60 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    EXPLAINER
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
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/60 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    INTERACTIVE QUIZ
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:underline leading-snug">
                    Which Geopolitical Archetype Matches Your Worldview?
                  </h3>
                  <p className="text-xs text-gray-700 font-serif">
                    Take our 8-question interactive assessment to discover your diplomatic stance.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-bold text-teal-700 uppercase">
                  START QUIZ &rarr;
                </span>
              </div>
            </Link>

            <Link href="/article/explore-3" className="block group">
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/60 space-y-3 h-full flex flex-col justify-between">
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
              <div className="bg-teal-50/60 p-5 rounded-xs border border-teal-200/60 space-y-3 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-teal-800 uppercase tracking-widest block">
                    TECH GUIDE
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:underline leading-snug">
                    Understanding Autonomous AI Agents
                  </h3>
                  <p className="text-xs text-gray-700 font-serif">
                    Everything you need to know about autonomous software LLMs.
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
'''

with open('updated_page.tsx', 'w', encoding='utf-8') as f:
    f.write(updated_page_tsx)

print("UPDATED_PAGE_CREATED_SUCCESSFULLY")

'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

// Video veritabanı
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

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sportsScoresRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);

  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);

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
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-600 selection:text-white">
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* 2. HEADER */}
      <header
        className={`w-full bg-white transition-all duration-300 z-40 border-b border-gray-200 ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative pt-4 pb-4 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            
            {/* SOL KISIM */}
            <div className="flex items-center space-x-5 bg-white pr-4 py-1 z-10 font-sans">
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
              </div>

              <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black focus:outline-none cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className="text-gray-800 hover:text-black focus:outline-none cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Popular</span>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Latest</span>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">GAMES</span>
            </div>

            {/* ORTA KISIM: LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 mt-25">
              <div
                className={`transition-all duration-300 flex items-center justify-center bg-white px-6 py-1 pointer-events-auto ${
                  scrollStage === 0
                    ? "h-20 md:h-36 opacity-100"
                    : scrollStage === 1
                    ? "h-10 opacity-50 -translate-y-1"
                    : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img src="/logo.png" alt="The Vexia Logo" className="h-full w-auto object-contain" />
              </div>

              <div
                className={`transition-all duration-300 bg-white px-4 pointer-events-auto ${
                  scrollStage === 2 ? "h-6 opacity-100 block -mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img src="/logo-text.png" alt="The Vexia Text" className="h-full w-auto object-contain" />
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className="flex items-center space-x-5 bg-white pl-4 py-1 z-10 font-sans">
              <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-20 pb-16 space-y-12">

        {/* TOP NEWS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-3 space-y-6 border-r border-gray-200 pr-0 lg:pr-6">
            <Link className="block group" href="/article/3">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Harnik / Getty</p>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3 font-serif">
                  Siding With Putin Is a Huge Mistake
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    GEOPOLITICS
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/4">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3 font-serif">
                  Mamdani Is the Centrist We Have Been Waiting For
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    POLITICS ESSAY
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="lg:col-span-6 space-y-6 lg:px-4">
            <Link className="block group" href="/article/main">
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
                  <h1 className="text-[38px] font-normal text-gray-900 leading-[1.12] group-hover:underline decoration-1 underline-offset-4 font-serif">
                    America Is Now an Ally of Russia
                  </h1>

                  <p className="text-[24px] leading-[32px] text-black mx-auto max-w-[665px] font-normal not-italic text-center font-serif">
                    Donald Trump has abandoned the Western order.
                  </p>

                  <div className="pt-2">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-gray-900">
                      WORLD AFFAIRS COVER STORY
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
            <Link className="block group" href="/article/5">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Stephanie Hayes" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">The Vexia Staff</p>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3 font-serif">
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    CULTURE ESSAY
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/6">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Philippe Lagasse" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3 font-serif">
                  Decoupling From the US Is Awkward
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    GLOBAL ECONOMY
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* SHORT VIDEO EXPLAINERS */}
        <section className="pt-8 border-t border-gray-300 space-y-6">
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className="text-3xl font-extrabold font-sans text-gray-900 tracking-tight">
              Watch our video explainers
            </h2>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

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

                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="bg-yellow-400 text-black text-[10px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                      {video.badge}
                    </span>
                  </div>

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
                    </div>
                  </div>
                </div>
              ))}
            </div>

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

        {/* LIFESTYLE SECTION */}
        <section className="pt-8 pb-8 border-t border-gray-300">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className="text-xl font-bold font-sans tracking-tight uppercase text-gray-900">
                LIFESTYLE
              </h2>
            </div>
            <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
              EXPLORE LIFESTYLE &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-[420px]">
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80" 
                    alt="Kadın Model Kombini" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  WOMEN&apos;S OUTFIT OF THE WEEK
                </span>
                <h3 className="text-2xl font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                  Autumn Tailoring and Oversized Outerwear Combinations
                </h3>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-[420px]">
                  <img 
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80" 
                    alt="Streetwear Kombin" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  MEN&apos;S OUTFIT OF THE WEEK
                </span>
                <h3 className="text-2xl font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                  The Rise of Modern Streetwear Silhouettes in Urban Culture
                </h3>
              </div>
            </div>

            <div className="lg:col-span-3 border-l border-r border-gray-200 px-0 lg:px-4 space-y-4">
              <div className="space-y-4 divide-y divide-gray-200">
                <Link className="block group pt-0 first:pt-0" href="/article/style-1">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=300&q=80" alt="Gastronomy" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Nordic Culinary Trends Shaping Fine Dining
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">GASTRONOMY</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-2">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80" alt="Travel" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Hidden Coastal Retreats of Southern Europe
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">TRAVEL</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-3">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80" alt="Tech Gadgets" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Minimalist Tech Innovations in 2026
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">TECH</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80" alt="Art & Living" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Living Spaces & Interior Art Trends
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">CULTURE</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-5">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80" alt="Wellness" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Mindful Living and Wellness Rituals
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">WELLNESS</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="space-y-4 divide-y divide-gray-200">
                <Link className="block group pt-0 first:pt-0" href="/article/high-1">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80" alt="Workspace" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Modern Workspace Culture Evolving Globally
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">LIFESTYLE</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-2">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80" alt="Architecture" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Urban Architecture Redefining Skylines
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">ARCHITECTURE</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-3">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=300&q=80" alt="Eco Living" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Sustainable Homes and Green Architecture
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">DESIGN</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=300&q=80" alt="Automotive Culture" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Electric Luxury Vehicles Redefining Roads
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">AUTOMOTIVE</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-5">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80" alt="Photography" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                        Analog Photography Revival in Modern Era
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">ARTS</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* GAMES SECTION */}
        <section className="pt-8 pb-8 border-t border-gray-300">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className="text-xl font-extrabold font-serif tracking-wider uppercase text-gray-900">
                THE VEXIA GAMES
              </h2>
            </div>
            <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
              VIEW ALL GAMES
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 font-serif">
            <div className="bg-[#f06e42] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3L2 12h3v8h14v-8h3L12 3zm1 14h-2v-4h2v4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">Bracket City</h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">Solve nested clues to reveal a fun fact about history.</p>
              </div>
              <div className="space-y-2 pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors cursor-pointer">PLAY GAME</button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors cursor-pointer">ARCHIVE</button>
              </div>
            </div>

            <div className="bg-[#f3ca40] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-purple-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H7v-4h4v4zm0-6H7V7h4v4zm6 6h-4v-4h4v4zm0-6h-4V7h4v4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">Crossword</h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">This mini puzzle gets a little more challenging every weekday.</p>
              </div>
              <div className="space-y-2 pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors cursor-pointer">PLAY GAME</button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors cursor-pointer">ARCHIVE</button>
              </div>
            </div>

            <div className="bg-[#f1a1b8] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-pink-200">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">Rabbithole</h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">Go down a tunnel of trivia where each answer turns into the next question.</p>
              </div>
              <div className="space-y-2 pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors cursor-pointer">PLAY GAME</button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors cursor-pointer">ARCHIVE</button>
              </div>
            </div>

            <div className="bg-[#b4b7f5] border border-black p-6 rounded-none flex flex-col justify-between text-center min-h-[380px] shadow-xs">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-cyan-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-tight">Mystery Detective</h3>
                <p className="text-sm text-gray-900 leading-relaxed font-serif px-2">Step into the role of detective and unravel an interactive murder mystery.</p>
              </div>
              <div className="pt-6 font-mono">
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors cursor-pointer">START SOLVING</button>
              </div>
            </div>

          </div>
        </section>

        {/* SPORTS SECTION */}
        <section className="pt-10 pb-8 border-t-2 border-black font-serif">
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className="text-2xl font-bold tracking-tight uppercase text-gray-900 font-serif">
                SPORTS
              </h2>
            </div>
            <a href="#" className="text-xs font-mono font-bold uppercase tracking-widest text-gray-900 hover:underline flex items-center space-x-1">
              <span>ALL SPORTS</span>
              <span>&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* SOL: CANLI SKORLAR + 14 TAKIMLI PREMIER LEAGUE TABLOSU */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              
              <div className="bg-white border border-gray-300 rounded-none p-3 shadow-2xs">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full inline-block animate-pulse"></span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-900 font-mono">LIVE SCORES</span>
                  </div>
                  <a href="#" className="text-[10px] font-mono font-bold text-gray-600 hover:text-black">All Matches &rarr;</a>
                </div>

                <div 
                  ref={sportsScoresRef} 
                  className="flex overflow-x-auto space-x-3 scrollbar-none snap-x snap-mandatory pb-1" 
                  style={{ scrollbarWidth: 'none' }}
                >
                  <div className="flex-none w-44 snap-start border border-gray-200 p-2 text-center rounded-xs bg-gray-50/50">
                    <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-1">PREMIER LEAGUE</p>
                    <div className="flex items-center justify-between px-1">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" alt="Arsenal" className="w-5 h-5 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900">Arsenal</span>
                      </div>
                      <span className="bg-white px-2 py-0.5 border border-gray-300 font-mono text-xs font-bold text-gray-900">2 - 1</span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" alt="Liverpool" className="w-5 h-5 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900">Liverpool</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-none w-44 snap-start border border-gray-200 p-2 text-center rounded-xs bg-gray-50/50">
                    <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-1">SÜPER LİG</p>
                    <div className="flex items-center justify-between px-1">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/4/49/Galatasaray_SK_football_logo.png" alt="Galatasaray" className="w-5 h-5 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900">GS</span>
                      </div>
                      <span className="bg-white px-2 py-0.5 border border-gray-300 font-mono text-xs font-bold text-gray-900">7 - 0</span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/tr/archive/8/86/20210127193236%21Fenerbah%C3%A7e_SK.png" alt="Fenerbahçe" className="w-5 h-5 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900">FB</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-none w-44 snap-start border border-gray-200 p-2 text-center rounded-xs bg-gray-50/50">
                    <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-1">LA LIGA</p>
                    <div className="flex items-center justify-between px-1">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" alt="Barcelona" className="w-5 h-5 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900">Barça</span>
                      </div>
                      <span className="bg-white px-2 py-0.5 border border-gray-300 font-mono text-xs font-bold text-gray-900">3 - 2</span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" alt="Real Madrid" className="w-5 h-5 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900">Real</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 14 TAKIMLI PREMIER LEAGUE STANDINGS */}
              <div className="bg-white p-4 rounded-none border border-gray-300 shadow-2xs space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-2">
                    <div className="flex items-center space-x-2">
                      <img src="https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg" alt="Premier League" className="w-5 h-5 object-contain" />
                      <h3 className="text-base font-bold font-serif text-gray-900">Premier League</h3>
                    </div>
                    <a href="#" className="text-[10px] font-mono font-bold text-gray-800 hover:text-black uppercase">FULL TABLE &rarr;</a>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-gray-800 font-sans">
                      <thead>
                        <tr className="border-b border-gray-300 text-gray-400 text-[9px] uppercase font-mono">
                          <th className="py-1 px-1">#</th>
                          <th className="py-1 px-1">TEAM</th>
                          <th className="py-1 px-1 text-center">P</th>
                          <th className="py-1 px-1 text-center">GD</th>
                          <th className="py-1 px-1 text-right">PTS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-[11px]">
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono font-bold text-gray-900">1</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" alt="Man City" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span className="font-bold text-gray-900">Man City</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+15</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">23</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">2</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" alt="Arsenal" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Arsenal</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+12</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">22</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">3</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" alt="Liverpool" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Liverpool</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+10</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">21</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">4</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/9/9f/Aston_Villa_logo.svg" alt="Aston Villa" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Aston Villa</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+8</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">20</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">5</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg" alt="Tottenham" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Tottenham</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+5</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">17</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">6</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg" alt="Man Utd" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Man United</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+4</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">17</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">7</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg" alt="Chelsea" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Chelsea</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+3</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">16</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">8</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" alt="Newcastle" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Newcastle</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">+1</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">15</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">9</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_FC.svg" alt="Brighton" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Brighton</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">0</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">14</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">10</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/e/eb/Fulham_FC_%28shield%29.svg" alt="Fulham" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Fulham</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">-1</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">14</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">11</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/e/e5/AFC_Bournemouth_%282013%29.svg" alt="Bournemouth" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Bournemouth</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">-2</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">13</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">12</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/0/0c/Crystal_Palace_FC_logo_0.svg" alt="Crystal Palace" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Crystal Palace</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">-3</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">12</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">13</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/2/2a/Brentford_FC_crest.svg" alt="Brentford" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>Brentford</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">-4</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">10</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-1 font-mono text-gray-900">14</td>
                          <td className="py-2 px-1 flex items-center space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg" alt="West Ham" className="w-4 h-4 object-contain flex-shrink-0" />
                            <span>West Ham</span>
                          </td>
                          <td className="py-2 px-1 text-center font-mono">10</td>
                          <td className="py-2 px-1 text-center font-mono">-6</td>
                          <td className="py-2 px-1 text-right font-mono text-xs font-black">9</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            </div>

            {/* SAĞ: 4 FUTBOLCU FOTOĞRAFLI HABER KUTUSU */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
              
              <Link className="block group bg-white rounded-none space-y-2" href="/article/sports-haaland">
                <div className="overflow-hidden rounded-xs bg-gray-100 aspect-[16/10]">
                  <img 
                    src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80" 
                    alt="Erling Haaland" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">MANCHESTER CITY</span>
                  <h4 className="text-[20px] font-normal font-serif text-gray-900 group-hover:underline leading-[1.18]">
                    Haaland Continues Historical Goal-Scoring Run in Premier League
                  </h4>
                </div>
              </Link>

              <Link className="block group bg-white rounded-none space-y-2" href="/article/sports-messi">
                <div className="overflow-hidden rounded-xs bg-gray-100 aspect-[16/10]">
                  <img 
                    src="https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=600&q=80" 
                    alt="Lionel Messi" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">ARGENTINA</span>
                  <h4 className="text-[20px] font-normal font-serif text-gray-900 group-hover:underline leading-[1.18]">
                    Lionel Messi Leads Argentina with Inspiring Performance on International Duty
                  </h4>
                </div>
              </Link>

              <Link className="block group bg-white rounded-none space-y-2" href="/article/sports-yamal">
                <div className="overflow-hidden rounded-xs bg-gray-100 aspect-[16/10]">
                  <img 
                    src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80" 
                    alt="Lamine Yamal" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">FC BARCELONA</span>
                  <h4 className="text-[20px] font-normal font-serif text-gray-900 group-hover:underline leading-[1.18]">
                    Lamine Yamal Shines as Barcelona Secure Masterclass Victory
                  </h4>
                </div>
              </Link>

              <Link className="block group bg-white rounded-none space-y-2" href="/article/sports-osimhen">
                <div className="overflow-hidden rounded-xs bg-gray-100 aspect-[16/10]">
                  <img 
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80" 
                    alt="Osimhen" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">GALATASARAY</span>
                  <h4 className="text-[20px] font-normal font-serif text-gray-900 group-hover:underline leading-[1.18]">
                    Osimhen Double Fires Galatasaray Past Fenerbahçe in Derby
                  </h4>
                </div>
              </Link>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-neutral-100 text-neutral-900 font-serif border-t-4 border-red-600 mt-16 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="flex flex-col md:flex-row items-center justify-between pt-2 text-xs font-mono text-neutral-700 space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-5 w-auto opacity-90" />
              <span>&copy; {new Date().getFullYear()} The VEXIA Publishing Group. All Rights Reserved.</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
```eof

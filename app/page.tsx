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
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);

  // Scroll stage hook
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
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* 1. ÜST SİYAH ŞERİT */}
      <div className="w-full h-[3px] bg-black fixed top-0 left-0 z-50" />

      {/* 2. DÜZELTİLMİŞ SCROLL HEADER */}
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
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Newsletters</span>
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
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitlendiğinde içeriğin kaymaması için boşluk */}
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

            <Link className="block group" href="/article/4">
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
            <Link className="block group" href="/article/5">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Stephanie Hayes" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">The Vexia Staff</p>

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

            <Link className="block group" href="/article/6">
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
                      <span>{video.duration}</span>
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
            
            {/* 1. SÜTUN: KOMBİN KARTLARI (6 SÜTUN) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Kadın Kombini */}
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
                  Autumn Tailoring and Oversized Outerwear Combinations for Modern Wardrobes
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  Exploring minimalist aesthetic layers and neutral earth tones for the upcoming season.
                </p>
                <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">
                  BY ZARA STYLE TEAM &bull; 2 HOURS AGO
                </p>
              </div>

              {/* Erkek Kombini (Spor / Boydan Görsel) */}
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-[420px]">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80" 
                    alt="Erkek Spor Streetwear Kombini" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  MEN&apos;S OUTFIT OF THE WEEK
                </span>
                <h3 className="text-2xl font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                  The Rise of Modern Streetwear Silhouettes in Urban Culture
                </h3>
                <p className="text-xs text-gray-600 font-serif line-clamp-2">
                  How relaxed layering, statement sneakers, and expressive urban fashion redefine daily aesthetics.
                </p>
                <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">
                  BY URBAN EDIT &bull; 3 HOURS AGO
                </p>
              </div>
            </div>

            {/* 2. SÜTUN: 5'Lİ KÜÇÜK HABER LİSTESİ (3 SÜTUN) */}
            <div className="lg:col-span-3 border-l border-r border-gray-200 px-0 lg:px-4 space-y-4">
              <div className="space-y-4 divide-y divide-gray-200">
                <Link className="block group pt-0 first:pt-0" href="/article/style-1">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=300&q=80" alt="Gastronomy" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Nordic Culinary Trends Shaping Fine Dining
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">GASTRONOMY &bull; 1H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-2">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80" alt="Travel" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Hidden Coastal Retreats of Southern Europe
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">TRAVEL &bull; 3H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-3">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80" alt="Tech Gadgets" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Minimalist Tech Innovations in 2026
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">TECH &bull; 5H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80" alt="Art & Living" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Living Spaces & Interior Art Trends
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">CULTURE &bull; 6H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/style-5">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80" alt="Wellness" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Mindful Living and Wellness Rituals
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">WELLNESS &bull; 8H AGO</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* 3. SÜTUN: 5'Lİ KÜÇÜK HABER LİSTESİ (3 SÜTUN) */}
            <div className="lg:col-span-3 space-y-4">
              <div className="space-y-4 divide-y divide-gray-200">
                <Link className="block group pt-0 first:pt-0" href="/article/high-1">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80" alt="Workspace" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Modern Workspace Culture Evolving Globally
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">LIFESTYLE &bull; 2H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-2">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80" alt="Architecture" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Urban Architecture Redefining Skylines
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">ARCHITECTURE &bull; 4H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-3">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=300&q=80" alt="Eco Living" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Sustainable Homes and Green Architecture
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">DESIGN &bull; 5H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-4">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=300&q=80" alt="Automotive Culture" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Electric Luxury Vehicles Redefining Roads
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">AUTOMOTIVE &bull; 7H AGO</p>
                    </div>
                  </div>
                </Link>

                <Link className="block group pt-4" href="/article/high-5">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 overflow-hidden rounded-xs bg-gray-100 border border-gray-200">
                      <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80" alt="Photography" className="w-full h-20 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-7 space-y-1">
                      <h4 className="text-sm font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Analog Photography Revival in Modern Era
                      </h4>
                      <p className="font-mono text-[9px] text-red-600 uppercase font-bold pt-0.5">ARTS &bull; 9H AGO</p>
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
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">PLAY GAME</button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors">ARCHIVE</button>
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
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">PLAY GAME</button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors">ARCHIVE</button>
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
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">PLAY GAME</button>
                <button type="button" className="w-full bg-transparent border border-black text-black text-xs font-bold py-2 tracking-widest uppercase hover:bg-black/10 transition-colors">ARCHIVE</button>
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
                <button type="button" className="w-full bg-black text-white text-xs font-bold py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors">START SOLVING</button>
              </div>
            </div>

          </div>
        </section>

        {/* SPORTS SECTION */}
        <section className="pt-10 pb-8 border-t-2 border-black font-sans">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* SOL TARAF: CANLI SKORLAR + PUAN DURUMU */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* LIVE SCORES BOX */}
              <div className="bg-white border border-gray-300 rounded-none p-4 shadow-2xs">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span>
                    <span className="text-xs font-black uppercase tracking-wider text-gray-900 font-mono">LIVE SCORES</span>
                  </div>
                  <a href="#" className="text-xs font-mono font-bold text-gray-600 hover:text-black">All Matches &rarr;</a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200 gap-4">
                  
                  {/* Arsenal vs Liverpool */}
                  <div className="space-y-2 text-center px-1 pb-2 md:pb-0">
                    <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">PREMIER LEAGUE</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" alt="Arsenal" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Arsenal</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900 self-center my-auto">
                        2 - 1
                      </span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" alt="Liverpool" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Liverpool</span>
                      </div>
                    </div>
                    <p className="font-mono text-[10px] text-red-600 font-bold">78&apos;</p>
                  </div>

                  {/* Galatasaray vs Fenerbahçe */}
                  <div className="space-y-2 text-center px-1 pb-2 md:pb-0 pt-2 md:pt-0">
                    <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">SÜPER LİG</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/4/49/Galatasaray_SK_football_logo.png?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" alt="Galatasaray" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Galatasaray</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900 my-auto">
                        7 - 0
                      </span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/tr/archive/8/86/20210127193236%21Fenerbah%C3%A7e_SK.png" alt="Fenerbahçe" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Fenerbahçe</span>
                      </div>
                    </div>
                    <p className="font-mono text-[10px] text-red-600 font-bold">78&apos;</p>
                  </div>

                  {/* Barcelona vs Real Madrid */}
                  <div className="space-y-2 text-center px-1 pb-2 md:pb-0 pt-2 md:pt-0">
                    <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">LA LIGA</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" alt="Barcelona" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Barcelona</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900 my-auto">
                        3 - 2
                      </span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" alt="Real Madrid" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">R. Madrid</span>
                      </div>
                    </div>
                    <p className="font-mono text-[10px] text-red-600 font-bold">67&apos;</p>
                  </div>

                  {/* Bayern vs Dortmund */}
                  <div className="space-y-2 text-center px-1 pt-2 md:pt-0">
                    <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">BUNDESLIGA</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg" alt="Bayern" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Bayern</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-xs border border-gray-200 font-mono text-xs font-bold text-gray-900 my-auto">
                        4 - 1
                      </span>
                      <div className="flex flex-col items-center space-y-1">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg" alt="Dortmund" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-[8px] text-gray-900 leading-none">Dortmund</span>
                      </div>
                    </div>
                    <p className="font-mono text-[10px] text-red-600 font-bold">72&apos;</p>
                  </div>

                </div>
              </div>

              {/* PREMIER LEAGUE STANDINGS TABLE */}
              <div className="bg-white p-6 rounded-none border border-gray-300 shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <img src="https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg" alt="Premier League" className="w-6 h-6 object-contain" />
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
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">1</td>
                        <td className="py-3 px-2 flex items-center space-x-2.5">
                          <img src="https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" alt="Man City" className="w-5 h-5 object-contain flex-shrink-0" />
                          <span className="font-bold text-gray-900">Manchester City</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">7</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">1</td>
                        <td className="py-3 px-2 text-center font-mono">+15</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">23</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">2</td>
                        <td className="py-3 px-2 flex items-center space-x-2.5">
                          <img src="https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" alt="Arsenal" className="w-5 h-5 object-contain flex-shrink-0" />
                          <span>Arsenal</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">7</td>
                        <td className="py-3 px-2 text-center font-mono">1</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">+12</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">22</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">3</td>
                        <td className="py-3 px-2 flex items-center space-x-2.5">
                          <img src="https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" alt="Liverpool" className="w-5 h-5 object-contain flex-shrink-0" />
                          <span>Liverpool</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">6</td>
                        <td className="py-3 px-2 text-center font-mono">3</td>
                        <td className="py-3 px-2 text-center font-mono">1</td>
                        <td className="py-3 px-2 text-center font-mono">+10</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">21</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">4</td>
                        <td className="py-3 px-2 flex items-center space-x-2.5">
                          <img src="https://upload.wikimedia.org/wikipedia/en/9/9f/Aston_Villa_logo.svg" alt="Aston Villa" className="w-5 h-5 object-contain flex-shrink-0" />
                          <span>Aston Villa</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">6</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">+8</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">20</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">5</td>
                        <td className="py-3 px-2 flex items-center space-x-2.5">
                          <img src="https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg" alt="Tottenham" className="w-5 h-5 object-contain flex-shrink-0" />
                          <span>Tottenham</span>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">10</td>
                        <td className="py-3 px-2 text-center font-mono">5</td>
                        <td className="py-3 px-2 text-center font-mono">2</td>
                        <td className="py-3 px-2 text-center font-mono">3</td>
                        <td className="py-3 px-2 text-center font-mono">+5</td>
                        <td className="py-3 px-2 text-right font-mono text-sm font-black">17</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-1 font-mono text-gray-900">6</td>
                        <td className="py-3 px-2 flex items-center space-x-2.5">
                          <img src="https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg" alt="Manchester United" className="w-5 h-5 object-contain flex-shrink-0" />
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

            {/* SAĞ TARAF: KARTLAR */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              
              {/* Kart 1: Erling Haaland */}
              <Link className="block group flex flex-col justify-between border border-gray-200 p-3 bg-white rounded-none hover:shadow-sm transition-shadow" href="/article/sports-haaland">
                <div>
                  <div className="overflow-hidden rounded-none bg-gray-100 mb-3 border border-gray-100 h-44">
                    <img 
                      src="/haaland.png" 
                      alt="Erling Haaland" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">MANCHESTER CITY</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Haaland Continues Historical Goal-Scoring Run in Premier League
                  </h4>
                </div>
                <p className="font-mono text-[9px] text-gray-400 uppercase font-bold mt-3">2 HOURS AGO</p>
              </Link>

              {/* Kart 2: Lamine Yamal */}
              <Link className="block group flex flex-col justify-between border border-gray-200 p-3 bg-white rounded-none hover:shadow-sm transition-shadow" href="/article/sports-yamal">
                <div>
                  <div className="overflow-hidden rounded-none bg-gray-100 mb-3 border border-gray-100 h-44">
                    <img 
                      src="/yamal.png" 
                      alt="Lamine Yamal" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">FC BARCELONA</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Lamine Yamal Shines as Barcelona Secure Masterclass Victory
                  </h4>
                </div>
                <p className="font-mono text-[9px] text-gray-400 uppercase font-bold mt-3">3 HOURS AGO</p>
              </Link>

              {/* Kart 3: Lionel Messi */}
              <Link className="block group flex flex-col justify-between border border-gray-200 p-3 bg-white rounded-none hover:shadow-sm transition-shadow" href="/article/sports-messi">
                <div>
                  <div className="overflow-hidden rounded-none bg-gray-100 mb-3 border border-gray-100 h-44">
                    <img 
                      src="/messi.png" 
                      alt="Lionel Messi" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">ARGENTINA NATIONAL TEAM</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Lionel Messi Leads Argentina with Inspiring Performance on International Duty
                  </h4>
                </div>
                <p className="font-mono text-[9px] text-gray-400 uppercase font-bold mt-3">5 HOURS AGO</p>
              </Link>

              {/* Kart 4: Michael Olise */}
              <Link className="block group flex flex-col justify-between border border-gray-200 p-3 bg-white rounded-none hover:shadow-sm transition-shadow" href="/article/sports-olise">
                <div>
                  <div className="overflow-hidden rounded-none bg-gray-100 mb-3 border border-gray-100 h-44">
                    <img 
                      src="/osimhen.png" 
                      alt="Michael Olise" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">GALATASARAY</span>
                  <h4 className="text-base font-bold font-serif text-gray-900 group-hover:underline leading-snug mt-1">
                    Osimhen Double Fires Galatasaray Past Fenerbahçe in Heated Intercontinental Derby&apos;s Tactical Setup
                  </h4>
                </div>
                <p className="font-mono text-[9px] text-gray-400 uppercase font-bold mt-3">7 HOURS AGO</p>
              </Link>

            </div>

          </div>
        </section>

        {/* WATCHLIST & THE FEED SECTION */}
        <section className="pt-10 pb-8 border-t border-gray-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* WATCHLIST (5 SÜTUN) */}
            <div className="lg:col-span-5 space-y-4 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-6">
              <div className="flex justify-between items-center pb-2 border-b border-black">
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                  <h2 className="text-xl font-bold font-sans tracking-tight uppercase text-gray-900">
                    WATCHLIST
                  </h2>
                </div>
                <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
                  VIEW ALL &rarr;
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="space-y-2 group cursor-pointer">
                  <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-44">
                    <img 
                      src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" 
                      alt="Dune: Part Two" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight">Dune: Part Two</h3>
                    <p className="text-[11px] font-serif text-gray-600 leading-tight mt-0.5">Denis Villeneuve’s Sci-Fi Masterpiece Triumph</p>
                    <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">SCI-FI &bull; 2H 46M</p>
                  </div>
                </div>

                <div className="space-y-2 group cursor-pointer">
                  <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-44">
                    <img 
                      src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80" 
                      alt="The Bear" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight">The Bear</h3>
                    <p className="text-[11px] font-serif text-gray-600 leading-tight mt-0.5">High-Stakes Kitchen Intensity Returns</p>
                    <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">DRAMA &bull; S3</p>
                  </div>
                </div>

                <div className="space-y-2 group cursor-pointer">
                  <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-44">
                    <img 
                      src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" 
                      alt="Fallout" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight">Fallout</h3>
                    <p className="text-[11px] font-serif text-gray-600 leading-tight mt-0.5">A Wasteland Adaptation That Delivers</p>
                    <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">ACTION &bull; S1</p>
                  </div>
                </div>

                {/* The Last of Us Orijinal Afiş Görseli Düzeltildi */}
                <div className="space-y-2 group cursor-pointer">
                  <div className="overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-44">
                    <img 
                      src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" 
                      alt="The Last of Us" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight">The Last of Us</h3>
                    <p className="text-[11px] font-serif text-gray-600 leading-tight mt-0.5">Emotional Post-Apocalyptic Storytelling</p>
                    <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">DRAMA &bull; S2</p>
                  </div>
                </div>
              </div>
            </div>

            {/* THE FEED (7 SÜTUN: 1 BÜYÜK + 6 KÜÇÜK HABER) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-black">
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                  <h2 className="text-xl font-bold font-sans tracking-tight uppercase text-gray-900">
                    THE FEED
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                
                {/* Sol: Büyük Görsel (5 Sütun) */}
                <div className="md:col-span-5 space-y-2 group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xs bg-gray-100 border border-gray-200 h-44">
                    <img 
                      src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" 
                      alt="Viral Challenge" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-2 left-2 bg-red-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 uppercase tracking-wider">
                      VIRAL
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 group-hover:underline leading-snug">
                    The &apos;You Can&apos;t Park There&apos; Challenge Takes Over TikTok
                  </h3>
                  <p className="text-xs text-gray-600 font-serif line-clamp-2">
                    Why is everyone filming themselves in the most impossible spots around the world?
                  </p>
                  <p className="text-[9px] font-mono font-bold text-gray-400 uppercase">3H AGO</p>
                </div>

                {/* Orta: 3 Küçük Haber (3.5 Sütun) */}
                <div className="md:col-span-3 space-y-3.5 divide-y divide-gray-200">
                  <div className="flex space-x-2.5 items-center group cursor-pointer pt-0 first:pt-0">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Cottagecore" className="w-14 h-14 object-cover rounded-xs border border-gray-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight line-clamp-2">The Rise of Cottagecore 2.0</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">3H AGO</p>
                    </div>
                  </div>

                  <div className="flex space-x-2.5 items-center group cursor-pointer pt-3.5">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" alt="Duolingo" className="w-14 h-14 object-cover rounded-xs border border-gray-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight line-clamp-2">Why Are We Obsessed With Duolingo?</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">4H AGO</p>
                    </div>
                  </div>

                  <div className="flex space-x-2.5 items-center group cursor-pointer pt-3.5">
                    <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80" alt="Memes" className="w-14 h-14 object-cover rounded-xs border border-gray-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight line-clamp-2">The Best Memes of the Week</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">6H AGO</p>
                    </div>
                  </div>
                </div>

                {/* Sağ: 3 Küçük Haber (3.5 Sütun) */}
                <div className="md:col-span-4 space-y-3.5 divide-y divide-gray-200">
                  <div className="flex space-x-2.5 items-center group cursor-pointer pt-0 first:pt-0">
                    <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80" alt="Digital Nomad" className="w-14 h-14 object-cover rounded-xs border border-gray-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight line-clamp-2">Digital Nomad Capitals for Next Year</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">2H AGO</p>
                    </div>
                  </div>

                  <div className="flex space-x-2.5 items-center group cursor-pointer pt-3.5">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=200&q=80" alt="Coffee Culture" className="w-14 h-14 object-cover rounded-xs border border-gray-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight line-clamp-2">Specialty Coffee Trends Taking Over Paris</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">5H AGO</p>
                    </div>
                  </div>

                  <div className="flex space-x-2.5 items-center group cursor-pointer pt-3.5">
                    <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=200&q=80" alt="Vintage Tech" className="w-14 h-14 object-cover rounded-xs border border-gray-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:underline leading-tight line-clamp-2">The Resurgence of Vintage Digital Cameras</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">7H AGO</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* LATEST & MAGAZINE SECTION */}
        <section className="pt-10 pb-8 border-t-2 border-black font-serif">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* COLUMN 1 */}
            <div className="lg:col-span-3 space-y-8 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-6">
              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                    <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                      MAGAZINE
                    </h2>
                  </div>
                  <a href="#" className="text-[11px] font-serif italic text-gray-700 hover:underline">
                    Past Issues
                  </a>
                </div>

                <div className="grid grid-cols-12 gap-3 items-center pt-2">
                  <p className="col-span-8 text-sm leading-snug font-serif text-gray-900">
                    Enjoy unlimited access to all of <span className="italic font-normal">The VEXIA’s</span> journalism, in the print edition and online.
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
                  <div className="flex items-center space-x-2">
                    <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                    <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                      PODCASTS
                    </h2>
                  </div>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">
                    See All
                  </a>
                </div>

                <div className="space-y-2">
                  <div className="border border-gray-200 overflow-hidden bg-red-600">
                    <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80" alt="Radio VEXIA" className="w-full h-44 object-cover" />
                  </div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">
                    RADIO VEXIA &bull; <span className="text-red-600">EPISODE 225</span>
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

            {/* COLUMN 2 */}
            <div className="lg:col-span-6 space-y-6 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:px-4">
              <div className="flex justify-between items-baseline border-b border-black pb-2">
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                  <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                    LATEST
                  </h2>
                </div>
                <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">
                  See All
                </a>
              </div>

              <div className="space-y-6 divide-y divide-gray-200">
                <Link className="block group pt-0 first:pt-0" href="/article/latest-1">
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

                <Link className="block group pt-5" href="/article/latest-2">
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

                <Link className="block group pt-5" href="/article/latest-3">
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

                <Link className="block group pt-5" href="/article/latest-4">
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

                <Link className="block group pt-5" href="/article/latest-5">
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

                <Link className="block group pt-5" href="/article/latest-6">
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

                <Link className="block group pt-5" href="/article/latest-7">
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

            {/* COLUMN 3 */}
            <div className="lg:col-span-3 space-y-8 lg:pl-2">
              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                    <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                      POPULAR
                    </h2>
                  </div>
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
                <p className="text-[11px] font-serif italic text-sky-200">The VEXIA</p>
                <h3 className="text-xl font-bold font-mono tracking-widest text-white uppercase">AI WATCHDOG</h3>
                <div className="bg-black/60 border border-sky-400/40 py-2 px-3 rounded font-mono text-xl font-bold tracking-widest text-sky-300">
                  108,623,915
                </div>
                <p className="text-[10px] font-mono tracking-widest text-sky-200 uppercase">WORKS TAKEN</p>
                <p className="text-xs font-serif text-sky-100 leading-relaxed px-1">
                  Track the creative works that tech companies are using to train their large language models.
                </p>
                <button type="button" className="bg-white text-black text-xs font-mono font-bold px-5 py-2 uppercase tracking-wider hover:bg-sky-100 transition-colors cursor-pointer">
                  Search Now
                </button>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                    <h2 className="text-xl font-bold font-serif uppercase tracking-tight text-gray-900">NEWSLETTERS</h2>
                  </div>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">See All</a>
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer">The VEXIA Daily</h4>
                  <p className="text-xs text-gray-700 leading-snug">Our daily guide to the biggest stories and ideas of the day.</p>
                </div>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* YOUTUBE SHORTS MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-[360px] h-[640px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col">
            <button 
              type="button" 
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-30 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
            >
              ✕
            </button>
            <div className="absolute top-4 left-4 right-12 z-20 font-sans text-white text-xs font-semibold drop-shadow-md line-clamp-1">
              {activeVideo.title}
            </div>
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

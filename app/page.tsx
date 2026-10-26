'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';

// Video veritabanı (Euroneews / Shorts style)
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

// Premier League Match Data (Sitenin Temasına Uyumlu Canlı Skor Widget'ı)
const premierLeagueMatches = [
  { id: 1, home: "Arsenal", homeScore: 2, away: "Chelsea", awayScore: 1, status: "FT", minute: "90'", highlight: "Sakho 78'" },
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
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* HEADER */}
      <header className="w-full bg-white pt-6 pb-8 border-b border-gray-300">
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-3 items-center min-h-[110px]">
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white font-sans">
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

                <span className="text-[13px] font-medium text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Popular</span>
                <span className="text-[13px] font-medium text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Latest</span>
                <span className="text-[13px] font-medium text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Podcasts</span>
              </div>
            </div>

            <div className="flex justify-center">
              <a href="/" className="block">
                <img src="/logo.png" alt="The Vexia Logo" className="h-24 md:h-32 w-auto object-contain" />
              </a>
            </div>

            <div className="flex items-center justify-end">
              <div className="flex items-center space-x-4 bg-white font-sans">
                <a href="#" className="text-xs font-medium text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-xs uppercase tracking-wider">Subscribe</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 space-y-12">

        {/* 1. TOP MANŞET BÖLÜMÜ (3 SÜTUN) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-gray-300 pb-10">

          {/* SOL SÜTUN */}
          <div className="lg:col-span-3 space-y-6 border-r border-gray-200 pr-0 lg:pr-6">
            <Link href="/article/3" className="block group">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Harnik / Getty</p>
                <h2 className="text-[22px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">
                  Siding With Putin Is a Huge Mistake
                </h2>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gray-900 pt-1">
                  DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
                </p>
              </article>
            </Link>

            <Link href="/article/4" className="block group">
              <article className="space-y-2 cursor-pointer">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className="text-[22px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                  Mamdani Is the Centrist We Have Been Waiting For
                </h2>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gray-900 pt-1">
                  JONATHAN CHAIT
                </p>
              </article>
            </Link>
          </div>

          {/* ORTA ANA MANŞET */}
          <div className="lg:col-span-6 space-y-4 lg:px-2">
            <Link href="/article/main" className="block group">
              <article className="space-y-3 cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80" 
                    alt="Donald Trump and Vladimir Putin summit" 
                    className="w-full h-[380px] object-cover group-hover:opacity-95 transition-opacity" 
                  />
                </div>
                <p className="text-[10px] text-gray-500 font-sans tracking-wide">
                  Mikhail Metzel / Sputnik / Kremlin via Reuters
                </p>
                <div className="text-center space-y-3 pt-2">
                  <h1 className="text-[36px] sm:text-[42px] font-normal text-gray-900 leading-[1.1] group-hover:underline decoration-1 underline-offset-4">
                    America Is Now an Ally of Russia
                  </h1>
                  <p className="text-[20px] leading-[28px] text-gray-800 max-w-[620px] mx-auto font-normal">
                    Donald Trump has abandoned the Western security order.
                  </p>
                  <p className="font-mono text-[12px] font-bold uppercase tracking-widest text-gray-900 pt-1">
                    TOM NICHOLS
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* SAĞ SÜTUN */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
            <Link href="/article/5" className="block group">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Stephanie Hayes" className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <p className="text-[10px] text-gray-500 font-sans tracking-wide">The Atlantic Staff</p>
                <h2 className="text-[22px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </h2>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gray-900 pt-1">
                  STEPHANIE HAYES
                </p>
              </article>
            </Link>

            <Link href="/article/6" className="block group">
              <article className="space-y-2 cursor-pointer">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Philippe Lagasse" className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className="text-[22px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                  Decoupling From the US Is Awkward
                </h2>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gray-900 pt-1">
                  PHILIPPE LAGASSE
                </p>
              </article>
            </Link>
          </div>

        </div>

        {/* 2. MANŞET ALTI KORUNAN SHORT VİDEOLAR (EURONEWS-STYLE SHORT VIDEO EXPLAINERS) */}
        <section className="pt-2 border-b border-gray-300 pb-10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold font-sans text-gray-900 tracking-tight uppercase">
              WATCH OUR VIDEO EXPLAINERS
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
                  className={`flex-none w-[220px] sm:w-[240px] h-[360px] relative rounded-lg overflow-hidden group/card cursor-pointer shadow-sm border border-gray-200 ${video.bg}`}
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

        {/* 3. KORUNAN 4'LÜ MAKALELER GRID BÖLÜMÜ */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-gray-300 pb-10">

          <Link href="/article/7" className="group">
            <article className="space-y-2 cursor-pointer">
              <div className="bg-gray-100 overflow-hidden rounded-xs h-40">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80" alt="Technology" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                The Quiet Revolution in Quantum Computing
              </h3>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-800">
                ADAM CHALMERS
              </p>
            </article>
          </Link>

          <Link href="/article/8" className="group">
            <article className="space-y-2 cursor-pointer">
              <div className="bg-gray-100 overflow-hidden rounded-xs h-40">
                <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80" alt="Economy" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                Why Interest Rates Aren't Coming Down Fast
              </h3>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-800">
                MEGAN MCARDLE
              </p>
            </article>
          </Link>

          <Link href="/article/9" className="group">
            <article className="space-y-2 cursor-pointer">
              <div className="bg-gray-100 overflow-hidden rounded-xs h-40">
                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Nature" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                The Unseen Consequences of Forest Revival
              </h3>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-800">
                ROBIN WALL KIMMERER
              </p>
            </article>
          </Link>

          <Link href="/article/10" className="group">
            <article className="space-y-2 cursor-pointer">
              <div className="bg-gray-100 overflow-hidden rounded-xs h-40">
                <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" alt="Culture" className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h3 className="text-lg font-normal text-gray-900 group-hover:underline leading-snug">
                The New Architecture of Digital Isolation
              </h3>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-800">
                KYLE CHAYKA
              </p>
            </article>
          </Link>

        </section>

        {/* 4. KORUNAN THE ATLANTIC GAMES / OYUN KUTULARI */}
        <section className="border-b border-gray-300 pb-10">
          <div className="flex items-center justify-between mb-4 font-sans">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900">
              The Atlantic Games
            </h2>
            <a href="#" className="text-xs font-semibold text-gray-600 hover:text-black">
              See All Games &rarr;
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Game Card 1 */}
            <div className="bg-purple-900 text-white p-5 rounded-xs flex flex-col justify-between h-36 cursor-pointer hover:opacity-95 transition-opacity">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-80 block">NEW GAME</span>
                <h3 className="text-xl font-extrabold font-sans mt-1">Bracket City</h3>
              </div>
              <p className="text-xs font-sans opacity-90">Daily Trivia League</p>
            </div>

            {/* Game Card 2 */}
            <div className="bg-emerald-800 text-white p-5 rounded-xs flex flex-col justify-between h-36 cursor-pointer hover:opacity-95 transition-opacity">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-80 block">DAILY PUZZLE</span>
                <h3 className="text-xl font-extrabold font-sans mt-1">The Crossword</h3>
              </div>
              <p className="text-xs font-sans opacity-90">Test your knowledge</p>
            </div>

            {/* Game Card 3 */}
            <div className="bg-amber-600 text-white p-5 rounded-xs flex flex-col justify-between h-36 cursor-pointer hover:opacity-95 transition-opacity">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-80 block">WORD PUZZLE</span>
                <h3 className="text-xl font-extrabold font-sans mt-1">Anagrams</h3>
              </div>
              <p className="text-xs font-sans opacity-90">Unscramble words</p>
            </div>

            {/* Game Card 4 */}
            <div className="bg-blue-900 text-white p-5 rounded-xs flex flex-col justify-between h-36 cursor-pointer hover:opacity-95 transition-opacity">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-80 block">LOGIC</span>
                <h3 className="text-xl font-extrabold font-sans mt-1">Flux</h3>
              </div>
              <p className="text-xs font-sans opacity-90">Connect the patterns</p>
            </div>

          </div>
        </section>

        {/* 5. PREMIER LEAGUE SPORT WIDGET (SİTE SİYAH/BEYAZ PRESTİJ TEMASINA UYARLANDI) */}
        <section className="bg-gray-900 text-white p-6 rounded-xs border-t-2 border-black">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-800 pb-4 mb-6 gap-4 font-sans">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
              <div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight uppercase flex items-center gap-2">
                  <span>PREMIER LEAGUE LIVE SCOREBOARD</span>
                  <span className="bg-white/10 text-gray-300 text-[10px] font-mono font-semibold px-2 py-0.5 rounded">
                    MATCHDAY 9
                  </span>
                </h2>
                <p className="text-xs text-gray-400">
                  Live scores & team rankings powered by Opta Sports Data
                </p>
              </div>
            </div>
            <a href="#" className="text-xs font-mono font-bold text-gray-300 hover:text-white uppercase tracking-wider">
              Full Match Center &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
            
            {/* Live Scores List */}
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-800 pb-2">
                Today's Fixtures
              </h3>
              
              <div className="grid grid-cols-1 gap-2.5">
                {premierLeagueMatches.map((match) => (
                  <div key={match.id} className="bg-gray-800/80 hover:bg-gray-800 p-3 rounded-xs border border-gray-700/60 flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-3 flex-1">
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-xs ${
                        match.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' :
                        match.status === 'FT' ? 'bg-gray-700 text-gray-300' : 'bg-gray-900 text-gray-400'
                      }`}>
                        {match.status} {match.minute !== 'TODAY' && match.minute}
                      </span>
                      <div className="flex items-center space-x-2 text-sm font-semibold">
                        <span className="text-white">{match.home}</span>
                        <span className="bg-gray-900 px-2 py-0.5 rounded text-red-500 font-mono text-xs border border-gray-700">
                          {match.homeScore} - {match.awayScore}
                        </span>
                        <span className="text-white">{match.away}</span>
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-400 font-serif italic hidden sm:inline">
                      {match.highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* League Table Standings */}
            <div className="lg:col-span-5 bg-gray-800/50 p-4 rounded-xs border border-gray-700 space-y-3">
              <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Top 5 Standings
                </h3>
                <span className="text-[10px] text-gray-400 font-mono">LIVE TABLE</span>
              </div>

              <table className="w-full text-xs text-left text-gray-300">
                <thead>
                  <tr className="border-b border-gray-700 text-gray-400 text-[10px] uppercase">
                    <th className="py-1">#</th>
                    <th className="py-1">Team</th>
                    <th className="py-1 text-center">MP</th>
                    <th className="py-1 text-center">GD</th>
                    <th className="py-1 text-right">PTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                  {premierLeagueStandings.map((row) => (
                    <tr key={row.rank} className={row.rank === 1 ? 'text-red-400 font-bold' : ''}>
                      <td className="py-1.5 font-mono text-gray-500">{row.rank}</td>
                      <td className="py-1.5 font-medium">{row.team}</td>
                      <td className="py-1.5 text-center font-mono">{row.mp}</td>
                      <td className="py-1.5 text-center font-mono">{row.gd}</td>
                      <td className="py-1.5 text-right font-bold font-mono text-white">{row.pts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </section>

        {/* 6. RECOMMENDED FOR YOU & ARCHIVE DÜZENİ */}
        <section className="pt-4 border-t-2 border-black">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* RECOMMENDED FOR YOU */}
            <div className="space-y-6">
              <div className="border-b-2 border-black pb-2">
                <h2 className="text-xl font-bold uppercase tracking-wider font-sans">
                  RECOMMENDED FOR YOU
                </h2>
              </div>

              <div className="space-y-6">
                <Link href="/article/rec-1" className="block group">
                  <div className="grid grid-cols-12 gap-4 items-start border-b border-gray-200 pb-6">
                    <div className="col-span-7 space-y-2">
                      <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                        You Must Respect Candy Corn
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed font-serif">
                        Even in paradise, death lurks. <span className="italic text-gray-500">(From 2022)</span>
                      </p>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-1">
                        IAN BOGOST
                      </p>
                    </div>
                    <div className="col-span-5">
                      <img 
                        src="https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=600&q=80" 
                        alt="Candy Corn Statue" 
                        className="w-full h-32 object-cover rounded-xs"
                      />
                      <p className="text-[9px] text-gray-400 font-sans mt-1">Getty / The Atlantic</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/rec-2" className="block group">
                  <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-7 space-y-2">
                      <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                        Don’t Let Love Take Over Your Life
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed font-serif">
                        The case for love-life balance. <span className="italic text-gray-500">(From 2023)</span>
                      </p>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-1">
                        FAITH HILL
                      </p>
                    </div>
                    <div className="col-span-5">
                      <img 
                        src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80" 
                        alt="Love Illustration" 
                        className="w-full h-32 object-cover rounded-xs"
                      />
                      <p className="text-[9px] text-gray-400 font-sans mt-1">Illustration / Source: Getty</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* ARCHIVE */}
            <div className="space-y-6">
              <div className="border-b-2 border-black pb-2">
                <h2 className="text-xl font-bold uppercase tracking-wider font-sans">
                  ARCHIVE
                </h2>
              </div>

              <div className="space-y-6">
                <Link href="/article/arch-1" className="block group">
                  <div className="grid grid-cols-12 gap-4 items-start border-b border-gray-200 pb-6">
                    <div className="col-span-7 space-y-2">
                      <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                        Modern Cats
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed font-serif">
                        “There is a prejudice against cats because dogs hate them...” <span className="italic text-gray-500">(From 1874)</span>
                      </p>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-1">
                        JOHN WILLIAM DE FOREST
                      </p>
                    </div>
                    <div className="col-span-5">
                      <img 
                        src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80" 
                        alt="Black Cat" 
                        className="w-full h-32 object-cover rounded-xs grayscale"
                      />
                      <p className="text-[9px] text-gray-400 font-sans mt-1">Harold M. Lambert / Getty</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/arch-2" className="block group">
                  <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-7 space-y-2">
                      <h3 className="text-xl font-normal text-gray-900 group-hover:underline leading-snug">
                        If I Should Be a Queen
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed font-serif">
                        A poem. <span className="italic text-gray-500">(From 1935)</span>
                      </p>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-gray-900 pt-1">
                        EMILY DICKINSON
                      </p>
                    </div>
                    <div className="col-span-5">
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                        alt="Portrait" 
                        className="w-full h-32 object-cover rounded-xs filter contrast-125 grayscale"
                      />
                      <p className="text-[9px] text-gray-400 font-sans mt-1">Bettmann / Getty</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* 7. THREE-COLUMN MAGAZINE, PODCASTS, LATEST & POPULAR SECTION */}
        <section className="pt-8 border-t-2 border-black">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* LEFT COLUMN: MAGAZINE & PODCASTS */}
            <div className="lg:col-span-3 space-y-8 border-r border-gray-200 pr-0 lg:pr-6">
              
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-black pb-1">
                  <h3 className="text-lg font-bold font-sans uppercase">MAGAZINE</h3>
                  <a href="#" className="text-[11px] font-sans text-gray-500 hover:underline">Past Issues</a>
                </div>
                <div className="bg-gray-50 p-4 border border-gray-200 space-y-3 text-center">
                  <p className="text-xs font-serif leading-relaxed text-gray-800">
                    Enjoy unlimited access to all of <em>The Vexia</em> journalism, in print and online.
                  </p>
                  <button type="button" className="w-full bg-black text-white py-2 text-xs font-sans font-bold uppercase tracking-wider hover:bg-gray-800">
                    SUBSCRIBE
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-black pb-1">
                  <h3 className="text-lg font-bold font-sans uppercase">PODCASTS</h3>
                  <a href="#" className="text-[11px] font-sans text-gray-500 hover:underline">See All</a>
                </div>

                <div className="space-y-2">
                  <img 
                    src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80" 
                    alt="Podcast Host" 
                    className="w-full h-36 object-cover rounded-xs"
                  />
                  <span className="text-[10px] font-sans font-bold text-red-600 uppercase tracking-widest block">
                    RADIO VEXIA &bull; EPISODE 225
                  </span>
                  <h4 className="text-base font-normal leading-snug text-gray-900 hover:underline cursor-pointer">
                    Maria Bamford on OCD, Pugs, and Getting Paid
                  </h4>
                  <p className="text-xs text-gray-600 font-serif leading-relaxed">
                    An interview with the comedian about her new documentary series.
                  </p>
                  <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">HANNA ROSIN</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <span className="text-[10px] font-sans font-bold text-red-600 uppercase tracking-widest block">
                    THE PERMANENT QUESTIONS &bull; EPISODE 7
                  </span>
                  <h4 className="text-base font-normal leading-snug text-gray-900 hover:underline cursor-pointer">
                    Do Miracles Really Happen?
                  </h4>
                  <p className="text-xs text-gray-600 font-serif leading-relaxed">
                    People throughout history have claimed to witness impossible occurrences.
                  </p>
                  <p className="font-mono text-[10px] font-bold text-gray-900 uppercase">DAVID BROOKS</p>
                </div>
              </div>

            </div>

            {/* MIDDLE COLUMN: LATEST FEED */}
            <div className="lg:col-span-6 space-y-6 lg:px-2 border-r border-gray-200 pr-0 lg:pr-6">
              <div className="flex justify-between items-center border-b border-black pb-1">
                <h3 className="text-lg font-bold font-sans uppercase">LATEST</h3>
                <a href="#" className="text-[11px] font-sans text-gray-500 hover:underline">See All</a>
              </div>

              <div className="space-y-6 divide-y divide-gray-200">
                
                <Link href="/article/lat-1" className="block group pt-2">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4">
                      <img 
                        src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80" 
                        alt="Netanyahu" 
                        className="w-full h-24 object-cover rounded-xs"
                      />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h4 className="text-lg sm:text-xl font-normal leading-snug text-gray-900 group-hover:underline">
                        Netanyahu Goes Into Full Panic Mode
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-800">GRAEME WOOD &bull; 10:02 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/lat-2" className="block group pt-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4">
                      <img 
                        src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" 
                        alt="Map" 
                        className="w-full h-24 object-cover rounded-xs"
                      />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h4 className="text-lg sm:text-xl font-normal leading-snug text-gray-900 group-hover:underline">
                        A Map for Loving America
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-800">ANNA HOLMES &bull; 9:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/lat-3" className="block group pt-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4">
                      <img 
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" 
                        alt="Cuba" 
                        className="w-full h-24 object-cover rounded-xs"
                      />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h4 className="text-lg sm:text-xl font-normal leading-snug text-gray-900 group-hover:underline">
                        The Collapse of Cuba
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-800">ROBERT F. WORTH &bull; 9:00 AM ET</p>
                    </div>
                  </div>
                </Link>

                <Link href="/article/lat-4" className="block group pt-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-4">
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
                        alt="Illustration" 
                        className="w-full h-24 object-cover rounded-xs"
                      />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h4 className="text-lg sm:text-xl font-normal leading-snug text-gray-900 group-hover:underline">
                        A Halloween Myth That Can Finally Die
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-800">OLGA KHAZAN &bull; 8:00 AM ET</p>
                    </div>
                  </div>
                </Link>

              </div>
            </div>

            {/* RIGHT COLUMN: POPULAR & NEWSLETTERS */}
            <div className="lg:col-span-3 space-y-8">

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-black pb-1">
                  <h3 className="text-lg font-bold font-sans uppercase">POPULAR</h3>
                  <a href="#" className="text-[11px] font-sans text-gray-500 hover:underline">See All</a>
                </div>

                <div className="space-y-4 font-serif">
                  <div className="flex items-start space-x-3 border-b border-gray-200 pb-3">
                    <span className="text-2xl font-bold font-sans text-red-600 leading-none">1</span>
                    <div>
                      <h4 className="text-base font-normal leading-snug text-gray-900 hover:underline cursor-pointer">
                        The Collapse of Cuba
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-500">ROBERT F. WORTH</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 border-b border-gray-200 pb-3">
                    <span className="text-2xl font-bold font-sans text-red-600 leading-none">2</span>
                    <div>
                      <h4 className="text-base font-normal leading-snug text-gray-900 hover:underline cursor-pointer">
                        Losing the ‘Big-Ass Truck’ Vote
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-500">NICK MIROFF</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <span className="text-2xl font-bold font-sans text-red-600 leading-none">3</span>
                    <div>
                      <h4 className="text-base font-normal leading-snug text-gray-900 hover:underline cursor-pointer">
                        A Public Option for ... Groceries?
                      </h4>
                      <p className="font-mono text-[10px] font-bold uppercase text-gray-500">ROGÉ KARMA</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI WATCHDOG SPECIAL BOX */}
              <div className="bg-gradient-to-b from-blue-600 via-blue-700 to-sky-900 text-white p-6 text-center space-y-4 rounded-xs shadow-lg">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-sky-200">THE VEXIA SPECIAL REPORT</span>
                <h3 className="text-xl font-bold font-sans uppercase tracking-tight">AI WATCHDOG</h3>
                <div className="text-3xl font-extrabold font-mono tracking-tight text-white py-2 border-y border-white/20">
                  108,623,912
                </div>
                <p className="text-xs font-serif leading-relaxed text-sky-100">
                  Track the creative works that tech companies are using to train their large language models.
                </p>
                <button type="button" className="bg-white text-black text-xs font-sans font-bold uppercase px-4 py-2 rounded-xs hover:bg-gray-100">
                  Search Database
                </button>
              </div>

              {/* NEWSLETTER FORM */}
              <div className="space-y-3 font-sans">
                <div className="flex justify-between items-center border-b border-black pb-1">
                  <h3 className="text-lg font-bold uppercase">NEWSLETTERS</h3>
                  <a href="#" className="text-[11px] text-gray-500 hover:underline">See All</a>
                </div>
                <p className="text-xs font-serif text-gray-700">
                  <strong>The Vexia Daily:</strong> Get our editors' guide to what matters in the world every morning.
                </p>

                {subscribed ? (
                  <div className="bg-green-50 border border-green-300 text-green-800 text-xs p-3 rounded text-center font-bold">
                    ✓ Thank you for subscribing!
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-2">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      className="w-full text-xs p-2 border border-gray-300 rounded-xs focus:outline-none focus:border-black"
                    />
                    <button type="submit" className="w-full bg-black text-white text-xs font-bold py-2 uppercase rounded-xs hover:bg-gray-800">
                      Sign Up
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* YOUTUBE SHORTS STYLE MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-[360px] h-[640px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col">
            <button 
              type="button" 
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-30 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors"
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

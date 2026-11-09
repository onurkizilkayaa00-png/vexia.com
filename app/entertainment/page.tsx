'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

// Video database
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

// IMDB Movies & TV Series data (with thin line separator requirement)
const imdbMovies = [
  { id: "m-1", title: "Dune: Part Two", rating: "8.6", genre: "SCI-FI / EPIC", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
  { id: "m-2", title: "Oppenheimer Director's Cut", rating: "8.9", genre: "BIOGRAPHY / DRAMA", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=400&q=80" },
  { id: "m-3", title: "Interstellar: IMAX Re-Release", rating: "8.7", genre: "ADVENTURE", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=400&q=80" }
];

const imdbSeries = [
  { id: "s-1", title: "The Last of Us Season 2", rating: "8.8", genre: "DRAMA / THRILLER", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
  { id: "s-2", title: "Succession: Beyond the Boardroom", rating: "9.0", genre: "CRITIC'S CHOICE", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
  { id: "s-3", title: "Severance Season 2", rating: "8.9", genre: "MYSTERY / SCI-FI", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80" }
];

// Gündemdekiler (Trends) 3 featured items
const trendsFeatured = [
  { id: "tr-1", title: "Global Markets Shift After Unexpected Central Bank Decision", tag: "MARKETS", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-2", title: "The New Era of Artificial Intelligence Governance in Europe", tag: "TECHNOLOGY", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-3", title: "Sustainable Architecture Redefining Modern Mediterranean Living", tag: "LIFESTYLE", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" }
];

// Film & TV layout (1 big image + 3 visual news on right)
const filmTvMain = {
  title: "Christopher Nolan Announces Secret IMAX Project for Late 2027 Release",
  tag: "FILM INSIDER",
  img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
};

const filmTvSub = [
  { id: "ft-1", title: "Pedro Pascal Breaks Down His Most Complex Character Arc", tag: "SERIES", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { id: "ft-2", title: "Cinematography Trends Dominating Autumn Film Festivals", tag: "DIRECTORS", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80" },
  { id: "ft-3", title: "Streaming Giants Pivot Toward High-Budget Historical Epics", tag: "BOX OFFICE", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" }
];

// Art & Culture layout (1 big image + 3 visual news on right - same format as Film & TV)
const artCultureMain = {
  title: "The Renaissance of Classical Galleries in Modern Digital Spaces",
  tag: "FINE ARTS",
  img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
};

const artCultureSub = [
  { id: "ac-1", title: "Minimalist Sculpture Exhibitions Taking Over European Capitals", tag: "EXHIBITION", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80" },
  { id: "ac-2", title: "How Contemporary Writers Are Redefining Modern Poetry", tag: "LITERATURE", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=400&q=80" },
  { id: "ac-3", title: "Architectural Heritage Preservation in Coastal Towns", tag: "HERITAGE", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" }
];

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);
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

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { scrollLeft, clientWidth } = ref.current;
      const scrollAmount = clientWidth * 0.75;
      ref.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. TOP BLACK BAR */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* 2. HEADER */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b ${
          darkMode ? "bg-[#0a0a0b]/94 border-neutral-800" : "bg-white/94 border-gray-200"
        } backdrop-blur-md ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative pt-4 pb-4 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            
            {/* LEFT SECTION WITH LOGO-V & LOGO-TEXT SIDE BY SIDE */}
            <div className="flex items-center space-x-5 pr-4 py-1 z-10 font-sans">
              <div className="flex items-center space-x-2">
                <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
                <img src="/logo-text.png" alt="Vexia Text" className={`h-4 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
              </div>

              <button type="button" aria-label="Menu" className={`focus:outline-none cursor-pointer ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className={`focus:outline-none cursor-pointer ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* NAVIGATION MENUS (ENG) */}
            <nav className="hidden lg:flex items-center space-x-6 text-[13px] font-medium tracking-wide uppercase font-mono">
              <a href="#imdb" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>IMDB</a>
              <a href="#movies" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Movies</a>
              <a href="#tv-series" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Tv Series</a>
              <a href="#tv-shows" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Tv Shows</a>
              <a href="#gaming" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Gaming</a>
              <a href="#art-culture" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Art&Culture</a>
              <a href="#biographies" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Biographies</a>
            </nav>

            {/* RIGHT SECTION: DARK/LIGHT TOGGLE & SIGN IN */}
            <div className="flex items-center space-x-4 pl-4 py-1 z-10 font-sans">
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                  darkMode ? "border-neutral-700 bg-neutral-900 text-yellow-400" : "border-gray-300 bg-gray-50 text-gray-700"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
              <a href="#" className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header spacer */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-4" />}

      <main className="max-w-7xl mx-auto px-4 pt-12 pb-16 space-y-16">

        {/* 1. TOP NEWS GRID (Style strictly matched to 29 Ekim 2029 dosyası) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href="/article/3">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80" alt="Parliament" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>Andrew Harnik / Getty</p>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Siding With Putin Is a Huge Mistake
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    GEOPOLITICS
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/4">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Mamdani Is the Centrist We Have Been Waiting For
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    POLITICS ESSAY
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4">
            <Link className="block group" href="/article/main">
              <article className="space-y-3 cursor-pointer">
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/1/17/Donald_Trump_%2853951823882%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" 
                    alt="Donald Trump summit" 
                    className="w-full h-[340px] sm:h-[400px] object-cover group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                  Mikhail Metzel / Sputnik / Kremlin via Reuters
                </p>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    America Is Now an Ally of Russia
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    Donald Trump has abandoned the Western order.
                  </p>
                  <div>
                    <p className={`font-mono text-[13px] font-bold uppercase tracking-widest ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                      WORLD AFFAIRS COVER STORY
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            <Link className="block group" href="/article/5">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Culture" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>The Vexia Staff</p>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    CULTURE ESSAY
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/6">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Economy" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Decoupling From the US Is Awkward
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    GLOBAL ECONOMY
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* 2. IMDB SECTION (Both Movies & TV Series sorted with thin line in between, light mode TV series text readability fixed) */}
        <section id="imdb" className={`pt-10 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} font-serif`}>
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-red-600">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className={`text-2xl font-extrabold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                IMDB & TOP RATINGS
              </h2>
            </div>
            <a href="#" className={`text-xs font-mono font-bold tracking-widest uppercase ${darkMode ? "text-neutral-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
              VIEW IMDB RANKINGS &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative items-stretch">
            
            {/* MOVIES COLUMN */}
            <div className="space-y-4">
              <h3 className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-red-400" : "text-red-600"}`}>Featured Movies</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {imdbMovies.map((m) => (
                  <div key={m.id} className="group cursor-pointer space-y-2">
                    <div className={`overflow-hidden rounded-lg h-48 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                      <img src={m.img} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-mono font-bold">
                        <span className={darkMode ? "text-neutral-400" : "text-gray-500"}>{m.genre}</span>
                        <span className="bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 px-1.5 py-0.5 rounded">★ {m.rating}</span>
                      </div>
                      <h4 className={`text-base font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{m.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* THIN VERTICAL OR HORIZONTAL LINE BETWEEN MOVIES AND TV SERIES */}
            <div className={`hidden lg:block absolute left-1/2 top-4 bottom-4 w-[1px] ${darkMode ? "bg-neutral-800" : "bg-gray-200"}`}></div>
            <div className={`block lg:hidden w-full h-[1px] my-4 ${darkMode ? "bg-neutral-800" : "bg-gray-200"}`}></div>

            {/* TV SERIES COLUMN (Readability fixed for light mode using dark text and strong styling) */}
            <div className="space-y-4">
              <h3 className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-red-400" : "text-red-600"}`}>Featured TV Series</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {imdbSeries.map((s) => (
                  <div key={s.id} className="group cursor-pointer space-y-2">
                    <div className={`overflow-hidden rounded-lg h-48 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                      <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-mono font-bold">
                        <span className={darkMode ? "text-neutral-400" : "text-gray-600 font-semibold"}>{s.genre}</span>
                        <span className="bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 px-1.5 py-0.5 rounded font-bold">★ {s.rating}</span>
                      </div>
                      <h4 className={`text-base font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900 font-medium"}`}>{s.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 3. SHORTS VIDEO SECTION */}
        <section className={`pt-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} space-y-6`}>
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              Shorts Video
            </h2>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scroll(scrollRef, 'left')}
              className={`absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex items-center justify-center border transition-all cursor-pointer ${
                darkMode ? "bg-neutral-900 border-neutral-700 text-white hover:bg-neutral-800" : "bg-white/90 border-gray-200 text-black hover:bg-white"
              }`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div 
              ref={scrollRef}
              className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videoExplainers.map((video) => (
                <div 
                  key={video.id} 
                  onClick={() => setActiveVideo({ title: video.title, embedUrl: video.embedUrl })}
                  className={`flex-none w-[150px] h-[240px] sm:w-[240px] sm:h-[380px] relative rounded-lg overflow-hidden group/card cursor-pointer shadow-sm border ${
                    darkMode ? "border-neutral-800" : "border-gray-200"
                  } ${video.bg}`}
                >
                  <img 
                    src={video.img} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" 
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center space-x-2">
                    <span className="bg-yellow-400 text-black text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                      {video.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 space-y-1.5 sm:space-y-2 text-white font-sans">
                    <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-3">
                      {video.title}
                    </p>
                    <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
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
              onClick={() => scroll(scrollRef, 'right')}
              className={`absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex items-center justify-center border transition-all cursor-pointer ${
                darkMode ? "bg-neutral-900 border-neutral-700 text-white hover:bg-neutral-800" : "bg-white/90 border-gray-200 text-black hover:bg-white"
              }`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* 4. GÜNDEMDEKILER (TRENDS) - Büyük görseller ve kutunun boyutuna tam uyan 3 haber */}
        <section id="trends" className={`pt-10 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} font-serif`}>
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-red-600">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                TRENDS &amp; HIGHLIGHTS
              </h2>
            </div>
            <div className="flex space-x-2 text-xs font-mono font-bold text-red-600">
              <span>#GlobalEconomy</span>
              <span>#Tech2026</span>
              <span>#Innovation</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendsFeatured.map((item) => (
              <div key={item.id} className={`group cursor-pointer p-4 border rounded-lg flex flex-col justify-between ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-gray-50 border-gray-200"}`}>
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-md h-56 w-full">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{item.tag}</span>
                  <h3 className={`text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {item.title}
                  </h3>
                </div>
                <div className="pt-4 mt-4 border-t border-dashed border-gray-300 dark:border-neutral-800 flex justify-between items-center text-xs font-mono">
                  <span className={darkMode ? "text-neutral-400" : "text-gray-500"}>Trending Now</span>
                  <span className="text-red-600 font-bold">Read Article &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. FILM & TV SECTION (1 büyük görsel yanda 3 görselli haber) */}
        <section id="movies" className={`pt-10 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} font-serif`}>
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-red-600">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                FILM &amp; TV
              </h2>
            </div>
            <a href="#" className={`text-xs font-mono font-bold tracking-widest uppercase ${darkMode ? "text-neutral-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
              VIEW ALL FILMS &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Big Visual Feature */}
            <div className="lg:col-span-6 group cursor-pointer space-y-3">
              <div className={`overflow-hidden rounded-lg h-[320px] sm:h-[400px] border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                <img src={filmTvMain.img} alt={filmTvMain.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{filmTvMain.tag}</span>
              <h3 className={`text-2xl font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                {filmTvMain.title}
              </h3>
            </div>

            {/* Right 3 Visual News */}
            <div className={`lg:col-span-6 flex flex-col justify-between divide-y ${darkMode ? "divide-neutral-800 lg:border-l lg:border-neutral-800 lg:pl-6" : "divide-gray-200 lg:border-l lg:border-gray-200 lg:pl-6"}`}>
              {filmTvSub.map((item) => (
                <div key={item.id} className="group cursor-pointer flex gap-4 items-center py-4 first:pt-0 last:pb-0">
                  <div className={`w-[38%] flex-shrink-0 overflow-hidden rounded-md h-28 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{item.tag}</span>
                    <h4 className={`text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. GAMING SECTION (1 büyük görsel yanda 3 görselli haber - Film & TV tasarımı gibi) */}
        <section id="gaming" className={`pt-10 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} font-serif`}>
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-red-600">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                GAMING
              </h2>
            </div>
            <a href="#" className={`text-xs font-mono font-bold tracking-widest uppercase ${darkMode ? "text-neutral-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
              VIEW ALL GAMES &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Big Visual Feature */}
            <div className="lg:col-span-6 group cursor-pointer space-y-3">
              <div className={`overflow-hidden rounded-lg h-[320px] sm:h-[400px] border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80" alt="Gaming Setup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">NEXT-GEN HARDWARE</span>
              <h3 className={`text-2xl font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                Next-Gen Gaming Hardware Sets New Ray-Tracing Performance Records
              </h3>
            </div>

            {/* Right 3 Visual News */}
            <div className={`lg:col-span-6 flex flex-col justify-between divide-y ${darkMode ? "divide-neutral-800 lg:border-l lg:border-neutral-800 lg:pl-6" : "divide-gray-200 lg:border-l lg:border-gray-200 lg:pl-6"}`}>
              <div className="group cursor-pointer flex gap-4 items-center py-4 first:pt-0">
                <div className={`w-[38%] flex-shrink-0 overflow-hidden rounded-md h-28 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80" alt="RPG" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">RPG REVIEWS</span>
                  <h4 className={`text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Open-World RPGs Redefine Player Choice and Narrative Depth
                  </h4>
                </div>
              </div>

              <div className="group cursor-pointer flex gap-4 items-center py-4">
                <div className={`w-[38%] flex-shrink-0 overflow-hidden rounded-md h-28 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" alt="Esports" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">ESPORTS</span>
                  <h4 className={`text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Global Esports Championships Draw Record Viewership in Autumn
                  </h4>
                </div>
              </div>

              <div className="group cursor-pointer flex gap-4 items-center py-4 last:pb-0">
                <div className={`w-[38%] flex-shrink-0 overflow-hidden rounded-md h-28 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80" alt="Indie" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">INDEPENDENT</span>
                  <h4 className={`text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Indie Developers Dominate Seasonal Game Awards Nominations
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. ART & CULTURE SECTION (Film & TV tasarımı gibi: 1 büyük görsel yanda 3 görselli haber) */}
        <section id="art-culture" className={`pt-10 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} font-serif`}>
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-red-600">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                ART &amp; CULTURE
              </h2>
            </div>
            <a href="#" className={`text-xs font-mono font-bold tracking-widest uppercase ${darkMode ? "text-neutral-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
              VIEW ALL CULTURE &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Big Visual Feature */}
            <div className="lg:col-span-6 group cursor-pointer space-y-3">
              <div className={`overflow-hidden rounded-lg h-[320px] sm:h-[400px] border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                <img src={artCultureMain.img} alt={artCultureMain.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{artCultureMain.tag}</span>
              <h3 className={`text-2xl font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                {artCultureMain.title}
              </h3>
            </div>

            {/* Right 3 Visual News */}
            <div className={`lg:col-span-6 flex flex-col justify-between divide-y ${darkMode ? "divide-neutral-800 lg:border-l lg:border-neutral-800 lg:pl-6" : "divide-gray-200 lg:border-l lg:border-gray-200 lg:pl-6"}`}>
              {artCultureSub.map((item) => (
                <div key={item.id} className="group cursor-pointer flex gap-4 items-center py-4 first:pt-0 last:pb-0">
                  <div className={`w-[38%] flex-shrink-0 overflow-hidden rounded-md h-28 border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{item.tag}</span>
                    <h4 className={`text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER (Eğlence dünyasını kaldırıldı, yerine profesyonel üye ol kutusu eklendi) */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-16 pb-12 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          
          {/* ÜYE OL / NEWSLETTER KUTUSU FOOTER İÇİNDE */}
          <div className={`p-8 rounded-lg border text-center space-y-4 max-w-2xl mx-auto ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-gray-300 shadow-sm"}`}>
            <h3 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>Join The Vexia Community</h3>
            <p className={`text-sm ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>Receive curated global news, cinema reviews, and exclusive tech insights directly to your inbox.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="flex gap-2 max-w-md mx-auto pt-2">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required 
                className={`flex-1 px-4 py-2 text-sm rounded border focus:outline-none ${darkMode ? "bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500" : "bg-gray-50 border-gray-300 text-gray-900"}`} 
              />
              <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider cursor-pointer">
                Sign Up
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-neutral-300 dark:border-neutral-800">
            
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Explore</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#imdb" className="hover:text-red-600 transition-colors">IMDB &amp; Ratings</a></li>
                <li><a href="#movies" className="hover:text-red-600 transition-colors">Movies</a></li>
                <li><a href="#tv-series" className="hover:text-red-600 transition-colors">Tv Series</a></li>
                <li><a href="#tv-shows" className="hover:text-red-600 transition-colors">Tv Shows</a></li>
                <li><a href="#gaming" className="hover:text-red-600 transition-colors">Gaming</a></li>
                <li><a href="#art-culture" className="hover:text-red-600 transition-colors">Art &amp; Culture</a></li>
                <li><a href="#biographies" className="hover:text-red-600 transition-colors">Biographies</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shorts Video</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Podcasts</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">The Feed</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Radio VEXIA</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Standards</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Press Inquiries</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Spotify</a></li>
              </ul>
            </div>

            <div className={`lg:col-span-2 flex flex-col justify-between p-6 border rounded-none shadow-2xs space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-8 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-5 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-sm font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on entertainment, culture, and innovation.&rdquo;
                </p>
              </div>
              <div className={`pt-2 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                </span>
              </div>
            </div>

          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between pt-2 text-xs font-mono space-y-4 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
            <div className="flex items-center space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-5 w-auto opacity-90" />
              <span>&copy; {new Date().getFullYear()} The VEXIA Publishing Group. All Rights Reserved.</span>
            </div>

            <div className="flex space-x-6 text-xs font-bold">
              <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-red-600 transition-colors">Cookie Preferences</a>
            </div>
          </div>

        </div>
      </footer>

      {/* YOUTUBE SHORTS MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-[360px] h-[640px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 flex flex-col">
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
            <div className="w-full h-full relative bg-neutral-900 flex items-center justify-center">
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

'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

// Video database
const videoExplainers = [
  {
    id: 1,
    title: "GTA VI New Gameplay Trailer Breaks All Records on YouTube",
    duration: "02:29",
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
    badge: "GAMING",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "Christopher Nolan's Next Epic Sci-Fi Confirmed for 2027",
    duration: "02:42",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
    badge: "MOVIES",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "Pedro Pascal Breaks Down His Character Arc in The Last of Us",
    duration: "02:36",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    badge: "ACTORS",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "Marvel Studios Announces Surprise Cast for Fantastic Four Sequel",
    duration: "02:14",
    img: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
    badge: "CINEMA",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "Unreal Engine 5.6 Photorealism Breakthrough Changes Game Dev",
    duration: "02:43",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    badge: "TECH",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    title: "Zendaya and Timothée Chalamet Return for Dune Messiah",
    duration: "03:10",
    img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    badge: "STARS",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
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
              <a href="#games" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Games</a>
              <a href="#movies" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Movies</a>
              <a href="#tv-shows" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>TV Shows</a>
              <a href="#actors" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Actors</a>
              <a href="#reviews" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Reviews</a>
              <a href="#trailers" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Trailers</a>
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

        {/* 1. TOP NEWS GRID (Oyun, Film, Dizi ve Oyuncu Manşetleri ile Güncellendi) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN - GAMES & ACTORS */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href="/article/game-1">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80" alt="Gaming" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>PlayStation Studios</p>
                <h2 className={`text-[22px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  The Next Evolution of Open-World RPG Gaming is Here
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-red-400" : "text-red-600"}`}>
                    GAMING WORLD
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/actor-1">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Actor" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[22px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Hollywood Stars Share Secrets Behind Iconic Cinematic Roles
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-red-400" : "text-red-600"}`}>
                    ACTOR INTERVIEWS
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE - BIG MOVIE / BLOCKBUSTER NEWS */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4">
            <Link className="block group" href="/article/main-movie">
              <article className="space-y-3 cursor-pointer">
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80" 
                    alt="Cinema Blockbuster" 
                    className="w-full h-[340px] sm:h-[400px] object-cover group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/15"></div>
                </div>
                <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                  Warner Bros. Pictures / IMAX
                </p>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[36px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    The Blockbuster Era Shifts Toward Immersive Universe Storytelling
                  </h1>
                  <p className={`text-[22px] leading-[30px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-gray-700"}`}>
                    Directors and lead actors reveal how modern cinematic techniques are redefining entertainment.
                  </p>
                  <div>
                    <p className={`font-mono text-[13px] font-bold uppercase tracking-widest ${darkMode ? "text-red-400" : "text-red-600"}`}>
                      FEATURED CINEMA COVER STORY
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN - TV SERIES & ENTERTAINMENT */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            <Link className="block group" href="/article/tv-1">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80" alt="TV Series" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>HBO Max Original</p>
                <h2 className={`text-[22px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Most Anticipated TV Series Finales Set for Late 2026
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-red-400" : "text-red-600"}`}>
                    TV SERIES SCOOP
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/star-1">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80" alt="Director" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[22px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Award-Winning Directors Share Their Secret Film Inspirations
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-red-400" : "text-red-600"}`}>
                    DIRECTOR'S CUT
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* 2. PREVIOUS SITE STYLE RESTORED CONTENT SECTIONS (Önceki versiyondaki popüler akış) */}
        
        {/* SHORTS VIDEO SECTION */}
        <section className={`pt-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} space-y-6`}>
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              Shorts Video &amp; Trailers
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

        {/* TRENDS & HIGHLIGHTS */}
        <section id="reviews" className={`pt-10 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"} font-serif`}>
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-red-600">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                POPULAR REVIEWS &amp; HIGHLIGHTS
              </h2>
            </div>
            <div className="flex space-x-2 text-xs font-mono font-bold text-red-600">
              <span>#Movies</span>
              <span>#Gaming</span>
              <span>#Actors</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 1, title: "Top 10 Most Anticipated Video Game Releases of 2026", tag: "GAMING", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80" },
              { id: 2, title: "How Independent Cinema is Winning Over Global Box Offices", tag: "MOVIES", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80" },
              { id: 3, title: "Inside the Makeup and VFX Studios Behind Blockbuster Hits", tag: "BEHIND THE SCENES", img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80" }
            ].map((item) => (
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
                  <span className={darkMode ? "text-neutral-400" : "text-gray-500"}>Featured Story</span>
                  <span className="text-red-600 font-bold">Read Review &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-16 pb-12 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          
          {/* ÜYE OL KUTUSU */}
          <div className={`p-8 rounded-lg border text-center space-y-4 max-w-2xl mx-auto ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-gray-300 shadow-sm"}`}>
            <h3 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>Join The Vexia Community</h3>
            <p className={`text-sm ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>Receive curated movie reviews, gaming news, and exclusive actor interviews directly to your inbox.</p>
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
                <li><a href="#games" className="hover:text-red-600 transition-colors">Games</a></li>
                <li><a href="#movies" className="hover:text-red-600 transition-colors">Movies</a></li>
                <li><a href="#tv-shows" className="hover:text-red-600 transition-colors">TV Shows</a></li>
                <li><a href="#actors" className="hover:text-red-600 transition-colors">Actors</a></li>
                <li><a href="#reviews" className="hover:text-red-600 transition-colors">Reviews</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#trailers" className="hover:text-red-600 transition-colors">Trailers</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shorts Video</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Interviews</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Red Carpet</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Guidelines</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Careers</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">TikTok</a></li>
              </ul>
            </div>

            <div className={`lg:col-span-2 flex flex-col justify-between p-6 border rounded-none shadow-2xs space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-8 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-5 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-sm font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;Your ultimate destination for cinema, gaming, TV series, and entertainment culture.&rdquo;
                </p>
              </div>
              <div className={`pt-2 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  ESTABLISHED 2026 &bull; ENTERTAINMENT NETWORK
                </span>
              </div>
            </div>
          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between pt-2 text-xs font-mono space-y-4 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
            <div className="flex items-center space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-5 w-auto opacity-90" />
              <span>&copy; {new Date().getFullYear()} The VEXIA Entertainment Group. All Rights Reserved.</span>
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

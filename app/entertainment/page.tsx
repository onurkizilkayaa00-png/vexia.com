'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// IMDB Top 5 Movies & Series Data
const imdbMovies = [
  { id: 1, rank: 1, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "Dune: Part Two", rating: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "Inception", rating: "8.8", year: "2010", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Interstellar", rating: "8.7", year: "2014", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" }
];

const imdbSeries = [
  { id: 1, rank: 1, title: "Breaking Bad", rating: "9.5", year: "2008-2013", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "Chernobyl", rating: "9.4", year: "2019", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "The Last of Us", rating: "8.8", year: "2023-", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Succession", rating: "8.9", year: "2018-2023", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "Severance", rating: "8.7", year: "2022-", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" }
];

// Gündemdekiler (Trends) 3 featured items
const trendsFeatured = [
  { id: "tr-1", title: "The Batman Sequel Gets Exciting Script Update", tag: "CINEMA", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80", time: "3 min read", views: "1.1M reads" },
  { id: "tr-2", title: "Gladiator II Trailer Drops With Epic Arena Battles", tag: "BLOCKBUSTER", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80", time: "2 min read", views: "845K reads" },
  { id: "tr-3", title: "Inside the Making of Dune: Part Two FX Secrets", tag: "BEHIND THE SCENES", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80", time: "4 min read", views: "620K reads" }
];

export default function Home() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);
  const [imdbTab, setImdbTab] = useState<'movies' | 'series'>('movies');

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

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-[#f9f9fb] text-gray-900"}`}>
      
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

            {/* NAVIGATION MENUS */}
            <nav className="hidden lg:flex items-center space-x-6 text-[13px] font-medium tracking-wide uppercase font-mono">
              <a href="#imdb" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>IMDB</a>
              <a href="#movies" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Movies</a>
              <a href="#tv-series" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Tv Series</a>
              <a href="#tv-shows" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Tv Shows</a>
              <a href="#gaming" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Games</a>
              <a href="#art-culture" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Art&amp;Culture</a>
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

      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 space-y-12">

        {/* 1. TOP NEWS GRID (Oyun, Film, Dizi & Oyuncular Manşeti) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href="/article/game-1">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80" alt="GTA VI Trailer" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  GTA VI New Gameplay Trailer Breaks World YouTube Records
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    GAMING WORLD
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/actor-1">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Pedro Pascal" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Pedro Pascal Breaks Down His Character Arc in The Last of Us
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    ACTOR INTERVIEWS
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4">
            <Link className="block group" href="/article/main-movie">
              <article className="space-y-3 cursor-pointer">
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80" 
                    alt="Christopher Nolan Project" 
                    className="w-full h-[340px] sm:h-[400px] object-cover group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Christopher Nolan Announces Secret IMAX Project for 2027
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    Warner Bros confirms production starts this autumn in Europe.
                  </p>
                  <div>
                    <p className={`font-mono text-[13px] font-bold uppercase tracking-widest ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                      FEATURED CINEMA COVER STORY
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            <Link className="block group" href="/article/tv-1">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80" alt="TV Series" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  The Most Anticipated TV Series Finales Coming Late 2026
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    TV SERIES SCOOP
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/dune-messiah">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80" alt="Timothee Chalamet" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Zendaya &amp; Timothée Chalamet Begin Dune Messiah Prep
                </h2>
                <div className="pt-2">
                  <p className={`font-mono text-[13px] font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    HOLLYWOOD STARS
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* 2. TOP 3 CARDS ROW (IMDB TOP 5 + TRENDING NOW + ACTOR OF THE WEEK) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-serif">
          
          {/* CARD 1: IMDb Top 5 Listesi */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800">
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-400 text-black text-xs font-black px-1.5 py-0.5 rounded">IMDb</span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Top 5 List</h3>
                </div>
                <div className="flex bg-gray-100 dark:bg-neutral-800 p-0.5 rounded-lg text-xs font-mono">
                  <button onClick={() => setImdbTab('movies')} className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${imdbTab === 'movies' ? 'bg-red-600 text-white' : darkMode ? 'text-neutral-400' : 'text-gray-600'}`}>Movies</button>
                  <button onClick={() => setImdbTab('series')} className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${imdbTab === 'series' ? 'bg-red-600 text-white' : darkMode ? 'text-neutral-400' : 'text-gray-600'}`}>Series</button>
                </div>
              </div>

              {/* Movie/Series List with Separator */}
              <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                {(imdbTab === 'movies' ? imdbMovies : imdbSeries).map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <span className={`text-base font-bold font-mono w-4 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{item.rank}</span>
                      <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded-md" />
                      <div>
                        <h4 className={`text-sm font-semibold group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                        <span className={`text-xs ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>★ <strong className={darkMode ? "text-yellow-400" : "text-yellow-600"}>{item.rating}</strong> ({item.year})</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CARD 2: Gündemdekiler (Trending Now) - Büyük görseller */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div>
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-[4px] h-4 bg-red-600 inline-block -skew-x-12"></span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Trending Now</h3>
                </div>
                <a href="#" className="text-xs font-mono text-red-600 font-bold hover:underline">View all &rarr;</a>
              </div>

              {/* 3 Featured Trend News with Büyütülmüş Görseller */}
              <div className="space-y-4">
                {trendsFeatured.map((item) => (
                  <div key={item.id} className="group cursor-pointer flex gap-4 items-center">
                    <img src={item.img} alt={item.title} className="w-28 h-20 object-cover rounded-lg flex-shrink-0 shadow-sm" />
                    <div className="space-y-1">
                      <h4 className={`text-sm font-semibold leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                        {item.title}
                      </h4>
                      <p className={`text-xs font-mono flex items-center space-x-2 ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                        <span>🕒 {item.time}</span>
                        <span>•</span>
                        <span>👁 {item.views}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CARD 3: Actor of the Week (Haftanın Oyuncusu) */}
          <div className={`lg:col-span-3 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-purple-950/20 border-purple-900/50" : "bg-purple-50/60 border-purple-100 shadow-xs"}`}>
            <div className="space-y-4 text-center">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 block text-left">
                ★ ACTOR OF THE WEEK
              </span>
              <div className="overflow-hidden rounded-xl h-48 w-full mx-auto shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                  alt="Timothée Chalamet" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="space-y-1">
                <h3 className={`text-xl font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Timothée Chalamet</h3>
                <p className="text-xs font-mono text-purple-600 dark:text-purple-400 font-semibold">Actor &amp; Producer</p>
                <p className={`text-xs line-clamp-3 pt-1 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  Rising to fame with Call Me by Your Name, the star has solidified his lead status in Hollywood with Wonka and Dune: Part Two...
                </p>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer">
              Read Biography
            </button>
          </div>

        </div>

        {/* 3. FILM & TV & GAMING SECTION (YENİ DÜZEN: Sol büyük görsel küçültüldü, sağ tarafa yan yana 3 küçük görsel widget olarak eklendi) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 font-serif">
          
          {/* Film & TV Section */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center pb-2 border-b border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Film &amp; TV
                </h2>
              </div>
              <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View all &rarr;</a>
            </div>

            {/* Yan Yana Widget Düzeni: Sol Küçültülmüş Büyük Görsel, Sağ 3 Küçük Haber */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              
              {/* Sol Taraf: Küçültülmüş Büyük Görsel (Col 7) */}
              <div className="sm:col-span-7 group cursor-pointer space-y-2.5">
                <div className={`overflow-hidden rounded-xl h-44 sm:h-52 border relative ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" alt="Loki Season 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2.5 left-2.5 bg-blue-600 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">TV SERIES</span>
                </div>
                <h3 className={`text-base sm:text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Loki Season 2: What to Expect from the Next Chapter
                </h3>
                <p className={`text-xs font-mono flex items-center space-x-2 ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                  <span>🕒 3 min read</span>
                  <span>•</span>
                  <span>👁 1.9M views</span>
                </p>
              </div>

              {/* Sağ Taraf: Alt alta 3 Küçük Haber Widget'ı (Col 5) */}
              <div className={`sm:col-span-5 space-y-3.5 sm:border-l sm:pl-5 ${darkMode ? "border-neutral-800" : "border-gray-100"}`}>
                {[
                  { title: "Fallout Series Gets Official Trailer", time: "2 min read", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=300&q=80" },
                  { title: "The Last of Us Season 2 Updates", time: "3 min read", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" },
                  { title: "Squid Game Season 2 Release Date Set", time: "2 min read", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=300&q=80" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex gap-3 items-center">
                    <img src={item.img} alt={item.title} className="w-16 h-12 object-cover rounded-lg flex-shrink-0" />
                    <div className="space-y-0.5">
                      <h4 className={`text-xs font-semibold leading-tight group-hover:underline line-clamp-2 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className={`text-[10px] font-mono ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>🕒 {item.time}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Gaming Section */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center pb-2 border-b border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Gaming
                </h2>
              </div>
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-2 text-xs text-gray-400">
                  <span>📷</span><span>𝕏</span><span>▶</span><span>🎵</span>
                </div>
              </div>
            </div>

            {/* Yan Yana Widget Düzeni: Sol Küçültülmüş Büyük Görsel, Sağ 3 Küçük Haber */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              
              {/* Sol Taraf: Küçültülmüş Büyük Görsel (Col 7) */}
              <div className="sm:col-span-7 group cursor-pointer space-y-2.5">
                <div className={`overflow-hidden rounded-xl h-44 sm:h-52 border relative ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" alt="PlayStation 5 Pro" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2.5 left-2.5 bg-purple-600 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">GAMING</span>
                </div>
                <h3 className={`text-base sm:text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                  PlayStation 5 Pro: What We Know So Far
                </h3>
                <p className={`text-xs font-mono flex items-center space-x-2 ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                  <span>🕒 3 min read</span>
                  <span>•</span>
                  <span>👁 1.8M views</span>
                </p>
              </div>

              {/* Sağ Taraf: Alt alta 3 Küçük Haber Widget'ı (Col 5) */}
              <div className={`sm:col-span-5 space-y-3.5 sm:border-l sm:pl-5 ${darkMode ? "border-neutral-800" : "border-gray-100"}`}>
                {[
                  { title: "Xbox Games Showcase Highlights", time: "2 min read", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=300&q=80" },
                  { title: "Call of Duty: Modern Warfare III Review", time: "4 min read", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=300&q=80" },
                  { title: "Starfield Gets New Update", time: "3 min read", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=300&q=80" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex gap-3 items-center">
                    <img src={item.img} alt={item.title} className="w-16 h-12 object-cover rounded-lg flex-shrink-0" />
                    <div className="space-y-0.5">
                      <h4 className={`text-xs font-semibold leading-tight group-hover:underline line-clamp-2 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className={`text-[10px] font-mono ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>🕒 {item.time}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* 4. BOTTOM ROW (Arts & Culture, Trends ve Stay in the loop!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-4 font-serif">
          
          {/* Arts & Culture */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center pb-2 border-b border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Arts &amp; Culture
                </h2>
              </div>
              <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View all &rarr;</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              <div className="sm:col-span-7 group cursor-pointer space-y-2.5">
                <div className={`overflow-hidden rounded-xl h-44 sm:h-48 border relative ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80" alt="Van Gogh" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2.5 left-2.5 bg-amber-500 text-black text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">ART</span>
                </div>
                <h3 className={`text-base sm:text-lg font-normal leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Van Gogh&apos;s World Comes to Life in New Exhibit
                </h3>
                <p className={`text-xs font-mono flex items-center space-x-2 ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                  <span>🕒 3 min read</span>
                  <span>•</span>
                  <span>👁 720K views</span>
                </p>
              </div>

              <div className={`sm:col-span-5 space-y-3.5 sm:border-l sm:pl-5 ${darkMode ? "border-neutral-800" : "border-gray-100"}`}>
                {[
                  { title: "Modern Sanat&apos;ta Yeni Dönem Başlıyor", time: "2 min read", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80" },
                  { title: "Sinemanın 100 Yılı: En Etkili Filmler", time: "4 min read", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=300&q=80" },
                  { title: "Müzelerde Bu Ay Sizi Neler Bekliyor?", time: "2 min read", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex gap-3 items-center">
                    <img src={item.img} alt={item.title} className="w-16 h-12 object-cover rounded-lg flex-shrink-0" />
                    <div className="space-y-0.5">
                      <h4 className={`text-xs font-semibold leading-tight group-hover:underline line-clamp-2 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className={`text-[10px] font-mono ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>🕒 {item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trends */}
          <div className={`lg:col-span-3 p-6 rounded-2xl border space-y-6 flex flex-col justify-between relative overflow-hidden ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div>
              <div className="flex justify-between items-center pb-2 border-b border-red-600 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                  <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Trends
                  </h2>
                </div>
                <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View all &rarr;</a>
              </div>

              <div className="relative rounded-xl overflow-hidden h-56 flex flex-col justify-end p-5 text-white shadow-md group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" 
                  alt="Trends Background" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                <div className="relative z-10 space-y-2">
                  <div className="inline-flex items-center space-x-1.5 bg-red-600 text-white px-2.5 py-1 rounded-full text-xs font-bold font-mono">
                    <span>🔥</span>
                    <span>#DunePartTwo</span>
                  </div>
                  <p className="text-xs font-mono text-gray-300">2.4M posts</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['#TheBatman', '#GamingNews', '#HouseOfTheDragon', '#Marvel', '#TimotheeChalamet'].map((tag) => (
                      <span key={tag} className="bg-white/20 backdrop-blur-xs text-white px-2 py-0.5 rounded text-[11px] font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stay in the loop! */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden ${darkMode ? "bg-gradient-to-b from-purple-950/40 to-neutral-900 border-neutral-800" : "bg-gradient-to-b from-red-50/80 to-pink-50/40 border-red-100 shadow-xs"}`}>
            <div className="space-y-3 relative z-10">
              <h3 className={`text-2xl font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>
                Stay in the loop!
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                Get the latest entertainment news delivered to your inbox.
              </p>

              <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="space-y-3 pt-2">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  required 
                  className={`w-full px-4 py-2.5 text-xs rounded-xl border focus:outline-none ${
                    darkMode ? "bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500" : "bg-white border-gray-300 text-gray-900 shadow-2xs"
                  }`}
                />
                <button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-md"
                >
                  Subscribe
                </button>
              </form>
            </div>

            <div className="pt-4 mt-2 relative flex justify-center overflow-hidden">
              <div className="w-32 h-16 bg-gradient-to-r from-gray-400 to-gray-600 rounded-t-full opacity-30 flex items-center justify-center border-t border-white/40">
                <span className="text-xl">🎬</span>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-16 pb-12 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-neutral-300 dark:border-neutral-800">
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Explore</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#imdb" className="hover:text-red-600 transition-colors">IMDB</a></li>
                <li><a href="#movies" className="hover:text-red-600 transition-colors">Movies</a></li>
                <li><a href="#tv-series" className="hover:text-red-600 transition-colors">Tv Series</a></li>
                <li><a href="#tv-shows" className="hover:text-red-600 transition-colors">Tv Shows</a></li>
                <li><a href="#gaming" className="hover:text-red-600 transition-colors">Games</a></li>
                <li><a href="#art-culture" className="hover:text-red-600 transition-colors">Art&amp;Culture</a></li>
                <li><a href="#biographies" className="hover:text-red-600 transition-colors">Biographies</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Trailers</a></li>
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

            <div className={`lg:col-span-2 flex flex-col justify-between p-6 border rounded-xl shadow-2xs space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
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

    </div>
  );
}

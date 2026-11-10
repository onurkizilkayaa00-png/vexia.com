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
  { id: "tr-1", title: "The Batman Sequel Gets Exciting Script Update", tag: "CINEMA", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-2", title: "Gladiator II Trailer Drops With Epic Arena Battles", tag: "BLOCKBUSTER", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-3", title: "Inside the Making of Dune: Part Two FX Secrets", tag: "BEHIND THE SCENES", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" }
];

// Footer: Explore listesi (3 sütuna bölünerek gösterilir)
const exploreLinks = [
  { label: "World", href: "#" },
  { label: "Politics", href: "#" },
  { label: "Tech", href: "#" },
  { label: "Sports", href: "#" },
  { label: "Lifestyle", href: "#" },
  { label: "Art-Culture", href: "#" },
  { label: "Biographies", href: "#" },
  { label: "Economy", href: "#" },
  { label: "Games", href: "#" },
  { label: "Tv-series", href: "#" },
  { label: "Tv-shows", href: "/tvshows" },
  { label: "Poetry", href: "#" },
  { label: "Gastronomy", href: "#" },
  { label: "Travel", href: "#" },
  { label: "The Feed", href: "#" }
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
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* 2. HEADER (ANASAYFA 29EKİM2029 İLE BİREBİR AYNI YAPI) */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b ${
          darkMode ? "bg-[#0a0a0b] border-neutral-800" : "bg-white border-gray-200"
        } ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative pt-4 pb-4 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            
            {/* SOL KISIM */}
            <div className={`flex items-center space-x-5 pr-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
              </div>

              <button type="button" aria-label="Menu" className={`focus:outline-none cursor-pointer p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className={`focus:outline-none cursor-pointer p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <span className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Popular</span>
              <span className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Latest</span>
              <span className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Games</span>
            </div>

            {/* ORTA KISIM: LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 mt-16 sm:mt-25">
              <div
                className={`transition-all duration-300 flex items-center justify-center px-6 py-1 pointer-events-auto ${
                  darkMode ? "bg-[#0a0a0b]" : "bg-white"
                } ${
                  scrollStage === 0
                    ? "h-20 md:h-36 opacity-100"
                    : scrollStage === 1
                    ? "h-10 opacity-50 -translate-y-1"
                    : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                {/* Dark modda kırmızı-beyaz logo, light modda normal logo */}
                <img
                  src={darkMode ? "/kırmızı_beyaz_logo.png" : "/logo.png"}
                  alt="The Vexia Logo"
                  className="h-full w-auto object-contain"
                />
              </div>

              <div
                className={`transition-all duration-300 px-4 pointer-events-auto ${
                  darkMode ? "bg-[#0a0a0b]" : "bg-white"
                } ${
                  scrollStage === 2 ? "h-6 opacity-100 block -mt-11 sm:-mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              {/* Renksiz (tek renk) Dark / Light Mode Butonu */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  /* Güneş ikonu */
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  /* Ay ikonu */
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              <a href="#" className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-20 pb-16 space-y-12">

        {/* 1. TOP NEWS GRID (Gerçek Film ve Ünlü Oyuncu Görselleri + Kırmızı Kategoriler) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href="/article/game-1">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80" alt="Dune Movie Scene" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Denis Villeneuve Reveals Behind-the-Scenes Secrets of Dune: Part Two
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    CINEMA SCOOP
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/actor-1">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Cillian Murphy" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Cillian Murphy Discusses His Iconic Journey to Academy Award Success
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    ACTOR INTERVIEWS
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
            <Link className="block group" href="/article/main-movie">
              <article className="space-y-3 cursor-pointer">
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80" 
                    alt="Oppenheimer Masterpiece" 
                    className="w-full h-[340px] sm:h-[400px] object-cover object-top group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Christopher Nolan and Cillian Murphy Reunite for Historic New Project
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    Hollywood's most acclaimed duo is officially heading back to IMAX cameras.
                  </p>
                  <div>
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-red-600">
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
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80" alt="Florence Pugh" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Florence Pugh Talks About Taking on Powerful Dramatic Roles
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    STAR PROFILES
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="/article/dune-messiah">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" alt="Interstellar Space Epic" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Zendaya &amp; Timothée Chalamet Begin Dune Messiah Prep
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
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

              {/* Movie/Series List */}
              <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                {(imdbTab === 'movies' ? imdbMovies : imdbSeries).map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <span className={`text-base font-bold font-mono w-4 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{item.rank}</span>
                      <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded-md" />
                      <div>
                        <h4 className={`text-[20px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                        <span className={`text-xs ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>★ <strong className={darkMode ? "text-yellow-400" : "text-yellow-600"}>{item.rating}</strong> ({item.year})</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CARD 2: Gündemdekiler (Trending Now) */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div>
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-[4px] h-4 bg-red-600 inline-block -skew-x-12"></span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Trending Now</h3>
                </div>
                <a href="#" className="text-xs font-mono text-red-600 font-bold hover:underline">View all &rarr;</a>
              </div>

              <div className="space-y-4">
                {trendsFeatured.map((item) => (
                  <div key={item.id} className="group cursor-pointer flex gap-4 items-center">
                    <img src={item.img} alt={item.title} className="w-32 h-24 object-cover rounded-xl flex-shrink-0 shadow-sm" />
                    <div className="space-y-1">
                      <h4 className={`text-[20px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                        {item.title}
                      </h4>
                      <p className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">{item.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CARD 3: Actor of the Week */}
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
                <h3 className={`text-[24px] font-normal ${darkMode ? "text-white" : "text-gray-900"}`}>Timothée Chalamet</h3>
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

        {/* KATEGORİ BLOKLARI: 2 dikey görsel + yanında 2 sütun x 4 küçük haber (2 satır) */}
        {[
          {
            key: "film-tv",
            reverse: false,
            big: [
              { tag: "TV SERIES", title: "Loki Season 2: What to Expect from the Next Chapter", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" },
              { tag: "CINEMA", title: "Prestige Cinema Returns to Theaters With Limited IMAX Runs", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "TRAILER", title: "Fallout Series Gets Official Trailer for Upcoming Season", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
              { tag: "PRODUCTION", title: "The Last of Us Season 2 Major Production Updates", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
              { tag: "RELEASE DATE", title: "Squid Game Season 2 Official Release Date Set", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80" },
              { tag: "STREAMING", title: "Streaming Platforms Weigh Weekly Releases Against Binge Drops", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
              { tag: "CASTING", title: "Casting Calls Open for the Next Sci-Fi Franchise Entry", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=400&q=80" },
              { tag: "FESTIVALS", title: "Festival Favorites Head to Wide Release This Month", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" },
              { tag: "BEHIND THE SCENES", title: "Directors Revisit Practical Effects for Big Franchise Films", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
              { tag: "MUSIC", title: "Soundtrack Composers Take Center Stage This Awards Season", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80" }
            ]
          },
          {
            key: "gaming-culture",
            reverse: true,
            big: [
              { tag: "GAMING", title: "PlayStation 5 Pro: What We Know So Far", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" },
              { tag: "ART", title: "Van Gogh's World Comes to Life in New Exhibit", img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "XBOX", title: "Xbox Games Showcase Major Highlights Revealed", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80" },
              { tag: "REVIEW", title: "Call of Duty: Modern Warfare III In-Depth Review", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80" },
              { tag: "UPDATE", title: "Starfield Gets Massive New Gameplay Update Patch", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80" },
              { tag: "SANAT", title: "Modern Sanatta Yepyeni Bir Dönem Başlıyor", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80" },
              { tag: "S\u0130NEMA", title: "Sinemanın 100 Yılı ve Tüm Zamanların En Etkili Filmleri", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=400&q=80" },
              { tag: "M\u00dcZE", title: "Dünya Müzelerinde Bu Ay Sizi Hangi Eserler Bekliyor?", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
              { tag: "ESPORTS", title: "Esports Finals Sell Out Arenas Across Three Continents", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
              { tag: "INDIE", title: "Indie Game Festival Spotlights Hand-Drawn Worlds", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" }
            ]
          }
        ].map((block) => (
          <div key={block.key} className={`grid grid-cols-2 lg:grid-cols-4 gap-6 font-serif pt-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
            {/* 2 dikey büyük görsel */}
            {block.big.map((item, idx) => (
              <Link key={idx} href="#" className={`group block ${block.reverse ? (idx === 0 ? "lg:order-3" : "lg:order-4") : (idx === 0 ? "lg:order-1" : "lg:order-2")}`}>
                <img src={item.img} alt={item.title} className={`w-full h-64 lg:h-[420px] object-cover object-top group-hover:opacity-90 transition-opacity ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`} />
                <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-red-600">{item.tag}</p>
                <h3 className={`mt-2 text-[24px] font-normal leading-[1.25] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
              </Link>
            ))}

            {/* 8 küçük haber: 2 sütun x 4 */}
            {[block.small.slice(0, 4), block.small.slice(4, 8)].map((col, cIdx) => (
              <div key={cIdx} className={`col-span-2 lg:col-span-1 ${block.reverse ? `lg:border-r lg:pr-6 ${cIdx === 0 ? "lg:order-1" : "lg:order-2"}` : `lg:border-l lg:pl-6 ${cIdx === 0 ? "lg:order-3" : "lg:order-4"}`} ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                {col.map((item, idx) => (
                  <Link key={idx} href="#" className={`group flex gap-4 items-center py-4 first:pt-0 last:pb-0 ${idx < col.length - 1 ? `border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}` : ""}`}>
                    <img src={item.img} alt={item.title} className="w-28 h-28 object-cover object-top flex-shrink-0" />
                    <div className="space-y-1.5">
                      <h4 className={`text-[18px] font-normal leading-[1.3] group-hover:underline line-clamp-4 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-red-600">{item.tag}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-4 font-serif">
          {/* Trends (lg:col-span-6) */}
          <div className={`lg:col-span-6 p-6 rounded-2xl border space-y-6 flex flex-col justify-between relative overflow-hidden ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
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

              <div className="relative rounded-2xl overflow-hidden h-56 flex flex-col justify-end p-5 text-white shadow-md group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" 
                  alt="Trends Background" 
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-2xl"></div>
                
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

          {/* Stay in the loop! (lg:col-span-6) */}
          <div className={`lg:col-span-6 p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden ${darkMode ? "bg-gradient-to-b from-purple-950/40 to-neutral-900 border-neutral-800" : "bg-gradient-to-b from-red-50/80 to-pink-50/40 border-red-100 shadow-xs"}`}>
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
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-14 pb-10 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          
          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pb-10 border-b ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}>
            
            {/* EXPLORE (2 sütun, başlık ortalı) */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center">Explore</h4>
              <ul className={`grid grid-flow-col grid-rows-8 grid-cols-2 gap-x-10 gap-y-2.5 w-fit mx-auto text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-red-600 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* WATCH & LISTEN */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shorts Video</a></li>
              </ul>
            </div>

            {/* ABOUT */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Standards</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* FOLLOW */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Tiktok</a></li>
              </ul>
            </div>

            {/* MARKA KARTI (yatay) */}
            <div className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-6 border space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-14 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-3 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-sm font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                </span>
              </div>
            </div>

          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between text-xs font-mono space-y-4 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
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

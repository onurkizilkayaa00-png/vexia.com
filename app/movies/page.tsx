'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// IMDb Top Movies Data
const imdbMoviesList = [
  { id: 1, rank: 1, title: "The Shawshank Redemption", rating: "9.3", year: "1994", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "The Godfather", rating: "9.2", year: "1972", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "Dune: Part Two", rating: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" }
];

// Trending Movies Items
const trendingMovies = [
  { id: "tm-1", title: "The Batman Part II Begins Filming Next Month", tag: "DC STUDIOS", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" },
  { id: "tm-2", title: "Gladiator II IMAX Experience Shatters Records", tag: "BOX OFFICE", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" },
  { id: "tm-3", title: "Inside Christopher Nolan's Next Sci-Fi Epic", tag: "IMAX EXCLUSIVE", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" }
];

export default function MoviesPage() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 30) setScrollStage(0);
      else if (y >= 30 && y < 100) setScrollStage(1);
      else setScrollStage(2);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-[#f9f9fb] text-gray-900"}`}>
      
      {/* 1. TOP BLACK BAR */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* 2. HEADER WITH CENTERED IMDB RANKINGS */}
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
            
            {/* LEFT LOGO */}
            <div className="flex items-center space-x-5 pr-4 py-1 z-10 font-sans">
              <Link href="/" className="flex items-center space-x-2">
                <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
                <img src="/logo-text.png" alt="Vexia Text" className={`h-4 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
              </Link>
            </div>

            {/* CENTERED RED IMDB RANKINGS LINK */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
              <Link href="/imdb" className="text-red-600 font-bold tracking-wider uppercase text-sm sm:text-base hover:opacity-80 transition-opacity">
                IMDb Rankings
              </Link>
            </div>

            {/* RIGHT ACTIONS */}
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
              <Link href="/" className="text-xs font-mono font-bold uppercase hover:text-red-600 transition-colors hidden sm:inline">
                &larr; Home
              </Link>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow Us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header spacer */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-4" />}

      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 space-y-12">

        {/* 1. TOP NEWS GRID (Celebs & Movie Covers) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href="#">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xl ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80" alt="Dune Messiah Scene" className="w-full h-44 object-cover rounded-xl group-hover:opacity-90 transition-opacity" />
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

            <Link className="block group" href="#">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xl ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Cillian Murphy" className="w-full h-44 object-cover rounded-xl group-hover:opacity-90 transition-opacity" />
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
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4">
            <Link className="block group" href="#">
              <article className="space-y-3 cursor-pointer">
                <div className={`overflow-hidden rounded-xl relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80" 
                    alt="Oppenheimer Masterpiece" 
                    className="w-full h-[340px] sm:h-[400px] object-cover rounded-xl group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10 rounded-xl"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Christopher Nolan and Cillian Murphy Reunite for Historic New IMAX Film
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    Hollywood's most acclaimed duo is officially heading back to IMAX cameras this autumn.
                  </p>
                  <div>
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-red-600">
                      FEATURED MOVIE COVER STORY
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            <Link className="block group" href="#">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xl ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80" alt="Florence Pugh" className="w-full h-44 object-cover rounded-xl group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Florence Pugh Talks About Taking on Powerful Dramatic Cinema Roles
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    STAR PROFILES
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="#">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xl ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" alt="Interstellar Space Epic" className="w-full h-44 object-cover rounded-xl group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Zendaya &amp; Timothée Chalamet Begin Preparation for Dune Messiah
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

        {/* 2. TOP 3 CARDS ROW (IMDB TOP 5 MOVIES + TRENDING MOVIES + ACTOR OF THE WEEK) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-serif">
          
          {/* CARD 1: IMDb Top 5 List (Only Movies) */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800">
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-400 text-black text-xs font-black px-1.5 py-0.5 rounded">IMDb</span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Top Movies</h3>
                </div>
                <Link href="/imdb" className="text-xs font-mono text-red-600 font-bold hover:underline">View All &rarr;</Link>
              </div>

              <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                {imdbMoviesList.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <span className={`text-base font-bold font-mono w-4 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{item.rank}</span>
                      <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded-md" />
                      <div>
                        <h4 className={`text-[18px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                        <span className={`text-xs ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>★ <strong className={darkMode ? "text-yellow-400" : "text-yellow-600"}>{item.rating}</strong> ({item.year})</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CARD 2: Trending Movies */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div>
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-[4px] h-4 bg-red-600 inline-block -skew-x-12"></span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Trending Movies</h3>
                </div>
                <a href="#" className="text-xs font-mono text-red-600 font-bold hover:underline">View All &rarr;</a>
              </div>

              <div className="space-y-4">
                {trendingMovies.map((item) => (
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

        {/* 3. BLOCKBUSTER & HOLLYWOOD STARS SECTION (Entertainment Stili) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 font-serif">
          
          {/* Blockbuster Cinema Section */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center pb-2 border-b border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Blockbuster Cinema
                </h2>
              </div>
              <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View All &rarr;</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              {/* Sol: Büyük Görsel */}
              <div className="sm:col-span-7 group cursor-pointer space-y-2.5">
                <div className={`overflow-hidden rounded-xl h-44 sm:h-56 border relative ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" alt="Blockbuster Sci-Fi" className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2.5 left-2.5 bg-blue-600 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">IMAX EXCLUSIVE</span>
                </div>
                <h3 className={`text-[24px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Interstellar 10th Anniversary Re-Release Sets Box Office Records
                </h3>
              </div>

              {/* Sağ: 3 Satır, Üst Hizalı Başlıklar */}
              <div className={`sm:col-span-5 space-y-4 sm:border-l sm:pl-5 ${darkMode ? "border-neutral-800" : "border-gray-100"}`}>
                {[
                  { title: "Marvel Studios Unveils Phase 6 Production Schedule Details", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=300&q=80" },
                  { title: "Avatar 3 Visual Effects Break New Technical Ground", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" },
                  { title: "The Dark Knight Returns to Select Theaters Worldwide", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=300&q=80" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex gap-3.5 items-start">
                    <img src={item.img} alt={item.title} className="w-24 h-18 object-cover rounded-xl flex-shrink-0 shadow-xs" />
                    <h4 className={`text-[13px] font-normal leading-[1.3] group-hover:underline line-clamp-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hollywood & Stars Section */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center pb-2 border-b border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Hollywood &amp; Stars
                </h2>
              </div>
              <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View All &rarr;</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              {/* Sol: Büyük Görsel */}
              <div className="sm:col-span-7 group cursor-pointer space-y-2.5">
                <div className={`overflow-hidden rounded-xl h-44 sm:h-56 border relative ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" alt="Hollywood Stars" className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2.5 left-2.5 bg-purple-600 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">INTERVIEW</span>
                </div>
                <h3 className={`text-[24px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Inside the Academy Awards: How Actors Prepare for Pitch-Perfect Performances
                </h3>
              </div>

              {/* Sağ: 3 Satır, Üst Hizalı Başlıklar */}
              <div className={`sm:col-span-5 space-y-4 sm:border-l sm:pl-5 ${darkMode ? "border-neutral-800" : "border-gray-100"}`}>
                {[
                  { title: "Margot Robbie Announces Production on Original Movie Drama", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=300&q=80" },
                  { title: "Leonardo DiCaprio Joins Paul Thomas Anderson Cast", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=300&q=80" },
                  { title: "Zendaya Reflects on Challenging Roles and Future Ambitions", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=300&q=80" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex gap-3.5 items-start">
                    <img src={item.img} alt={item.title} className="w-24 h-18 object-cover rounded-xl flex-shrink-0 shadow-xs" />
                    <h4 className={`text-[13px] font-normal leading-[1.3] group-hover:underline line-clamp-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* 4. BOTTOM ROW (Indie & Art House, Movie Trends, Stay in the Loop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-4 font-serif">
          
          {/* Indie & Art House (lg:col-span-6) */}
          <div className={`lg:col-span-6 p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center pb-2 border-b border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Indie &amp; Art House
                </h2>
              </div>
              <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View All &rarr;</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-7 group cursor-pointer space-y-2.5">
                <div className={`overflow-hidden rounded-xl h-44 sm:h-56 border relative ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80" alt="Cannes Film Festival" className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2.5 left-2.5 bg-amber-500 text-black text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">FESTIVAL WINNER</span>
                </div>
                <h3 className={`text-[24px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Cannes Film Festival Announces Groundbreaking Independent Selection
                </h3>
              </div>

              <div className={`sm:col-span-5 space-y-4 sm:border-l sm:pl-5 ${darkMode ? "border-neutral-800" : "border-gray-100"}`}>
                {[
                  { title: "A24 Announces New Psychological Thriller Directed by Rising Talent", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80" },
                  { title: "100 Years of World Cinema: Most Influential Independent Releases", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=300&q=80" },
                  { title: "Sundance Film Festival Audience Choice Winners Revealed", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex gap-3.5 items-start">
                    <img src={item.img} alt={item.title} className="w-24 h-18 object-cover rounded-xl flex-shrink-0 shadow-xs" />
                    <h4 className={`text-[13px] font-normal leading-[1.3] group-hover:underline line-clamp-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Movie Trends (lg:col-span-3) */}
          <div className={`lg:col-span-3 p-6 rounded-2xl border space-y-6 flex flex-col justify-between relative overflow-hidden ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div>
              <div className="flex justify-between items-center pb-2 border-b border-red-600 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block -skew-x-12"></span>
                  <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Movie Trends
                  </h2>
                </div>
                <a href="#" className={`text-xs font-mono font-bold uppercase ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>View All &rarr;</a>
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
                    <span>#OppenheimerIMAX</span>
                  </div>
                  <p className="text-xs font-mono text-gray-300">3.1M posts</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['#TheBatman2', '#DuneMessiah', '#CillianMurphy', '#Oscar2027'].map((tag) => (
                      <span key={tag} className="bg-white/20 backdrop-blur-xs text-white px-2 py-0.5 rounded text-[11px] font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stay in the Loop! (lg:col-span-3 - Slim) */}
          <div className={`lg:col-span-3 p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden ${darkMode ? "bg-gradient-to-b from-purple-950/40 to-neutral-900 border-neutral-800" : "bg-gradient-to-b from-red-50/80 to-pink-50/40 border-red-100 shadow-xs"}`}>
            <div className="space-y-3 relative z-10">
              <h3 className={`text-2xl font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>
                Stay in the loop!
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                Get the latest movie releases, actor interviews &amp; cinema news in your inbox.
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
                <li><Link href="/imdb" className="hover:text-red-600 transition-colors">IMDb Rankings</Link></li>
                <li><Link href="/movies" className="hover:text-red-600 transition-colors">Movies</Link></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Tv Series</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Games</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Art &amp; Culture</a></li>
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
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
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

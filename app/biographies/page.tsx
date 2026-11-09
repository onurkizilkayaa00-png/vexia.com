'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

// Video veritabanı (Shorts videoları - Biografi / Portre odaklı)
const videoExplainers = [
  {
    id: 1,
    title: "Behind the Lens: How Iconic Actors Prepare for Complex Roles",
    duration: "02:29",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    badge: "ACTING",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "The Visionary Minds: Directing Styles That Changed Cinema Forever",
    duration: "02:42",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    badge: "DIRECTOR",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "Voice Legends: The Untold Stories Behind Legendary Singers",
    duration: "02:36",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    badge: "MUSIC",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "From Pitch to Glory: The Hardest Training Routines of World-Class Athletes",
    duration: "02:14",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    badge: "SPORTS",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "Talk Show Giants: Evolution of Late-Night Interviews",
    duration: "02:43",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    badge: "HOST",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    title: "Artistic Pioneers Who Defied Conventional Standards",
    duration: "03:10",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    badge: "LEGACY",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

// Biografi verileri (Görseldeki tasarımı birebir yansıtacak şekilde)
const biographiesData = [
  { id: 1, name: "Adam Driver", profession: "Actor", birthYear: "1983", country: "USA", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Amber Heard", profession: "Actor", birthYear: "1986", country: "USA", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Al Pacino", profession: "Actor", birthYear: "1940", country: "USA", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Audrey Hepburn", profession: "Actor", birthYear: "1929", country: "Belgium", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" },
  { id: 5, name: "Brad Pitt", profession: "Actor", birthYear: "1963", country: "USA", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80" },
  { id: 6, name: "Beyoncé", profession: "Singer", birthYear: "1981", country: "USA", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" },
  { id: 7, name: "Cristiano Ronaldo", profession: "Athlete", birthYear: "1985", country: "Portugal", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" },
  { id: 8, name: "Cem Yılmaz", profession: "Actor / Comedian", birthYear: "1973", country: "Turkey", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80" },
  { id: 9, name: "Cate Blanchett", profession: "Actor", birthYear: "1969", country: "Australia", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" },
  { id: 10, name: "Christopher Nolan", profession: "Director", birthYear: "1970", country: "United Kingdom", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
  { id: 11, name: "Dua Lipa", profession: "Singer", birthYear: "1995", country: "United Kingdom", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { id: 12, name: "Serena Williams", profession: "Athlete", birthYear: "1981", country: "USA", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80" }
];

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function BiographyPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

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

  // Filtreleme mantığı
  const filteredBiographies = biographiesData.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.profession.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesLetter = !selectedLetter || item.name.toUpperCase().startsWith(selectedLetter);
    return matchesCategory && matchesLetter;
  });

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. ÜST SİYAH ŞERİT */}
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
            
            {/* SOL KISIM: LOGO */}
            <div className={`flex items-center space-x-2 pr-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <Link href="/" className="flex items-center space-x-2">
                <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
                <img src="/logo-text.png" alt="Vexia Text" className={`h-4 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
              </Link>
            </div>

            {/* SAĞ KISIM: DARK MODE, ARAMA, MENÜ, HOME VE FOLLOW US */}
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

              <button type="button" aria-label="Search" className={`focus:outline-none cursor-pointer p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button type="button" aria-label="Menu" className={`focus:outline-none cursor-pointer p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <Link href="/" className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Home</Link>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[50px]" /> : <div className="h-2" />}

      <main className="max-w-7xl mx-auto px-4 pt-4 pb-16 space-y-12">

        {/* SHORTS VIDEO SECTION */}
        <section className="pt-2 border-t border-gray-300 space-y-6">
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
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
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
                  className={`flex-none w-[150px] h-[240px] sm:w-[240px] sm:h-[380px] relative rounded-lg overflow-hidden group/card cursor-pointer shadow-sm border border-gray-200 ${video.bg}`}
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
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* BIANCA / FİLTRELEME VE KATEGORİ ÇUBUĞU (Görseldeki Üst Kısım) */}
        <section className="space-y-6 pt-4">
          {/* Kategoriler */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            {[
              { label: 'All', icon: '★' },
              { label: 'Actor', icon: '🎬' },
              { label: 'Singer', icon: '🎵' },
              { label: 'Athlete', icon: '🏆' },
              { label: 'Director', icon: '🎥' },
              { label: 'Host', icon: '🎤' },
              { label: 'Other', icon: '⋯' }
            ].map((cat) => {
              const isActive = selectedCategory === cat.label || (cat.label === 'All' && selectedCategory === 'All');
              return (
                <button
                  key={cat.label}
                  onClick={() => { setSelectedCategory(cat.label); setCurrentPage(1); }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
                    isActive
                      ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-md"
                      : darkMode ? "bg-neutral-900 text-neutral-300 border-neutral-800 hover:bg-neutral-800" : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Alfabetik Sıralama Barı */}
          <div className="flex items-center justify-between overflow-x-auto py-3 px-2 rounded-xl border border-gray-200 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-900/50 scrollbar-none">
            <button
              onClick={() => { setSelectedLetter(null); setCurrentPage(1); }}
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer flex-shrink-0 mx-1 ${
                selectedLetter === null ? "bg-red-600 text-white shadow-sm" : darkMode ? "text-neutral-400 hover:bg-neutral-800" : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              ◀
            </button>
            {alphabet.map((letter) => {
              const isSelected = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => { setSelectedLetter(isSelected ? null : letter); setCurrentPage(1); }}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono transition-all cursor-pointer flex-shrink-0 mx-0.5 ${
                    isSelected
                      ? "bg-red-600 text-white shadow-sm scale-110"
                      : darkMode ? "text-neutral-300 hover:bg-neutral-800 hover:text-white" : "text-gray-700 hover:bg-gray-200 hover:text-black"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </section>

        {/* BİOGRAFİ KARTLARI GRİDİ (4 Sütunlu Kart Yapısı) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBiographies.length > 0 ? (
            filteredBiographies.map((person) => (
              <div 
                key={person.id}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between ${
                  darkMode ? "bg-neutral-900/70 border-neutral-800" : "bg-white border-gray-200 shadow-xs"
                }`}
              >
                {/* Kart Görseli */}
                <div className="relative h-72 w-full overflow-hidden bg-gray-100 dark:bg-neutral-800">
                  <img 
                    src={person.img} 
                    alt={person.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white text-xs font-mono font-bold tracking-wider uppercase bg-red-600 px-2 py-0.5 rounded">
                      {person.profession}
                    </span>
                  </div>
                </div>

                {/* Kart Bilgi İçeriği */}
                <div className="p-5 space-y-4 flex flex-col justify-between flex-grow">
                  <div className="space-y-2">
                    <h3 className={`text-xl font-bold font-sans tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {person.name}
                    </h3>
                    
                    <div className="space-y-1.5 pt-1 text-xs font-mono text-gray-500 dark:text-neutral-400">
                      <div className="flex items-center space-x-2">
                        <span>🎬</span>
                        <span>{person.profession}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span>📅</span>
                        <span>Born: {person.birthYear}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span>📍</span>
                        <span>{person.country}</span>
                      </div>
                    </div>
                  </div>

                  {/* Detay Butonu */}
                  <div className="pt-2 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider group-hover:underline">
                      View Profile
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center space-y-3">
              <p className="text-lg font-mono text-gray-500 dark:text-neutral-400">No biographies found matching your filter.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSelectedLetter(null); }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* SAYFALAMA (PAGINATION) */}
        <div className="flex items-center justify-center space-x-2 pt-8">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-800 flex items-center justify-center text-sm font-bold hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors cursor-pointer"
          >
            ❮
          </button>
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`w-10 h-10 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                currentPage === num
                  ? "bg-black text-white dark:bg-white dark:text-black shadow-md"
                  : "border border-gray-300 dark:border-neutral-800 hover:border-red-600"
              }`}
            >
              {num}
            </button>
          ))}
          <span className="px-2 text-gray-400">...</span>
          <button 
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-800 flex items-center justify-center text-sm font-bold hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors cursor-pointer"
          >
            ❯
          </button>
        </div>

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-16 pb-12 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-neutral-300 dark:border-neutral-800">
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Explore</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><Link href="/movies" className="hover:text-red-600 transition-colors">Movies</Link></li>
                <li><Link href="/tvshows" className="hover:text-red-600 transition-colors">TV Shows</Link></li>
                <li><Link href="/biography" className="hover:text-red-600 transition-colors">Biography</Link></li>
                <li><Link href="/games" className="hover:text-red-600 transition-colors">Games</Link></li>
                <li><Link href="/art-culture" className="hover:text-red-600 transition-colors">Art &amp; Culture</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Profiles</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Actors</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Directors</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Athletes</a></li>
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
                  &ldquo;Your ultimate destination for biographies, cinema, gaming, and entertainment culture.&rdquo;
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

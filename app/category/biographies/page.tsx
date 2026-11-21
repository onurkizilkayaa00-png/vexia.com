'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// Ortak menü / footer linkleri ve arama adresi (diğer kategori sayfalarıyla aynı kaynak)
// Bu dosya: app/category/biographies/page.tsx
import { categories, siteLinks, socialLinks } from '../[slug]/categoryData';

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
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Header (ortak kategori sayfasıyla aynı)
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);

  // "Follow us" menüsü dışarı tıklanınca kapansın
  useEffect(() => {
    if (!followOpen) return;
    const onDown = (e: MouseEvent) => {
      if (followRef.current && !followRef.current.contains(e.target as Node)) setFollowOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [followOpen]);

  // Header'daki arama: yazılan her kelime /search?q=... sayfasına gider
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setQuery('');
    router.push(`${siteLinks.search}?q=${encodeURIComponent(q)}`);
  };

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
            <div className={`flex items-center pl-0.5 md:pl-0 md:space-x-5 pr-4 py-1 ${menuOpen ? "z-30" : "z-10"} font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <Link href="/" className="block">
                  <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
                </Link>
              </div>

              {/* Menü: masaüstünde hover, mobilde tıklama */}
              <div
                className="relative"
                onMouseEnter={() => {
                  if (window.innerWidth >= 768) {
                    clearTimeout(closeTimerRef.current);
                    setMenuOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (window.innerWidth >= 768) {
                    closeTimerRef.current = setTimeout(() => {
                      setMenuOpen(false);
                    }, 150);
                  }
                }}
              >
                <button
                  type="button"
                  aria-label="Menu"
                  onClick={() => {
                    if (window.innerWidth < 768) setMenuOpen(!menuOpen);
                  }}
                  className={`focus:outline-none cursor-pointer flex items-center justify-center w-5 h-5 md:w-auto md:h-auto p-0 md:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                {menuOpen && (
                  <div
                    className={`absolute left-0 top-full mt-2 z-50 border shadow-2xl rounded-md p-5 w-[340px] sm:w-[300px] md:w-[280px] lg:w-[320px] xl:w-[470px] grid grid-cols-2 xl:grid-cols-3 gap-x-2 gap-y-0.5 font-serif text-sm ${darkMode ? "bg-[#0a0a0b] border-neutral-800 text-white" : "bg-white border-gray-200 text-gray-900"}`}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 768) {
                        clearTimeout(closeTimerRef.current);
                        setMenuOpen(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.innerWidth >= 768) {
                        closeTimerRef.current = setTimeout(() => {
                          setMenuOpen(false);
                        }, 150);
                      }
                    }}
                  >
                    {categories.map((c) => (
                      <Link
                        key={c.label}
                        href={c.href}
                        onClick={() => setMenuOpen(false)}
                        className="hover:text-red-600 transition-colors py-1.5 px-1.5 block font-serif text-sm"
                        {...(c.href.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <button type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)} className={`focus:outline-none cursor-pointer flex items-center justify-center w-5 h-5 md:w-auto md:h-auto p-0 md:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {searchOpen && (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    autoFocus
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Escape') { setSearchOpen(false); setQuery(''); } }}
                    placeholder="Search..."
                    aria-label="Search The Vexia"
                    className={`w-28 sm:w-36 md:w-44 text-[13px] bg-transparent border-b outline-none py-0.5 ${darkMode ? "border-neutral-600 text-gray-200 placeholder-neutral-500" : "border-gray-400 text-gray-900 placeholder-gray-400"}`}
                  />
                </form>
              )}


              {/* Dark mode (mobil: solda, arama ikonunun yanında) */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`md:hidden w-5 h-5 p-0 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              {!searchOpen && <Link href={siteLinks.popular} className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Popular</Link>}
              {!searchOpen && <Link href={siteLinks.latest} className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Latest</Link>}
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
                <Link href="/" className="block h-full">
                  <img
                    src={darkMode ? "/kırmızı_beyaz_logo.png" : "/logo.png"}
                    alt="The Vexia Logo"
                    className="h-full w-auto object-contain"
                  />
                </Link>
              </div>

              <div
                className={`transition-all duration-300 px-4 pointer-events-auto ${
                  darkMode ? "bg-[#0a0a0b]" : "bg-white"
                } ${
                  scrollStage === 2 ? "h-6 opacity-100 block -mt-11 sm:-mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <Link href="/" className="block h-full">
                  <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
                </Link>
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 hidden md:flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              <Link href={siteLinks.signIn} className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Sign In</Link>
              <div ref={followRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={followOpen}
                  onClick={() => setFollowOpen((v) => !v)}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xs cursor-pointer"
                >
                  Follow us
                </button>
                {followOpen && (
                  <div className={`absolute right-0 top-full mt-2 z-50 w-44 border shadow-2xl rounded-md py-2 font-sans text-sm ${darkMode ? "bg-[#0a0a0b] border-neutral-800 text-white" : "bg-white border-gray-200 text-gray-900"}`}>
                    {socialLinks.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setFollowOpen(false)}
                        className="block px-4 py-2 hover:text-red-600 transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16 space-y-8">

        {/* BIANCA / FİLTRELEME VE KATEGORİ ÇUBUĞU */}
        <section className="space-y-6">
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
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-14 pb-10 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          
          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pb-10 border-b ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}>
            
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center">Explore</h4>
              <ul className={`grid grid-flow-col grid-rows-10 grid-cols-2 gap-x-10 gap-y-2.5 w-fit mx-auto text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {categories.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="hover:text-red-600 transition-colors"
                      {...(link.href.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">Shorts Video</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><Link href={siteLinks.about} className="hover:text-red-600 transition-colors">About Us</Link></li>
                <li><Link href={siteLinks.editorial} className="hover:text-red-600 transition-colors">Editorial Standards</Link></li>
                <li><Link href={siteLinks.contact} className="hover:text-red-600 transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>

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
              <span>&copy; {new Date().getFullYear()} The VEXIA Biographies Group. All Rights Reserved.</span>
            </div>

            <div className="flex space-x-6 text-xs font-bold">
              <Link href={siteLinks.privacy} className="hover:text-red-600 transition-colors">Privacy Policy</Link>
              <Link href={siteLinks.terms} className="hover:text-red-600 transition-colors">Terms of Service</Link>
              <Link href={siteLinks.cookies} className="hover:text-red-600 transition-colors">Cookie Preferences</Link>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

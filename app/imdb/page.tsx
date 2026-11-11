'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

type Item = {
  id: number;
  rank: number;
  title: string;
  rating: string;
  year: string;
  img: string;
  summary: string;
};

type BaseItem = { title: string; year: string; img: string; summary: string };

// Taban listeden 100 film / dizi üretir
const generateFullList = (baseList: BaseItem[], type: 'Movie' | 'Series'): Item[] => {
  const fullList: Item[] = [];
  for (let i = 1; i <= 100; i++) {
    const baseItem = baseList[(i - 1) % baseList.length];
    fullList.push({
      id: i,
      rank: i,
      title: `${baseItem.title}${i > baseList.length ? ` (${type} Vol. ${Math.ceil(i / baseList.length)})` : ''}`,
      rating: Math.max(7.0, 9.5 - i * 0.02).toFixed(1),
      year: baseItem.year,
      img: baseItem.img,
      summary: baseItem.summary,
    });
  }
  return fullList;
};

const baseMovies: BaseItem[] = [
  { title: 'The Shawshank Redemption', year: '1994', img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80', summary: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption.' },
  { title: 'The Godfather', year: '1972', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=200&q=80', summary: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.' },
  { title: 'The Dark Knight', year: '2008', img: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80', summary: 'When the menace known as the Joker wreaks havoc, Batman must accept one more psychological test.' },
  { title: 'Oppenheimer', year: '2023', img: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80', summary: 'The story of American scientist J. Robert Oppenheimer and the atomic bomb development.' },
  { title: 'Pulp Fiction', year: '1994', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=200&q=80', summary: 'The lives of two mob hitmen, a boxer, and a gangster intertwine in tales of violence.' },
];

const baseSeries: BaseItem[] = [
  { title: 'Breaking Bad', year: '2008-2013', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80', summary: 'A chemistry teacher diagnosed with cancer turns to manufacturing methamphetamine.' },
  { title: 'Band of Brothers', year: '2001', img: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80', summary: "The story of the U.S. Army's 101st Airborne Division and their mission in World War II." },
  { title: 'Chernobyl', year: '2019', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80', summary: 'A Soviet nuclear plant sees a massive explosion, releasing radioactive material.' },
  { title: 'The Wire', year: '2002-2008', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80', summary: 'The Baltimore drug scene seen through the eyes of drug dealers and law enforcement.' },
  { title: 'Game of Thrones', year: '2011-2019', img: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=200&q=80', summary: 'Nine noble families fight for control over the lands of Westeros.' },
];

const fullImdbMovies = generateFullList(baseMovies, 'Movie');
const fullImdbSeries = generateFullList(baseSeries, 'Series');

// Footer: Explore listesi (3 sütuna bölünerek gösterilir)
const exploreLinks = [
  { label: 'World', href: '#' },
  { label: 'Politics', href: '#' },
  { label: 'Tech', href: '#' },
  { label: 'Sports', href: '#' },
  { label: 'Lifestyle', href: '#' },
  { label: 'Art-Culture', href: '#' },
  { label: 'Biographies', href: '#' },
  { label: 'Economy', href: '#' },
  { label: 'Games', href: '#' },
  { label: 'Tv-series', href: '#' },
  { label: 'Tv-shows', href: '/tvshows' },
  { label: 'Poetry', href: '#' },
  { label: 'Gastronomy', href: '#' },
  { label: 'Travel', href: '#' },
  { label: 'AI', href: '#' },
  { label: 'Human-Stories', href: '#' },
  { label: 'Movies', href: '#' },
  { label: 'Poems', href: '#' },
  { label: 'Poets', href: '#' },
  { label: 'The Feed', href: '#' },
];

/* ---------- Küçük ikonlar ---------- */

const ChevronRight = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ClapperIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" aria-hidden="true">
    <path d="M3 9h18v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path d="M3.4 4.6l16.1-1.6.5 4.2-16.2 1.6-.4-4.2z" />
    <path d="M7.5 3.7l2.6 3.7M12 3.3l2.6 3.7M16.5 2.8l2.6 3.7" stroke="#fff" strokeWidth="1.4" className="dark:stroke-black" />
  </svg>
);

const TvIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
    <rect x="2.5" y="3.5" width="19" height="13" rx="2" fill="currentColor" stroke="none" />
    <path d="M8 21h8M12 16.5V21" />
  </svg>
);

/* ---------- Tek satır ---------- */

function RankingRow({ item, darkMode, last }: { item: Item; darkMode: boolean; last: boolean }) {
  return (
    <li
      className={`group flex items-center gap-4 py-4 cursor-pointer ${
        last ? '' : darkMode ? 'border-b border-neutral-800' : 'border-b border-gray-100'
      }`}
    >
      <span className="w-8 shrink-0 text-center text-2xl font-medium tabular-nums">{item.rank}</span>

      <img
        src={item.img}
        alt={item.title}
        loading="lazy"
        className="w-[54px] h-[58px] shrink-0 rounded-xl object-cover shadow-sm"
      />

      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold leading-snug">{item.title}</h3>
        <p className={`mt-0.5 text-[11.5px] leading-snug line-clamp-2 ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>
          {item.summary}
        </p>
      </div>

      <span
        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
          darkMode ? 'bg-yellow-400/10 text-yellow-400' : 'bg-amber-50 text-amber-700'
        }`}
      >
        <span className="text-amber-500"><StarIcon /></span>
        {item.rating}
      </span>

      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${darkMode ? 'text-neutral-500' : 'text-gray-400'}`} />
    </li>
  );
}

/* ---------- Kart ---------- */

function RankingCard({
  title,
  countLabel,
  icon,
  items,
  darkMode,
}: {
  title: string;
  countLabel: string;
  icon: React.ReactNode;
  items: Item[];
  darkMode: boolean;
}) {
  return (
    <section
      className={`rounded-2xl border px-6 pt-6 pb-3 ${
        darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-gray-200 shadow-sm'
      }`}
    >
      <div className={`flex items-center justify-between pb-4 border-b ${darkMode ? 'border-neutral-800' : 'border-gray-200'}`}>
        <div className="flex items-center gap-3">
          {icon}
          <h2 className="text-xl font-bold tracking-tight">{title}</h2>
        </div>
        <span className={`text-xs font-medium ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>{countLabel}</span>
      </div>

      <ul>
        {items.map((item, idx) => (
          <RankingRow key={item.id} item={item} darkMode={darkMode} last={idx === items.length - 1} />
        ))}
      </ul>
    </section>
  );
}

/* ---------- Sayfa ---------- */

export default function ImdbFullListPage() {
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? 'dark bg-[#0a0a0b] text-[#f3f1ee]' : 'bg-white text-gray-900'}`}>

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
            <div className={`flex items-center space-x-0.5 sm:space-x-5 pr-1 sm:pr-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-1.5 sm:mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
              </div>

              <button type="button" aria-label="Menu" className={`focus:outline-none cursor-pointer p-0.5 sm:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className={`focus:outline-none cursor-pointer p-0.5 sm:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Mobil: dark mode butonu arama butonunun yanında */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`sm:hidden p-0.5 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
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
                <img
                  src={darkMode ? "/kırmızı_beyaz_logo.png" : "/logo.png"}
                  alt="The Vexia Logo"
                  className="h-full w-auto object-contain"
                />
              </div>

              <div
                className={`transition-all duration-300 px-0 sm:px-4 pointer-events-auto ${
                  darkMode ? "sm:bg-[#0a0a0b]" : "sm:bg-white"
                } ${
                  scrollStage === 2 ? "h-3.5 sm:h-6 opacity-100 block -mt-10 sm:-mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-1 sm:pl-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 hidden sm:flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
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

              <a href="#" className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16">
        {/* Başlık alanı */}
        <div className="text-center mb-10">
          <div className="relative flex items-center justify-center mb-5 max-w-3xl mx-auto">
            <span className={`absolute left-0 right-0 top-1/2 h-px ${darkMode ? 'bg-neutral-800' : 'bg-gray-200'}`}></span>
            <span className={`relative rounded-md bg-[#f5c518] px-3 py-1 text-sm font-black tracking-tight text-black ring-8 ${darkMode ? 'ring-[#0a0a0b]' : 'ring-white'}`}>
              IMDb
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">IMDB Rankings</h1>
          <p className={`mt-2 text-sm ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>
            The most popular movies and TV series, ranked by IMDb.
          </p>
        </div>

        {/* 100 FİLM + 100 DİZİ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <RankingCard
            title="Top 100 Movies"
            countLabel="100 titles"
            icon={<ClapperIcon />}
            items={fullImdbMovies}
            darkMode={darkMode}
          />
          <RankingCard
            title="Top 100 TV Series"
            countLabel="100 titles"
            icon={<TvIcon />}
            items={fullImdbSeries}
            darkMode={darkMode}
          />
        </div>
      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-10 md:pt-14 pb-8 md:pb-10 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-6 md:space-y-10">

          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-6 md:gap-x-8 gap-y-7 md:gap-y-10 pb-6 md:pb-10 border-b ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}>

            {/* EXPLORE */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600 md:text-center">Explore</h4>
              <ul className={`grid grid-cols-3 gap-x-4 gap-y-2 md:grid-flow-col md:grid-rows-10 md:grid-cols-2 md:gap-x-10 md:gap-y-2.5 md:w-fit md:mx-auto text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-red-600 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* WATCH & LISTEN */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2 md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shorts Video</a></li>
              </ul>
            </div>

            {/* ABOUT */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2 md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Standards</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* FOLLOW */}
            <div className="col-span-2 md:col-span-1 space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Tiktok</a></li>
              </ul>
            </div>

            {/* MARKA KARTI */}
            <div className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-4 md:p-6 border space-y-3 md:space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-10 md:w-14 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-3 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-[13px] md:text-sm text-center md:text-left font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`block text-center md:text-left text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                </span>
              </div>
            </div>

          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between text-[11px] md:text-xs font-mono space-y-3 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
            <div className="flex items-center space-x-2 md:space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-4 md:h-5 w-auto opacity-90" />
              <span className="text-left">&copy; {new Date().getFullYear()} The VEXIA Entertainment Group. All Rights Reserved.</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:gap-x-6 text-[11px] md:text-xs font-bold">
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

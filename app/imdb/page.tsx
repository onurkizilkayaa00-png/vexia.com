'use client';

import React, { useState } from 'react';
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

const PREVIEW_COUNT = 8;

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
  seeAllLabel,
  icon,
  items,
  expanded,
  onToggle,
  darkMode,
}: {
  title: string;
  seeAllLabel: string;
  icon: React.ReactNode;
  items: Item[];
  expanded: boolean;
  onToggle: () => void;
  darkMode: boolean;
}) {
  const visible = expanded ? items : items.slice(0, PREVIEW_COUNT);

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
        <button
          onClick={onToggle}
          className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer transition-colors ${
            darkMode ? 'text-neutral-300 hover:text-white' : 'text-gray-800 hover:text-black'
          }`}
        >
          {expanded ? 'Show Less' : seeAllLabel}
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${expanded ? '-rotate-90' : ''}`} />
        </button>
      </div>

      <ul>
        {visible.map((item, idx) => (
          <RankingRow key={item.id} item={item} darkMode={darkMode} last={idx === visible.length - 1} />
        ))}
      </ul>
    </section>
  );
}

/* ---------- Sayfa ---------- */

export default function ImdbFullListPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [showAllMovies, setShowAllMovies] = useState(false);
  const [showAllSeries, setShowAllSeries] = useState(false);

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${
        darkMode ? 'dark bg-[#0a0a0b] text-[#f3f1ee]' : 'bg-[#f7f7f9] text-gray-900'
      }`}
    >
      {/* Üst ince çubuk */}
      <div className="w-full bg-black h-[3px] fixed top-0 left-0 z-50"></div>

      {/* Header */}
      <header
        className={`w-full border-b backdrop-blur-md py-4 sticky top-[3px] z-40 ${
          darkMode ? 'bg-[#0a0a0b]/90 border-neutral-800' : 'bg-white/90 border-gray-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
            <img
              src="/logo-text.png"
              alt="Vexia Text"
              className={`h-4 w-auto object-contain ${darkMode ? 'brightness-200 invert' : 'brightness-0'}`}
            />
          </Link>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
              className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                darkMode ? 'border-neutral-700 bg-neutral-900 text-yellow-400' : 'border-gray-300 bg-gray-50 text-gray-700'
              }`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Link href="/" className="text-xs font-medium hover:text-red-600 transition-colors hidden sm:inline">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-10 pb-16">
        {/* Başlık alanı */}
        <div className="text-center mb-10">
          <div className="relative flex items-center justify-center mb-5">
            <span className={`absolute left-0 right-0 top-1/2 h-px ${darkMode ? 'bg-neutral-800' : 'bg-gray-200'}`}></span>
            <span className="relative rounded-md bg-[#f5c518] px-3 py-1 text-sm font-black tracking-tight text-black">
              IMDb
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">IMDB Rankings</h1>
          <p className={`mt-2 text-sm ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>
            The most popular movies and TV series, ranked by IMDb.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <RankingCard
            title="Top 100 Movies"
            seeAllLabel="See All Movies"
            icon={<ClapperIcon />}
            items={fullImdbMovies}
            expanded={showAllMovies}
            onToggle={() => setShowAllMovies(!showAllMovies)}
            darkMode={darkMode}
          />
          <RankingCard
            title="Top 100 TV Series"
            seeAllLabel="See All TV Series"
            icon={<TvIcon />}
            items={fullImdbSeries}
            expanded={showAllSeries}
            onToggle={() => setShowAllSeries(!showAllSeries)}
            darkMode={darkMode}
          />
        </div>
      </main>
    </div>
  );
}

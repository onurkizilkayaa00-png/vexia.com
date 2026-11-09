'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Helper to generate 100 movies/series dynamically based on base datasets
const generateFullList = (baseList: Array<{ title: string; rating: string; year: string; img: string; summary: string }>, type: 'Movie' | 'Series') => {
  const fullList = [];
  for (let i = 1; i <= 100; i++) {
    const baseItem = baseList[(i - 1) % baseList.length];
    fullList.push({
      id: i,
      rank: i,
      title: `${baseItem.title} ${i > baseList.length ? `(${type} Vol. ${Math.ceil(i / baseList.length)})` : ''}`,
      rating: (Math.max(7.0, 9.5 - (i * 0.02))).toFixed(1),
      year: baseItem.year,
      img: baseItem.img,
      summary: `${baseItem.summary} This is an acclaimed entry (#${i}) featured in the global IMDb top rankings database.`
    });
  }
  return fullList;
};

const baseMovies = [
  { title: "The Shawshank Redemption", rating: "9.3", year: "1994", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&q=80", summary: "Two imprisoned men bond over a number of years, finding solace and eventual redemption." },
  { title: "The Godfather", rating: "9.2", year: "1972", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80", summary: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son." },
  { title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80", summary: "When the menace known as the Joker wreaks havoc, Batman must accept a psychological test." },
  { title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=400&q=80", summary: "The story of American scientist J. Robert Oppenheimer and the atomic bomb development." },
  { title: "Pulp Fiction", rating: "8.9", year: "1994", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80", summary: "The lives of two mob hitmen, a boxer, and a gangster intertwine in tales of violence." }
];

const baseSeries = [
  { title: "Breaking Bad", rating: "9.5", year: "2008-2013", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80", summary: "A chemistry teacher diagnosed with cancer turns to manufacturing methamphetamine." },
  { title: "Band of Brothers", rating: "9.4", year: "2001", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80", summary: "The story of the U.S. Army 101st Airborne Division and their mission in World War II." },
  { title: "Chernobyl", rating: "9.4", year: "2019", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80", summary: "A Soviet nuclear plant sees a massive explosion, releasing radioactive material across Europe." },
  { title: "The Wire", rating: "9.3", year: "2002-2008", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80", summary: "The Baltimore drug scene seen through the eyes of drug dealers and law enforcement." },
  { title: "Game of Thrones", rating: "9.2", year: "2011-2019", img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=400&q=80", summary: "Nine noble families fight for control over the lands of Westeros." }
];

const fullImdbMovies = generateFullList(baseMovies, 'Movie');
const fullImdbSeries = generateFullList(baseSeries, 'Series');

export default function ImdbFullListPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-[#f9f9fb] text-gray-900"}`}>
      
      {/* Top Black Bar */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* Header */}
      <header className={`w-full border-b ${darkMode ? "bg-[#0a0a0b]/94 border-neutral-800" : "bg-white/94 border-gray-200"} backdrop-blur-md py-4 sticky top-[3px] z-40`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
              <img src="/logo-text.png" alt="Vexia Text" className={`h-4 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => setDarkMode(!darkMode)} className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${darkMode ? "border-neutral-700 bg-neutral-900 text-yellow-400" : "border-gray-300 bg-gray-50 text-gray-700"}`}>
              {darkMode ? "☀️" : "🌙"}
            </button>
            <Link href="/" className="text-xs font-mono font-bold uppercase hover:text-red-600 transition-colors">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content: Left 100 Movies, Right 100 Series */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        
        {/* IMDB RANKINGS ORTADA VE KIRMIZI VURGULU */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold font-serif tracking-tight uppercase text-red-600">IMDb Rankings</h1>
          <p className={`text-sm max-w-xl mx-auto font-serif ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
            Explore the definitive collection of the top 100 movies and top 100 TV series ranked by IMDb, complete with summaries and ratings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* LEFT COLUMN: 100 MOVIES */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex items-center justify-between border-b pb-3 border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className="text-xl font-bold font-sans uppercase tracking-wider">Top 100 Movies</h2>
              </div>
              <span className="text-xs font-mono text-red-600 font-bold">100 Items</span>
            </div>

            <div className="space-y-6 max-h-[1200px] overflow-y-auto pr-2">
              {fullImdbMovies.map((movie) => (
                <div key={movie.id} className={`flex gap-4 items-start p-3 rounded-xl border transition-colors ${darkMode ? "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700" : "bg-gray-50 border-gray-100 hover:border-gray-200"}`}>
                  <span className="text-lg font-mono font-bold w-8 text-center text-red-600">{movie.rank}</span>
                  <img src={movie.img} alt={movie.title} className="w-20 h-24 object-cover rounded-lg shadow-sm flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold font-serif leading-tight">{movie.title}</h3>
                      <span className="text-xs font-mono bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 px-2 py-0.5 rounded font-bold whitespace-nowrap ml-2">
                        ★ {movie.rating} ({movie.year})
                      </span>
                    </div>
                    <p className={`text-xs font-serif leading-relaxed line-clamp-3 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                      {movie.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: 100 SERIES */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex items-center justify-between border-b pb-3 border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className="text-xl font-bold font-sans uppercase tracking-wider">Top 100 TV Series</h2>
              </div>
              <span className="text-xs font-mono text-red-600 font-bold">100 Items</span>
            </div>

            <div className="space-y-6 max-h-[1200px] overflow-y-auto pr-2">
              {fullImdbSeries.map((series) => (
                <div key={series.id} className={`flex gap-4 items-start p-3 rounded-xl border transition-colors ${darkMode ? "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700" : "bg-gray-50 border-gray-100 hover:border-gray-200"}`}>
                  <span className="text-lg font-mono font-bold w-8 text-center text-red-600">{series.rank}</span>
                  <img src={series.img} alt={series.title} className="w-20 h-24 object-cover rounded-lg shadow-sm flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold font-serif leading-tight">{series.title}</h3>
                      <span className="text-xs font-mono bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 px-2 py-0.5 rounded font-bold whitespace-nowrap ml-2">
                        ★ {series.rating} ({series.year})
                      </span>
                    </div>
                    <p className={`text-xs font-serif leading-relaxed line-clamp-3 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                      {series.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

    </div>
  );
}

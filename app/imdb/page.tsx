'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// IMDB Top Movies & Series Data (Expanded)
const imdbMovies = [
  { id: 1, rank: 1, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "Dune: Part Two", rating: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "Inception", rating: "8.8", year: "2010", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Interstellar", rating: "8.7", year: "2014", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 6, rank: 6, title: "The Godfather", rating: "9.2", year: "1972", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=200&q=80" },
  { id: 7, rank: 7, title: "The Shawshank Redemption", rating: "9.3", year: "1994", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80" },
  { id: 8, rank: 8, title: "Pulp Fiction", rating: "8.9", year: "1994", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=200&q=80" },
  { id: 9, rank: 9, title: "Fight Club", rating: "8.8", year: "1999", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 10, rank: 10, title: "Forrest Gump", rating: "8.8", year: "1994", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" }
];

const imdbSeries = [
  { id: 1, rank: 1, title: "Breaking Bad", rating: "9.5", year: "2008-2013", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "Chernobyl", rating: "9.4", year: "2019", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "The Last of Us", rating: "8.8", year: "2023-", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Succession", rating: "8.9", year: "2018-2023", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "Severance", rating: "8.7", year: "2022-", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
  { id: 6, rank: 6, title: "Game of Thrones", rating: "9.2", year: "2011-2019", img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=200&q=80" },
  { id: 7, rank: 7, title: "The Wire", rating: "9.3", year: "2002-2008", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80" },
  { id: 8, rank: 8, title: "Band of Brothers", rating: "9.4", year: "2001", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 9, rank: 9, title: "The Sopranos", rating: "9.2", year: "1999-2007", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80" },
  { id: 10, rank: 10, title: "Interstellar (Series)", rating: "8.9", year: "2025-", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" }
];

const trendsFeatured = [
  { id: "tr-1", title: "The Batman Sequel Gets Exciting Script Update", tag: "CINEMA", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-2", title: "Gladiator II Trailer Drops With Epic Arena Battles", tag: "BLOCKBUSTER", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-3", title: "Inside the Making of Dune: Part Two FX Secrets", tag: "BEHIND THE SCENES", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" }
];

export default function Home() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);
  const [imdbTab, setImdbTab] = useState<'movies' | 'series'>('movies');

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
      
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      <header className={`w-full transition-all duration-300 z-40 border-b ${darkMode ? "bg-[#0a0a0b]/94 border-neutral-800" : "bg-white/94 border-gray-200"} backdrop-blur-md ${scrollStage === 2 ? "fixed top-[3px] left-0 shadow-sm py-2" : "relative pt-4 pb-4 mt-[3px]"}`}>
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            <div className="flex items-center space-x-5 pr-4 py-1 z-10 font-sans">
              <div className="flex items-center space-x-2">
                <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
                <img src="/logo-text.png" alt="Vexia Text" className={`h-4 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
              </div>
            </div>

            <nav className="hidden lg:flex items-center space-x-6 text-[13px] font-medium tracking-wide uppercase font-mono">
              <Link href="/imdb" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>IMDB</Link>
              <a href="#movies" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Movies</a>
              <a href="#tv-series" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Tv Series</a>
              <a href="#gaming" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Games</a>
              <a href="#art-culture" className={`hover:opacity-75 transition-opacity ${darkMode ? "text-gray-300" : "text-gray-800"}`}>Art &amp; Culture</a>
            </nav>

            <div className="flex items-center space-x-4 pl-4 py-1 z-10 font-sans">
              <button onClick={() => setDarkMode(!darkMode)} className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${darkMode ? "border-neutral-700 bg-neutral-900 text-yellow-400" : "border-gray-300 bg-gray-50 text-gray-700"}`}>
                {darkMode ? "☀️" : "🌙"}
              </button>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow Us</a>
            </div>
          </div>
        </div>
      </header>

      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-4" />}

      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 space-y-12">
        
        {/* TOP CARDS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-serif">
          
          {/* IMDb Box */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800">
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-400 text-black text-xs font-black px-1.5 py-0.5 rounded">IMDb</span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Top Rankings</h3>
                </div>
                <Link href="/imdb" className="text-xs font-mono text-red-600 font-bold hover:underline">View All &rarr;</Link>
              </div>

              <div className="flex bg-gray-100 dark:bg-neutral-800 p-0.5 rounded-lg text-xs font-mono justify-center mb-2">
                <button onClick={() => setImdbTab('movies')} className={`px-4 py-1 rounded-md font-bold cursor-pointer ${imdbTab === 'movies' ? 'bg-red-600 text-white' : darkMode ? 'text-neutral-400' : 'text-gray-600'}`}>Movies</button>
                <button onClick={() => setImdbTab('series')} className={`px-4 py-1 rounded-md font-bold cursor-pointer ${imdbTab === 'series' ? 'bg-red-600 text-white' : darkMode ? 'text-neutral-400' : 'text-gray-600'}`}>Series</button>
              </div>

              <div className={`divide-y max-h-[300px] overflow-y-auto pr-1 ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                {(imdbTab === 'movies' ? imdbMovies : imdbSeries).map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <span className={`text-base font-bold font-mono w-5 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{item.rank}</span>
                      <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded-md" />
                      <div>
                        <h4 className={`text-[15px] font-semibold group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                        <span className={`text-xs ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>★ <strong className={darkMode ? "text-yellow-400" : "text-yellow-600"}>{item.rating}</strong> ({item.year})</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trending Now */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div>
              <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-[4px] h-4 bg-red-600 inline-block -skew-x-12"></span>
                  <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Trending Now</h3>
                </div>
                <a href="#" className="text-xs font-mono text-red-600 font-bold hover:underline">View All &rarr;</a>
              </div>

              <div className="space-y-4">
                {trendsFeatured.map((item) => (
                  <div key={item.id} className="group cursor-pointer flex gap-4 items-center">
                    <img src={item.img} alt={item.title} className="w-28 h-20 object-cover rounded-xl flex-shrink-0 shadow-sm" />
                    <div className="space-y-1">
                      <h4 className={`text-[16px] font-semibold leading-snug group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">{item.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Actor of the Week */}
          <div className={`lg:col-span-3 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-purple-950/20 border-purple-900/50" : "bg-purple-50/60 border-purple-100 shadow-xs"}`}>
            <div className="space-y-4 text-center">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 block text-left">★ ACTOR OF THE WEEK</span>
              <div className="overflow-hidden rounded-xl h-44 w-full mx-auto shadow-md">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Timothée Chalamet" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className={`text-[20px] font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>Timothée Chalamet</h3>
                <p className="text-xs font-mono text-purple-600 dark:text-purple-400 font-semibold">Actor &amp; Producer</p>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer">
              Read Biography
            </button>
          </div>

        </div>

      </main>

    </div>
  );
}

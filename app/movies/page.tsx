'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Movies & Actor News Data (Large Horizontal Layouts)
const movieNewsFeed = [
  {
    id: 1,
    category: "BLOCKBUSTER NEWS",
    title: "Denis Villeneuve Officially Confirms Dune Messiah Pre-Production Timeline",
    summary: "Director Denis Villeneuve and Warner Bros have finalized the schedule for the final chapter of the epic sci-fi trilogy, setting up massive IMAX sequences across international locations.",
    img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    date: "October 2026",
    author: "Vexia Cinema Desk"
  },
  {
    id: 2,
    category: "ACTOR INTERVIEWS",
    title: "Cillian Murphy & Christopher Nolan on Their Next Cinematic Masterpiece",
    summary: "Following their historic Academy Award success, the acclaimed actor-director duo discuss pushing boundaries with practical effects and high-end dramatic storytelling.",
    img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80",
    date: "October 2026",
    author: "Sarah Jenkins"
  },
  {
    id: 3,
    category: "ART HOUSE & CULTURE",
    title: "The Renaissance of 70mm Film Projection in Modern Hollywood",
    summary: "Why major filmmakers are fighting digital streaming formats to bring audiences back to immersive, high-resolution celluloid theater experiences.",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    date: "September 2026",
    author: "Michael Vance"
  },
  {
    id: 4,
    category: "STAR PROFILES",
    title: "Florence Pugh Breaks Down Her Most Intense Psychological Roles",
    summary: "An exclusive deep dive into how modern actors prepare for emotionally draining characters and transition seamlessly between blockbuster franchises and indie dramas.",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80",
    date: "September 2026",
    author: "Vexia Spotlight"
  }
];

// IMDb Sidebar Mini List
const imdbSidebarMovies = [
  { rank: 1, title: "The Shawshank Redemption", rating: "9.3", year: "1994", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80" },
  { rank: 2, title: "The Godfather", rating: "9.2", year: "1972", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=200&q=80" },
  { rank: 3, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { rank: 4, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80" },
  { rank: 5, title: "Pulp Fiction", rating: "8.9", year: "1994", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=200&q=80" }
];

export default function MoviesPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-[#f9f9fb] text-gray-900"}`}>
      
      {/* Top Black Bar */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* Header */}
      <header className={`w-full border-b ${darkMode ? "bg-[#0a0a0b]/94 border-neutral-800" : "bg-white/94 border-gray-200"} backdrop-blur-md py-4 sticky top-[3px] z-40`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between relative">
          
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/logo-v.png" alt="V Logo" className="w-7 h-auto object-contain" />
              <img src="/logo-text.png" alt="Vexia Text" className={`h-4 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
            </Link>
          </div>

          {/* Centered IMDb Rankings Link */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/imdb" className="text-red-600 font-bold tracking-wider uppercase text-sm sm:text-base hover:opacity-80 transition-opacity">
              IMDb Rankings
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button onClick={() => setDarkMode(!darkMode)} className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${darkMode ? "border-neutral-700 bg-neutral-900 text-yellow-400" : "border-gray-300 bg-gray-50 text-gray-700"}`}>
              {darkMode ? "☀️" : "🌙"}
            </button>
            <Link href="/" className="text-xs font-mono font-bold uppercase hover:text-red-600 transition-colors hidden sm:inline">
              &larr; Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        
        {/* Category Header */}
        <div className="mb-10 border-b pb-4 border-red-600 flex justify-between items-end">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-600">CINEMA &amp; ACTORS</span>
            <h1 className="text-3xl sm:text-4xl font-bold font-serif uppercase tracking-tight mt-1">Movies &amp; Star News</h1>
          </div>
          <span className="text-xs font-mono hidden sm:inline text-gray-500">Exclusive Coverage &amp; Reviews</span>
        </div>

        {/* Layout Grid: Left Big News Feed, Right IMDb Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Large Horizontal Article Feed (8 Columns) */}
          <div className="lg:col-span-8 space-y-8">
            {movieNewsFeed.map((news) => (
              <article key={news.id} className={`p-5 sm:p-6 rounded-2xl border transition-all group cursor-pointer ${darkMode ? "bg-neutral-900/50 border-neutral-800 hover:border-neutral-700" : "bg-white border-gray-200 shadow-xs hover:border-gray-300"}`}>
                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  
                  {/* Large Horizontal Image */}
                  <div className="w-full sm:w-72 h-48 sm:h-44 overflow-hidden rounded-xl flex-shrink-0 relative bg-gray-100 dark:bg-neutral-800">
                    <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute bottom-2 left-2 bg-red-600 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                      {news.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-3 text-xs font-mono text-gray-500 dark:text-neutral-400">
                      <span>{news.date}</span>
                      <span>&bull;</span>
                      <span>By {news.author}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-serif font-normal leading-snug group-hover:underline">
                      {news.title}
                    </h2>

                    <p className={`text-xs sm:text-sm font-serif leading-relaxed line-clamp-2 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                      {news.summary}
                    </p>
                  </div>

                </div>
              </article>
            ))}
          </div>

          {/* RIGHT: IMDb Sidebar Box (4 Columns) */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border space-y-6 sticky top-24 ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-neutral-800">
              <div className="flex items-center space-x-2">
                <span className="bg-yellow-400 text-black text-xs font-black px-1.5 py-0.5 rounded">IMDb</span>
                <h3 className={`text-lg font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>Top Movies</h3>
              </div>
              <Link href="/imdb" className="text-xs font-mono text-red-600 font-bold hover:underline">View All &rarr;</Link>
            </div>

            <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
              {imdbSidebarMovies.map((movie) => (
                <div key={movie.rank} className="py-3 flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <span className={`text-base font-bold font-mono w-5 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{movie.rank}</span>
                    <img src={movie.img} alt={movie.title} className="w-11 h-11 object-cover rounded-md" />
                    <div>
                      <h4 className={`text-[15px] font-semibold group-hover:underline line-clamp-1 ${darkMode ? "text-white" : "text-gray-900"}`}>{movie.title}</h4>
                      <span className={`text-xs ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>★ <strong className={darkMode ? "text-yellow-400" : "text-yellow-600"}>{movie.rating}</strong> ({movie.year})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/imdb" className="block w-full py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-center transition-colors">
              Explore Full Top 100 List
            </Link>
          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-20 pt-16 pb-12 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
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

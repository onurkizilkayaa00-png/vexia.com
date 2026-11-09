'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Genişletilmiş IMDb Film Listesi ve Özetleri
const fullImdbMovies = [
  { id: 1, rank: 1, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=400&q=80", summary: "Amerikalı fizikçi J. Robert Oppenheimer'ın hayatını ve atom bombasının geliştirilme sürecindeki rolünü konu alıyor." },
  { id: 2, rank: 2, title: "Dune: Part Two", rating: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80", summary: "Paul Atreides, Chani ve Fremenlerle birleşerek ailesini yok eden komploculara karşı destansı bir intikam savaşı başlatır." },
  { id: 3, rank: 3, title: "Inception", rating: "8.8", year: "2010", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=400&q=80", summary: "Rüya düzeyine sızarak insan zihninden fikir çeken yetenekli bir hırsızın son ve imkansız görevi." },
  { id: 4, rank: 4, title: "Interstellar", rating: "8.7", year: "2014", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80", summary: "Dünya'daki yaşamın sonuna yaklaşırken bir grup astronot, insanlık için yeni bir yuva bulmak adına solucan deliğinden geçer." },
  { id: 5, rank: 5, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80", summary: "Batman, Gotham Şehri'ni kaosa sürükleyen suç dehası Joker ile psikolojik ve fiziksel bir savaşa girer." }
];

// Genişletilmiş IMDb Dizi Listesi ve Özetleri
const fullImdbSeries = [
  { id: 1, rank: 1, title: "Breaking Bad", rating: "9.5", year: "2008-2013", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80", summary: "Kanser olduğunu öğrenen bir kimya öğretmeninin ailesinin geleceğini garantiye almak için uyuşturucu ticaretine girişmesini anlatır." },
  { id: 2, rank: 2, title: "Chernobyl", rating: "9.4", year: "2019", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80", summary: "1986 yılında gerçekleşen Çernobil nükleer felaketini ve bu felaketi önlemek için hayatlarını feda eden kahramanları konu alıyor." },
  { id: 3, rank: 3, title: "The Last of Us", rating: "8.8", year: "2023-", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80", summary: "Modern medeniyetin yıkılmasından yıllar sonra, hayatta kalan sert bir kaçakçı ile salgının tek umudu olan genç bir kızın yolculuğu." },
  { id: 4, rank: 4, title: "Succession", rating: "8.9", year: "2018-2023", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80", summary: "Küresel bir medya imparatorluğunu yöneten yaşlı babalarının ardından şirketin kontrolünü ele geçirmek isteyen kardeşlerin amansız mücadelesi." },
  { id: 5, rank: 5, title: "Severance", rating: "8.7", year: "2022-", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", summary: "Anıları iş ve özel hayat olarak ikiye bölünmüş bir grup ofis çalışanının çalıştıkları şirketin karanlık sırlarını keşfetmesi." }
];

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
            <span className="text-xs font-mono uppercase bg-red-600 text-white px-2 py-0.5 rounded">IMDb Rankings</span>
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

      {/* Main Content: Left Movies, Right Series */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold font-serif tracking-tight">IMDb Top Rated Rankings</h1>
          <p className={`text-sm max-w-xl mx-auto font-serif ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
            Tüm zamanların en yüksek puan alarak zirveye yerleşmiş en iyi filmleri ve dizileri, kısa özetleriyle birlikte keşfedin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* SOL TARAF: FİLMLER */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex items-center justify-between border-b pb-3 border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className="text-xl font-bold font-sans uppercase tracking-wider">Top Movies</h2>
              </div>
              <span className="text-xs font-mono text-red-600 font-bold">IMDb Top 5</span>
            </div>

            <div className="space-y-6">
              {fullImdbMovies.map((movie) => (
                <div key={movie.id} className={`flex gap-4 items-start p-3 rounded-xl border transition-colors ${darkMode ? "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700" : "bg-gray-50 border-gray-100 hover:border-gray-200"}`}>
                  <span className="text-lg font-mono font-bold w-6 text-center text-red-600">{movie.rank}</span>
                  <img src={movie.img} alt={movie.title} className="w-20 h-24 object-cover rounded-lg shadow-sm flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold font-serif leading-tight">{movie.title}</h3>
                      <span className="text-xs font-mono bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 px-2 py-0.5 rounded font-bold">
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

          {/* SAĞ TARAF: DİZİLER */}
          <div className={`p-6 rounded-2xl border space-y-6 ${darkMode ? "bg-neutral-900/50 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex items-center justify-between border-b pb-3 border-red-600">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-5 bg-red-600 inline-block -skew-x-12"></span>
                <h2 className="text-xl font-bold font-sans uppercase tracking-wider">Top TV Series</h2>
              </div>
              <span className="text-xs font-mono text-red-600 font-bold">IMDb Top 5</span>
            </div>

            <div className="space-y-6">
              {fullImdbSeries.map((series) => (
                <div key={series.id} className={`flex gap-4 items-start p-3 rounded-xl border transition-colors ${darkMode ? "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700" : "bg-gray-50 border-gray-100 hover:border-gray-200"}`}>
                  <span className="text-lg font-mono font-bold w-6 text-center text-red-600">{series.rank}</span>
                  <img src={series.img} alt={series.title} className="w-20 h-24 object-cover rounded-lg shadow-sm flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold font-serif leading-tight">{series.title}</h3>
                      <span className="text-xs font-mono bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 px-2 py-0.5 rounded font-bold">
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

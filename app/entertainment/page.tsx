"use client";

import React, { useState } from "react";

// In-line SVG İkonlar (Harici paket gerektirmez)
const IconSun = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);
const IconMoon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);
const IconStar = ({ fill = false }: { fill?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const IconSearch = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const IconClock = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const IconEye = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
);
const IconArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
const IconFlame = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/></svg>
);
const IconClapperboard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4Z"/><path d="m4 11 2.4-4.8a2 2 0 0 1 1.8-1.2h9.6a2 2 0 0 1 1.8 1.2L20 11H4Z"/><path d="m8.5 5 1.5 6"/><path d="m14 5 1.5 6"/></svg>
);
const IconGamepad = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="6"/></svg>
);
const IconPalette = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.75 1.7-1.7 0-.42-.17-.82-.44-1.12-.26-.31-.4-.71-.4-1.18 0-.93.77-1.7 1.7-1.7h2.44C19.5 16.3 22 13.8 22 10.8 22 5.9 17.5 2 12 2Z"/></svg>
);
const IconSend = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
);

export default function EntertainmentPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [imdbTab, setImdbTab] = useState<"movies" | "series">("movies");

  const imdbMovies = [
    { rank: 1, title: "Oppenheimer", score: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=150&q=80" },
    { rank: 2, title: "Dune: Part Two", score: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=150&q=80" },
    { rank: 3, title: "Inception", score: "8.8", year: "2010", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=150&q=80" },
    { rank: 4, title: "Interstellar", score: "8.7", year: "2014", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=150&q=80" },
    { rank: 5, title: "The Dark Knight", score: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=150&q=80" },
  ];

  const imdbSeries = [
    { rank: 1, title: "Breaking Bad", score: "9.5", year: "2008", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=150&q=80" },
    { rank: 2, title: "Game of Thrones", score: "9.2", year: "2011", img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=150&q=80" },
    { rank: 3, title: "House of the Dragon", score: "8.4", year: "2022", img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=150&q=80" },
    { rank: 4, title: "The Last of Us", score: "8.8", year: "2023", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=150&q=80" },
    { rank: 5, title: "Stranger Things", score: "8.7", year: "2016", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=150&q=80" },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-[#0a0a0c] text-zinc-100" : "bg-gray-50 text-gray-900"}`}>
      {/* HEADER / NAVIGATION */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b ${darkMode ? "bg-[#0a0a0c]/85 border-zinc-800" : "bg-white/85 border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-wider text-red-600">THE VEXIA</span>
              <span className="text-xs uppercase px-2 py-0.5 rounded bg-red-600/10 text-red-500 font-semibold border border-red-500/20">ENTERTAINMENT</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#" className="hover:text-red-500 transition">Sinema</a>
              <a href="#" className="hover:text-red-500 transition">Dizi</a>
              <a href="#" className="hover:text-red-500 transition">Gaming</a>
              <a href="#" className="hover:text-red-500 transition">Sanatçılar</a>
              <a href="#" className="hover:text-red-500 transition">Kültür & Sanat</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-zinc-800/50 transition">
              <IconSearch />
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition ${darkMode ? "bg-zinc-800 text-yellow-400" : "bg-gray-200 text-gray-700"}`}
            >
              {darkMode ? <IconSun /> : <IconMoon />}
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase px-4 py-2 rounded-full transition">
              ABONE OL
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* SECTION 1: MANŞET (5 HABER - BAŞLIKLAR GÖRSEL ALTINDA) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sol Kolon (2 Küçük Kart) */}
          <div className="lg:col-span-3 space-y-6 flex flex-col justify-between">
            <div className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-3">
                <img src="https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=600&q=80" alt="House of the Dragon" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">TV SHOWS</span>
              </div>
              <h3 className="font-bold text-base group-hover:text-red-500 transition leading-snug">House of the Dragon 2. Sezon Resmi Fragmanı Yayınlandı</h3>
              <div className="flex items-center gap-3 text-xs text-zinc-400 mt-2">
                <span className="flex items-center gap-1"><IconClock /> 2 dk okuma</span>
                <span className="flex items-center gap-1"><IconEye /> 1.8M</span>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-3">
                <img src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80" alt="Spider-Man 2" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">GAMING</span>
              </div>
              <h3 className="font-bold text-base group-hover:text-red-500 transition leading-snug">Marvel's Spider-Man 2 PS5 Rekorlarını Alt Üst Etti</h3>
              <div className="flex items-center gap-3 text-xs text-zinc-400 mt-2">
                <span className="flex items-center gap-1"><IconClock /> 3 dk okuma</span>
                <span className="flex items-center gap-1"><IconEye /> 1.2M</span>
              </div>
            </div>
          </div>

          {/* Orta Kolon (1 Büyük Ana Manşet Kartı) */}
          <div className="lg:col-span-6 group cursor-pointer">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-4">
              <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80" alt="Dune 2" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold uppercase px-3 py-1 rounded">MOVIES</span>
            </div>
            <h1 className="font-extrabold text-2xl md:text-3xl group-hover:text-red-500 transition leading-tight mb-2">
              Dune: Part Two Dünya Çapında Gişe Rekorlarını Kırarak Başladı
            </h1>
            <p className={`text-sm leading-relaxed mb-3 ${darkMode ? "text-zinc-400" : "text-gray-600"}`}>
              Denis Villeneuve'ün destansı devam filmi globaldeki başarısını $700M seviyesini aşarak sürdürüyor. Eleştirmenlerden tam not alan yapım sinema tarihine geçmeye aday.
            </p>
            <div className="flex items-center gap-4 text-xs text-zinc-400 font-medium">
              <span className="flex items-center gap-1"><IconClock /> 3 dk okuma</span>
              <span className="flex items-center gap-1"><IconEye /> 2.4M Görüntülenme</span>
            </div>
          </div>

          {/* Sağ Kolon (2 Küçük Kart) */}
          <div className="lg:col-span-3 space-y-6 flex flex-col justify-between">
            <div className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-3">
                <img src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80" alt="John Wick 5" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">MOVIES</span>
              </div>
              <h3 className="font-bold text-base group-hover:text-red-500 transition leading-snug">John Wick 5 İçin Resmi Çalışmalar Başladı</h3>
              <div className="flex items-center gap-3 text-xs text-zinc-400 mt-2">
                <span className="flex items-center gap-1"><IconClock /> 2 dk okuma</span>
                <span className="flex items-center gap-1"><IconEye /> 980K</span>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Emma Myers" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">CELEBRITIES</span>
              </div>
              <h3 className="font-bold text-base group-hover:text-red-500 transition leading-snug">Emma Myers Yeni Fantastik Dizi Kadrosuna Katıldı</h3>
              <div className="flex items-center gap-3 text-xs text-zinc-400 mt-2">
                <span className="flex items-center gap-1"><IconClock /> 2 dk okuma</span>
                <span className="flex items-center gap-1"><IconEye /> 765K</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: IMDB TOP 5, TOP NEWS & ACTOR SPOTLIGHT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* IMDb Top 5 Widget */}
          <div className={`lg:col-span-4 p-5 rounded-2xl border ${darkMode ? "bg-zinc-900/50 border-zinc-800" : "bg-white border-gray-200"}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="bg-yellow-500 text-black font-extrabold px-1.5 py-0.5 rounded text-xs">IMDb</span>
                <h2 className="font-bold text-lg">Top 5 Listesi</h2>
              </div>
              <div className="flex gap-1 bg-zinc-800/40 p-1 rounded-lg">
                <button
                  onClick={() => setImdbTab("movies")}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-md transition ${imdbTab === "movies" ? "bg-red-600 text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  Filmler
                </button>
                <button
                  onClick={() => setImdbTab("series")}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-md transition ${imdbTab === "series" ? "bg-red-600 text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  Diziler
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {(imdbTab === "movies" ? imdbMovies : imdbSeries).map((item) => (
                <div key={item.rank} className="flex items-center gap-3 group cursor-pointer p-1.5 rounded-lg hover:bg-zinc-800/30 transition">
                  <span className="font-extrabold text-base w-4 text-center text-zinc-500">{item.rank}</span>
                  <img src={item.img} alt={item.title} className="w-12 h-14 object-cover rounded-md bg-zinc-800" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm truncate group-hover:text-red-500 transition">{item.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="flex items-center gap-1 text-xs text-yellow-500 font-bold">
                        <IconStar fill /> {item.score}
                      </span>
                      <span className="text-xs text-zinc-500">({item.year})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top News Widget */}
          <div className={`lg:col-span-5 p-5 rounded-2xl border ${darkMode ? "bg-zinc-900/50 border-zinc-800" : "bg-white border-gray-200"}`}>
            <div className="flex items-center justify-between mb-4 border-l-4 border-red-600 pl-3">
              <h2 className="font-bold text-lg">Gündemdekiler</h2>
              <a href="#" className="text-xs text-red-500 font-semibold flex items-center gap-1 hover:underline">
                Hepsini Gör <IconArrowRight />
              </a>
            </div>

            <div className="space-y-4">
              {[
                { title: "The Batman Sequel Gets Exciting Script Update", time: "3 dk", views: "1.1M", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
                { title: "Gladiator II Trailer Drops With Epic Battles", time: "2 dk", views: "845K", img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=200&q=80" },
                { title: "Inside the Making of Dune: Part Two FX Secrets", time: "4 dk", views: "620K", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" },
              ].map((news, index) => (
                <div key={index} className="flex gap-4 group cursor-pointer">
                  <img src={news.img} alt={news.title} className="w-24 h-16 object-cover rounded-lg bg-zinc-800 flex-shrink-0" />
                  <div className="flex flex-col justify-between">
                    <h4 className="font-bold text-sm group-hover:text-red-500 transition leading-snug line-clamp-2">{news.title}</h4>
                    <div className="flex items-center gap-3 text-[11px] text-zinc-500">
                      <span>{news.time} okuma</span>
                      <span>•</span>
                      <span>{news.views} okunma</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actor Spotlight Widget */}
          <div className={`lg:col-span-3 p-5 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-gradient-to-b from-purple-950/20 to-zinc-900/50 border-purple-900/30" : "bg-purple-50/50 border-purple-200"}`}>
            <div>
              <div className="flex items-center gap-2 text-purple-500 mb-3">
                <IconStar fill />
                <span className="text-xs font-bold uppercase tracking-wider">Haftanın Oyuncusu</span>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl mb-3 bg-zinc-800">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="Timothée Chalamet" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-extrabold text-lg">Timothée Chalamet</h3>
              <span className="text-xs text-purple-400 font-medium block mb-2">Aktör & Yapımcı</span>
              <p className={`text-xs line-clamp-3 leading-relaxed ${darkMode ? "text-zinc-400" : "text-gray-600"}`}>
                Call Me by Your Name ile çıkış yapan yıldız, Wonka ve Dune: Part Two performanslarıyla Hollywood'un en aranan başrol ismi haline geldi.
              </p>
            </div>
            <button className="w-full mt-4 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 text-xs font-semibold py-2.5 rounded-xl border border-purple-500/30 transition">
              Biyografiyi Oku
            </button>
          </div>
        </section>

        {/* SECTION 3: KATEGORİ GRID (FILM & TV / GAMING) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Film & TV Block */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-l-4 border-red-600 pl-3">
              <h2 className="font-bold text-xl flex items-center gap-2">
                <IconClapperboard /> Film & TV
              </h2>
              <a href="#" className="text-xs text-zinc-400 hover:text-white">Tümünü Gör →</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-2">
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80" alt="Loki" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">TV SERIES</span>
                </div>
                <h3 className="font-bold text-sm group-hover:text-red-500 transition">Loki 2. Sezon: Yeni Bölümde Bizi Neler Bekliyor?</h3>
              </div>

              <div className="sm:col-span-5 space-y-3">
                {[
                  { title: "Fallout Dizisinden İlk Resmi Fragman", time: "2 dk" },
                  { title: "The Last of Us 2. Sezon Çekimleri Başladı", time: "3 dk" },
                  { title: "Squid Game 2. Sezon Yayın Tarihi Netleşti", time: "2 dk" },
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer border-b border-zinc-800/60 pb-2">
                    <h4 className="font-semibold text-xs group-hover:text-red-500 transition line-clamp-2">{item.title}</h4>
                    <span className="text-[10px] text-zinc-500 mt-1 block">{item.time} okuma</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gaming Block */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-l-4 border-blue-600 pl-3">
              <h2 className="font-bold text-xl flex items-center gap-2">
                <IconGamepad /> Gaming
              </h2>
              <a href="#" className="text-xs text-zinc-400 hover:text-white">Tümünü Gör →</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-2">
                  <img src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=500&q=80" alt="PS5 Pro" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">GAMING</span>
                </div>
                <h3 className="font-bold text-sm group-hover:text-blue-500 transition">PlayStation 5 Pro: Teknik Özellikler ve Çıkış Tarihi</h3>
              </div>

              <div className="sm:col-span-5 space-y-3">
                {[
                  { title: "Xbox Showcase Etkinliğinde Öne Çıkanlar", time: "2 dk" },
                  { title: "Call of Duty: Modern Warfare III İncelemesi", time: "4 dk" },
                  { title: "Starfield İçin Dev Güncelleme Yolda", time: "3 dk" },
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer border-b border-zinc-800/60 pb-2">
                    <h4 className="font-semibold text-xs group-hover:text-blue-500 transition line-clamp-2">{item.title}</h4>
                    <span className="text-[10px] text-zinc-500 mt-1 block">{item.time} okuma</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: KÜLTÜR & SANAT, TRENDLER & BÜLTEN */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Kültür & Sanat */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between border-l-4 border-emerald-600 pl-3">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <IconPalette /> Kültür & Sanat
              </h2>
            </div>
            <div className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-800 mb-2">
                <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80" alt="Art" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <h3 className="font-bold text-sm group-hover:text-emerald-500 transition">Van Gogh Dünyası Yeni Dijital Sergiyle Hayat Buluyor</h3>
            </div>
          </div>

          {/* Trend Etiketler */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between border-l-4 border-amber-500 pl-3">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <IconFlame /> Trend Başlıklar
              </h2>
            </div>
            <div className={`p-4 rounded-xl border flex flex-wrap gap-2 ${darkMode ? "bg-zinc-900/40 border-zinc-800" : "bg-gray-100 border-gray-200"}`}>
              {["#DunePartTwo", "#TheBatman", "#GamingNews", "#HouseOfTheDragon", "#Marvel", "#TimotheeChalamet", "#GTA6", "#Oscar2025"].map((tag, idx) => (
                <span key={idx} className="text-xs font-medium px-3 py-1.5 rounded-full bg-zinc-800 hover:bg-red-600 hover:text-white transition cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bülten Kayıt */}
          <div className={`lg:col-span-4 p-5 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-red-950/20 border-red-900/30" : "bg-red-50 border-red-200"}`}>
            <div>
              <h3 className="font-bold text-lg mb-1">Eğlence Dünyasını Kaçırma!</h3>
              <p className={`text-xs mb-4 ${darkMode ? "text-zinc-400" : "text-gray-600"}`}>En yeni film, dizi ve oyun haberleri her hafta e-posta kutuna gelsin.</p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="E-posta adresiniz..."
                className={`w-full text-xs px-3 py-2.5 rounded-xl outline-none border ${darkMode ? "bg-zinc-900 border-zinc-700 text-white" : "bg-white border-gray-300"}`}
              />
              <button className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-xl transition flex-shrink-0">
                <IconSend />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={`border-t mt-12 py-8 ${darkMode ? "bg-[#08080a] border-zinc-800 text-zinc-500" : "bg-gray-100 border-gray-200 text-gray-500"}`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 THE VEXIA ENTERTAINMENT. Tüm hakları saklıdır.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-red-500">Hakkımızda</a>
            <a href="#" className="hover:text-red-500">İletişim</a>
            <a href="#" className="hover:text-red-500">Gizlilik Politikası</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

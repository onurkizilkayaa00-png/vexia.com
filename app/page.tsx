"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [scrollState, setScrollState] = useState<"top" | "compact">("top");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrollState("compact");
      } else {
        setScrollState("top");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* 1. ÜST SİYAH ÇİZGİ */}
      <div className="w-full h-[3px] bg-black fixed top-0 left-0 z-50" />

      {/* 2. HEADER */}
      <header className="w-full bg-white border-b border-gray-200 fixed top-[3px] left-0 z-40 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between relative">
          
          {/* Sol Kısım */}
          <div className="flex items-center space-x-3 z-10">
            {/* Scroll 2. Aşamada En Sola Geçen V İkonu */}
            <div
              className={`transition-all duration-300 flex items-center overflow-hidden ${
                scrollState === "compact" ? "w-6 opacity-100 mr-1" : "w-0 opacity-0"
              }`}
            >
              <Image
                src="/logo-v.png"
                alt="V Logo"
                width={22}
                height={30}
                className="object-contain"
                priority
              />
            </div>

            <button className="p-1.5 hover:bg-gray-100 rounded-xs transition-colors">
              <svg className="w-5 h-5 stroke-black" fill="none" viewBox="0 0 24 24" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>

            <button className="p-1.5 hover:bg-gray-100 rounded-xs transition-colors">
              <svg className="w-4 h-4 stroke-black" fill="none" viewBox="0 0 24 24" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>

            <nav className="hidden md:flex items-center space-x-5 text-[11px] font-bold text-gray-900 tracking-wider uppercase">
              <a href="#" className="hover:underline">Popular</a>
              <a href="#" className="hover:underline">Latest</a>
              <a href="#" className="hover:underline">Newsletters</a>
            </nav>
          </div>

          {/* Orta Kısım (Merkez Logolar) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {/* Üst Kırmızı V İkonu */}
            <div
              className={`transition-all duration-300 flex items-center justify-center overflow-hidden pointer-events-auto ${
                scrollState === "top" ? "h-7 opacity-100 mb-0.5" : "h-0 opacity-0"
              }`}
            >
              <Image
                src="/logo-v.png"
                alt="Logo V"
                width={26}
                height={36}
                className="object-contain"
                priority
              />
            </div>

            {/* Yazı Logo */}
            <div className="h-5 flex items-center pointer-events-auto">
              <Image
                src="/logo-text.png"
                alt="The Vexia"
                width={150}
                height={20}
                className="object-contain h-full w-auto"
                priority
              />
            </div>
          </div>

          {/* Sağ Kısım */}
          <div className="flex items-center space-x-4 text-xs font-semibold z-10">
            <a href="#" className="hidden sm:inline-block text-gray-800 hover:underline">Games</a>
            <a href="#" className="hidden sm:inline-block text-gray-800 hover:underline">Sign In</a>
            <button className="bg-[#e51937] hover:bg-red-700 text-white font-bold px-3.5 py-1.5 rounded-xs text-xs transition-colors">
              Subscribe
            </button>
          </div>

        </div>
      </header>

      {/* Header Boşluğu */}
      <div className="h-20" />

      {/* 3. ANA SİTE İÇERİĞİ */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-10">
        
        {/* CANLI SKORLAR MODÜLÜ */}
        <section className="bg-white border border-gray-300 rounded-none p-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-900 font-mono">LIVE SCORES</span>
            </div>
            <a href="#" className="text-[10px] font-mono font-bold text-gray-600 hover:text-black">All Matches &rarr;</a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200 gap-2">
            
            {/* Premier League */}
            <div className="space-y-1.5 text-center px-1 pb-2 md:pb-0">
              <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest">PREMIER LEAGUE</p>
              <div className="flex items-center justify-center space-x-1.5">
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" alt="Arsenal" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Arsenal</span>
                </div>
                <span className="bg-gray-100 px-1.5 py-0.5 rounded-xs border border-gray-200 font-mono text-[10px] font-bold text-gray-900 my-auto">
                  2 - 1
                </span>
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" alt="Liverpool" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Liverpool</span>
                </div>
              </div>
              <p className="font-mono text-[9px] text-red-600 font-bold">78&apos;</p>
            </div>

            {/* Serie A */}
            <div className="space-y-1.5 text-center px-1 pb-2 md:pb-0 pt-2 md:pt-0">
              <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest">SERIE A</p>
              <div className="flex items-center justify-center space-x-1.5">
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg" alt="Inter" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Inter</span>
                </div>
                <span className="bg-gray-100 px-1.5 py-0.5 rounded-xs border border-gray-200 font-mono text-[10px] font-bold text-gray-900 my-auto">
                  1 - 0
                </span>
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg" alt="Juventus" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Juventus</span>
                </div>
              </div>
              <p className="font-mono text-[9px] text-red-600 font-bold">56&apos;</p>
            </div>

            {/* La Liga */}
            <div className="space-y-1.5 text-center px-1 pb-2 md:pb-0 pt-2 md:pt-0">
              <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest">LA LIGA</p>
              <div className="flex items-center justify-center space-x-1.5">
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" alt="Barcelona" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Barcelona</span>
                </div>
                <span className="bg-gray-100 px-1.5 py-0.5 rounded-xs border border-gray-200 font-mono text-[10px] font-bold text-gray-900 my-auto">
                  3 - 2
                </span>
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" alt="Real Madrid" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">R. Madrid</span>
                </div>
              </div>
              <p className="font-mono text-[9px] text-red-600 font-bold">67&apos;</p>
            </div>

            {/* Bundesliga */}
            <div className="space-y-1.5 text-center px-1 pt-2 md:pt-0">
              <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest">BUNDESLIGA</p>
              <div className="flex items-center justify-center space-x-1.5">
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg" alt="Bayern" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Bayern</span>
                </div>
                <span className="bg-gray-100 px-1.5 py-0.5 rounded-xs border border-gray-200 font-mono text-[10px] font-bold text-gray-900 my-auto">
                  4 - 1
                </span>
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg" alt="Dortmund" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Dortmund</span>
                </div>
              </div>
              <p className="font-mono text-[9px] text-red-600 font-bold">72&apos;</p>
            </div>

          </div>
        </section>

        {/* ANA HABER GRID YAPISI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sol / Ana Haber Kutusu (8 Kolon) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Manşet Haber */}
            <article className="group cursor-pointer space-y-3">
              <div className="relative aspect-16/9 bg-gray-100 overflow-hidden border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80"
                  alt="Main Feature"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest">Global Politics</span>
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 leading-tight group-hover:underline">
                  The Changing Architecture of Global Power and Economic Security
                </h1>
                <p className="text-sm text-gray-600 leading-relaxed font-sans">
                  A comprehensive analysis of recent geopolitical shifts, market reactions, and structural policy reformations across international borders.
                </p>
                <div className="text-[11px] font-mono text-gray-400">By Sarah Jenkins &bull; 12 mins ago</div>
              </div>
            </article>

            {/* İkili Alt Haber Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
              <article className="space-y-2 group cursor-pointer">
                <div className="aspect-3/2 bg-gray-100 overflow-hidden border border-gray-200">
                  <img
                    src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
                    alt="Article Image"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">Economy</span>
                <h3 className="text-lg font-serif font-bold text-gray-900 group-hover:underline leading-snug">
                  Central Banks Reassess Rate Trajectories Amid Inflation Signals
                </h3>
              </article>

              <article className="space-y-2 group cursor-pointer">
                <div className="aspect-3/2 bg-gray-100 overflow-hidden border border-gray-200">
                  <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
                    alt="Article Image"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">Technology</span>
                <h3 className="text-lg font-serif font-bold text-gray-900 group-hover:underline leading-snug">
                  The Next Frontier in Autonomous Computing Systems
                </h3>
              </article>
            </div>
          </div>

          {/* Sağ Yan Sütun (4 Kolon) */}
          <aside className="lg:col-span-4 space-y-6 border-t lg:border-t-0 lg:border-l lg:border-gray-200 lg:pl-6 pt-6 lg:pt-0">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-900 border-b border-black pb-2">
              Latest Analysis
            </h2>

            <div className="space-y-6 divide-y divide-gray-100">
              <article className="pt-4 first:pt-0 space-y-1.5 cursor-pointer group">
                <span className="text-[9px] font-mono font-bold text-red-600 uppercase">Culture</span>
                <h4 className="text-sm font-serif font-bold text-gray-900 group-hover:underline leading-snug">
                  How Digital Media Redefined Literary Consumption
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">Understanding modern reading habits in an era of constant distraction.</p>
              </article>

              <article className="pt-4 space-y-1.5 cursor-pointer group">
                <span className="text-[9px] font-mono font-bold text-gray-400 uppercase">Science</span>
                <h4 className="text-sm font-serif font-bold text-gray-900 group-hover:underline leading-snug">
                  New Observations Challenge Existing Astrophysical Models
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">Deep space telemetry reveals unexpected variance in cosmic expansion.</p>
              </article>

              <article className="pt-4 space-y-1.5 cursor-pointer group">
                <span className="text-[9px] font-mono font-bold text-gray-400 uppercase">Ideas</span>
                <h4 className="text-sm font-serif font-bold text-gray-900 group-hover:underline leading-snug">
                  The Philosophy of Modern Urban Spaces
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">Reimagining city centers for sustainability and community integration.</p>
              </article>
            </div>
          </aside>

        </div>

      </main>
    </div>
  );
}

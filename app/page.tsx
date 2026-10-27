"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      
      {/* --- HEADER --- */}
      <header className="w-full bg-white relative z-50">
        {/* Üst Siyah Çizgi */}
        <div className="w-full h-[2px] bg-black" />

        {/* Ana Navigasyon Alanı */}
        <div className="w-full bg-white border-b border-gray-200 py-3 relative">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            
            {/* Sol Kısım */}
            <div className="flex items-center space-x-4">
              {/* 1. Scrolldan Sonra Sola Gelen 'V' İkonu */}
              <div className={`flex items-center transition-all duration-300 overflow-hidden ${isScrolled ? "w-6 opacity-100 mr-2" : "w-0 opacity-0"}`}>
                <Image src="/logo-v.png" alt="V Logo" width={24} height={32} className="object-contain" priority />
              </div>

              <button className="p-1 hover:bg-gray-100">
                <svg className="w-6 h-6 stroke-black" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>

              <button className="p-1 hover:bg-gray-100">
                <svg className="w-5 h-5 stroke-black" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>

              <nav className="hidden md:flex items-center space-x-6 text-xs font-bold text-gray-900">
                <a href="#" className="hover:underline">Popular</a>
                <a href="#" className="hover:underline">Latest</a>
                <a href="#" className="hover:underline">Newsletters</a>
              </nav>
            </div>

            {/* Orta Kısım: Logolar (Normalde Üstte V ikonu + Altta Text Logo) */}
            <div className="flex flex-col items-center absolute left-1/2 -translate-x-1/2">
              {/* Üstteki Büyük 'V' İkonu (Scroll olunca yukarı kayıp gizlenir) */}
              <div className={`transition-all duration-300 overflow-hidden flex justify-center ${isScrolled ? "h-0 opacity-0" : "h-12 mb-1 opacity-100"}`}>
                <Image src="/logo-v.png" alt="The Vexia V" width={32} height={48} className="object-contain" priority />
              </div>

              {/* Yazı Logo (Hep ortada kalır) */}
              <div className="h-6 flex items-center">
                <Image src="/logo-text.png" alt="The Vexia" width={140} height={24} className="object-contain w-auto h-full" priority />
              </div>
            </div>

            {/* Sağ Kısım */}
            <div className="flex items-center space-x-4 text-xs font-semibold">
              <a href="#" className="hidden sm:inline-block text-gray-800 hover:underline">Games</a>
              <a href="#" className="hidden sm:inline-block text-gray-800 hover:underline">Sign In</a>
              <button className="bg-[#e51937] hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xs text-xs">
                Subscribe
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* --- ANA İÇERİK & CANLI SKORLAR MODÜLÜ --- */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        
        {/* LIVE SCORES BOX */}
        <div className="bg-white border border-gray-300 rounded-none p-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span>
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-900 font-mono">LIVE SCORES</span>
            </div>
            <a href="#" className="text-[10px] font-mono font-bold text-gray-600 hover:text-black">All Matches &rarr;</a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200 gap-2">
            
            {/* Arsenal vs Liverpool */}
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

            {/* Inter vs Juventus */}
            <div className="space-y-1.5 text-center px-1 pb-2 md:pb-0 pt-2 md:pt-0">
              <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest">SERIE A</p>
              <div className="flex items-center justify-center space-x-1.5">
                
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg" 
                      alt="Inter" 
                      className="w-full h-full object-contain" 
                    />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Inter</span>
                </div>

                <span className="bg-gray-100 px-1.5 py-0.5 rounded-xs border border-gray-200 font-mono text-[10px] font-bold text-gray-900 my-auto">
                  1 - 0
                </span>

                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg" 
                      alt="Juventus" 
                      className="w-full h-full object-contain" 
                    />
                  </div>
                  <span className="font-bold text-[8px] text-gray-900 leading-none">Juventus</span>
                </div>

              </div>
              <p className="font-mono text-[9px] text-red-600 font-bold">56&apos;</p>
            </div>

            {/* Barcelona vs Real Madrid */}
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

            {/* Bayern vs Dortmund */}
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
        </div>

      </main>
    </div>
  );
}

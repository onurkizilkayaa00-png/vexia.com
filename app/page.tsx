'use client';

import React, { useState, useEffect } from 'react';

export default function HeaderTestPage() {
  // The Atlantic 3 Aşamalı Scroll State'i
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 25) {
        setScrollStage(0); // 0. Aşama: En üst (Büyük V ve yazı logo alt alta)
      } else if (y >= 25 && y < 90) {
        setScrollStage(1); // 1. Aşama: Siyah üst şerit logonun üzerinden geçer
      } else {
        setScrollStage(2); // 2. Aşama: Sticky (V ikonu sola menünün yanına kayar)
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-[200vh] bg-white text-gray-900 font-serif antialiased relative">
      
      {/* 1. ÜST SİYAH ŞERİT (Ekrana sabit üst çizgi) */}
      <div className="w-full h-[3px] bg-black fixed top-0 left-0 z-50" />

      {/* 2. HEADER */}
      <header
        className={`w-full bg-white transition-all duration-300 z-40 border-b border-gray-200 ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-xs py-2"
            : "relative pt-4 pb-3 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            
            {/* SOL KISIM: Menü, Arama, Kategoriler (+ Scrolda Sola Kayan V Logosu) */}
            <div className="flex items-center space-x-6 bg-white font-sans">
              
              {/* 2. Scrolda Menünün Soluna Gelen V İkonu */}
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
              </div>

              <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black focus:outline-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className="text-gray-800 hover:text-black focus:outline-none">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Popular</span>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Latest</span>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Newsletters</span>
            </div>

            {/* ORTA KISIM: Logolar (The Atlantic Kaydırma Efekti) */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
              
              {/* Üst Kırmızı V İkonu */}
              <div
                className={`transition-all duration-300 flex items-center justify-center overflow-hidden pointer-events-auto ${
                  scrollStage === 0
                    ? "h-12 opacity-100 mb-1"
                    : scrollStage === 1
                    ? "h-5 opacity-50 mb-0.5 -translate-y-1"
                    : "h-0 opacity-0 overflow-hidden"
                }`}
              >
                <img src="/logo-v.png" alt="The Vexia V" className="h-full w-auto object-contain" />
              </div>

              {/* Yazı Logo */}
              <div className={`transition-all duration-300 pointer-events-auto ${scrollStage === 2 ? "h-5" : "h-6"}`}>
                <a href="/" className="block h-full">
                  <img src="/logo-text.png" alt="The Vexia Text" className="h-full w-auto object-contain" />
                </a>
              </div>
            </div>

            {/* SAĞ KISIM: Sign In & Subscribe */}
            <div className="flex items-center space-x-5 bg-white font-sans">
              <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitlendiğinde içerik kaymasın diye bırakılan boşluk */}
      {scrollStage === 2 && <div className="h-[70px]" />}

      {/* Scroll test edebilmen için geçici boş alan */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="text-2xl font-bold">Scroll test alanı (Aşağı kaydırarak header hareketini inceleyebilirsin)</h1>
        <p className="text-gray-600 mt-4">Bu sayfada sadece header ve üst şerit çalışmaktadır.</p>
      </div>

    </div>
  );
}

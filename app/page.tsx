'use client';

import React, { useState, useEffect } from 'react';

export default function HeaderOnly() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);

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

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-[200vh] bg-white text-gray-900 font-serif antialiased relative">
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className="w-full h-[3px] bg-black fixed top-0 left-0 z-50" />

      {/* 2. HEADER CONTAINER */}
      <header
        className={`w-full bg-white transition-all duration-300 z-40 border-b border-gray-200 ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative pt-6 pb-8 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          
          {/* Ortadan Geçen İnce Gri Çizgi */}
          {scrollStage !== 2 && (
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-200" />
          )}

          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[60px]">
            
            {/* SOL KISIM */}
            <div className="flex items-center space-x-5 bg-white pr-6 py-1 z-10 font-sans">
              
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

            {/* ORTA KISIM: LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10">
              
              <div
                className={`transition-all duration-300 flex items-center justify-center bg-white px-8 py-1 pointer-events-auto ${
                  scrollStage === 0
                    ? "h-24 md:h-32 opacity-100"
                    : scrollStage === 1
                    ? "h-10 opacity-50 -translate-y-2"
                    : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <a href="/" className="block h-full">
                  <img src="/logo.png" alt="The Vexia Logo" className="h-full w-auto object-contain" />
                </a>
              </div>

              <div
                className={`transition-all duration-300 bg-white px-4 pointer-events-auto ${
                  scrollStage === 2 ? "h-6 opacity-100 block" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <a href="/" className="block h-full">
                  <img src="/logo-text.png" alt="The Vexia Text" className="h-full w-auto object-contain" />
                </a>
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className="flex items-center space-x-5 bg-white pl-6 py-1 z-10 font-sans">
              <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
            </div>

          </div>
        </div>
      </header>

      {scrollStage === 2 && <div className="h-[75px]" />}

      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold">Scroll Test Alanı</h2>
        <p className="text-gray-500 mt-2">Aşağı kaydırdıkça logo geçişini kontrol edebilirsin.</p>
      </div>

    </div>
  );
}

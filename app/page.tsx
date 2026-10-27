"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [scrollState, setScrollState] = useState<"top" | "partial" | "compact">("top");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 40) {
        setScrollState("top");
      } else if (scrollY >= 40 && scrollY < 120) {
        setScrollState("partial");
      } else {
        setScrollState("compact");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full bg-white relative z-50">
      {/* 1. Üst Siyah Akıllı Şerit */}
      <div className="w-full h-1 bg-black fixed top-0 left-0 z-50" />

      {/* 2. Ana Header Alanı (Sticky) */}
      <div
        className={`w-full bg-white border-b border-gray-200 transition-all duration-300 ${
          scrollState === "compact" ? "fixed top-1 left-0 shadow-sm py-2" : "relative pt-3 pb-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between relative min-h-[48px]">
          
          {/* Sol Kısım: 2. Scrollda sola geçen 'A' İkonu + Menü + Arama + Kategoriler */}
          <div className="flex items-center space-x-4">
            
            {/* 2. SCROLL'DA SOLA GEÇEN "A" LOGOSU (logo-v.png) */}
            <div
              className={`transition-all duration-300 overflow-hidden flex items-center ${
                scrollState === "compact"
                  ? "w-7 opacity-100 mr-1"
                  : "w-0 opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src="/logo-v.png"
                alt="Logo V"
                width={28}
                height={40}
                className="object-contain"
                priority
              />
            </div>

            {/* Hamburger Menü */}
            <button className="p-1 hover:bg-gray-100 rounded-xs transition-colors">
              <svg className="w-6 h-6 stroke-black" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>

            {/* Arama İkonu */}
            <button className="p-1 hover:bg-gray-100 rounded-xs transition-colors">
              <svg className="w-5 h-5 stroke-black" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>

            {/* Menü Kategorileri */}
            <nav className="hidden md:flex items-center space-x-6 text-xs font-bold text-gray-900 tracking-wide">
              <a href="#" className="hover:underline">Popular</a>
              <a href="#" className="hover:underline">Latest</a>
              <a href="#" className="hover:underline">Newsletters</a>
            </nav>
          </div>

          {/* ORTA KISIM: DİNAMİK BÜYÜK LOGO VE YAZI LOGOSU */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-auto">
            
            {/* Büyük "A" Logosunun Yerleşimi (1. ve 2. Aşamalardaki Taşma & Gizlenme Mantığı) */}
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden flex justify-center ${
                scrollState === "top"
                  ? "h-20 -mt-5 opacity-100" // İlk görünüş: Siyah şerit üstüne hafif taşar
                  : scrollState === "partial"
                  ? "h-10 mt-0 opacity-100"  // 1. Scroll: Üst şerit logonun üzerine gelir
                  : "h-0 opacity-0 overflow-hidden" // 2. Scroll: Tamamen kaybolur (sola geçer)
              }`}
            >
              <Image
                src="/logo-v.png"
                alt="The Vexia Icon"
                width={60}
                height={85}
                className="object-contain"
                priority
              />
            </div>

            {/* Yazılı Logo (logo-text.png) */}
            <div
              className={`transition-all duration-300 ${
                scrollState === "compact" ? "h-6 scale-90" : "h-7 mt-1"
              }`}
            >
              <Image
                src="/logo-text.png"
                alt="The Vexia Text"
                width={160}
                height={30}
                className="object-contain h-full w-auto"
                priority
              />
            </div>
          </div>

          {/* Sağ Kısım: Üyelik & Butonlar */}
          <div className="flex items-center space-x-4 text-xs font-semibold">
            <a href="#" className="hidden sm:inline-block text-gray-800 hover:underline">Games</a>
            <a href="#" className="hidden sm:inline-block text-gray-800 hover:underline">Sign In</a>
            <button className="bg-[#e51937] hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xs transition-colors text-xs">
              Subscribe
            </button>
          </div>

        </div>
      </div>

      {/* Compact/Fixed modda sayfanın zıplamasını önlemek için boşluk bırakıcı */}
      {scrollState === "compact" && <div className="h-[60px]" />}
    </header>
  );
}

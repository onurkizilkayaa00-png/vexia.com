'use client';

import React, { useState, useEffect } from 'react';

export default function HeaderOnly() {
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 30) {
        setScrollStage(0); // Başlangıç: Tam logo ortada
      } else if (y >= 30 && y < 100) {
        setScrollStage(1); // 1. Scroll: Siyah çizgi logonun üzerine biner
      } else {
        setScrollStage(2); // 2. Scroll: Sticky header, V ikonu sola kayar
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-[200vh] bg-white text-gray-900 font-serif antialiased relative">
      
      {/* 1. ÜST SİYAH ŞERİT (Ekrana sabit en üst çizgi) */}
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
          
          {/* Ortadan Geçen İnce Gri Çizgi (Sadece Stage 0 ve 1'de görünür) */}
          {scrollStage !== 2 && (
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-200" />
          )}

          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[60px]">
            
            {/* SOL KISIM: Menü, Arama, Linkler (Beyaz Arka Plan Çizgiyi Kapatır) */}
            <div className="flex items-center space-x-5 bg-white pr-6 py-1 z-10 font-sans">
              
              {/* 2. Scrolda Menünün Soluna Gelen V İkonu */}

import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif">
      {/* ----------------- HEADER / NAVİGASYON ----------------- */}
      <header className="w-full bg-white pt-4 pb-8">
        {/* Çizginin ekran genişliğinde kesintisiz uzanması için tam genişlik container */}
        <div className="w-full px-4 sm:px-8 relative">
          
          {/* Tam Genişlikte Kesintisiz Arka Plan Çizgisi */}
          <div className="absolute inset-x-0 top-[60%] -translate-y-1/2 z-0 pointer-events-none border-t border-gray-300"></div>

          {/* İçerik Alanı - 3 Sütunlu Kesin Ortalama Grid Yapısı */}
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[160px]">
            
            {/* 1. SÜTUN: Sol Menü (Popular, Latest, Newsletters) */}
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-6">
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
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Popular</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Latest</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Newsletters</span>
              </div>
            </div>

            {/* 2. SÜTUN: Ortadaki Logo (Çizgiyi tam ortadan kesen editoryal yerleşim) */}
            <div className="flex justify-center">
              <div className="bg-white px-8 py-1 text-center">
                <a href="/" className="block">
                  <img 
                    src="/logo.png" 
                    alt="The Vexia Logo" 
                    className="h-28 md:h-36 w-auto object-contain mx-auto"
                  />
                </a>
              </div>
            </div>

            {/* 3. SÜTUN: Sağ Butonlar (Sign In & Subscribe) */}
            <div className="flex items-center justify-end">
              <div className="flex items-center space-x-6 bg-white pl-6 py-2 font-sans -translate-y-6">
                <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">
                  Sign In
                </a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">
                  Subscribe
                </a>
              </div>
            </div>

          </div>

        </div>
      </header>

      {/* ----------------- İÇERİK DÜZENİ (Referans Görselle Birebir Eşleşen Alan) ----------------- */}
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* SOL KOLON */}
          <div className="lg:col-span-3 space-y-8 border-r border-gray-200 pr-0 lg:pr-6">
            <article className="space-y-3 cursor-pointer group">
              <div className="bg-gray-100 mb-3 overflow-hidden rounded-xs">
                <img 
                  src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" 
                  alt="Parliament" 
                  className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
              <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Harnik / Getty</p>
              <h2 className="text-xl md:text-[22px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                Siding With Putin Is a Huge Mistake
              </h2>
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-900 font-sans pt-1">
                DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
              </p>
            </article>

            <hr className="border-gray-200" />

            <article className="space-y-3 cursor-pointer group">
              <h2 className="text-lg md:text-xl font-normal text-gray-900 leading-[1.25] group-hover:underline decoration-1 underline-offset-3">
                Mamdani Is the Centrist We&apos;ve Been Waiting For
              </h2>
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-900 font-sans pt-1">
                JONATHAN CHAIT
              </p>
            </article>
          </div>

          {/* ORTA MANŞET ALANI */}
          <div className="lg:col-span-6 space-y-6 lg:px-4">
            <article className="space-y-4 cursor-pointer group">
              <div className="overflow-hidden rounded-xs bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80" 
                  alt="Obama and leaders" 
                  className="w-full h-[420px] object-cover group-hover:opacity-95 transition-opacity"
                />
              </div>
              <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Caballero-Reynolds / AFP / Getty</p>

              <div className="text-center space-y-3 pt-2 px-2">
                <h1 className="text-4xl md:text-5xl lg:text-[52px] font-normal text-gray-900 leading-[1.1] group-hover:underline decoration-1 underline-offset-4">
                  America Is Now an Ally of Russia
                </h1>
                <p className="text-xl md:text-2xl text-gray-700 font-normal italic leading-relaxed">
                  Donald Trump has abandoned the Western order.
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-900 pt-2 font-sans">
                  TOM NICHOLS
                </p>
              </div>
            </article>
          </div>

          {/* SAĞ KOLON */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
            
            <article className="flex gap-4 items-start pb-6 border-b border-gray-200 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2">
                  Like <span className="italic">Yesteryear</span>, but Better
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-900 font-sans pt-1">
                  STEPHANIE HAYES
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-20 h-20 object-cover rounded-xs flex-shrink-0"
              />
            </article>

            <article className="flex gap-4 items-start pb-6 border-b border-gray-200 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2">
                  Decoupling From the U.S. Is Awkward
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-900 font-sans pt-1">
                  PHILIPPE LAGASSÉ
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-20 h-20 object-cover rounded-xs flex-shrink-0"
              />
            </article>

            <article className="flex gap-4 items-start pb-6 border-b border-gray-200 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2">
                  Maine Has Changed. Susan Collins Hasn&apos;t.
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-900 font-sans pt-1">
                  RUSSELL BERMAN
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-20 h-20 object-cover rounded-xs flex-shrink-0"
              />
            </article>

            <article className="flex gap-4 items-start pb-2 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2">
                  Democrats&apos; Sudden Revulsion Toward Big Tech
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-900 font-sans pt-1">
                  MICHAEL SCHERER
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-20 h-20 object-cover rounded-xs flex-shrink-0"
              />
            </article>

          </div>

        </div>
      </main>
    </div>
  );
}

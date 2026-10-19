import React from 'react';

export default function Home() {
  return (
    <>
      {/* Google Fonts - Playfair Display & Inter */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
        rel="stylesheet"
      />

      <div className="min-h-screen bg-white text-gray-900 font-serif">
        {/* ----------------- HEADER / NAVİGASYON ----------------- */}
        <header className="w-full bg-white pt-6 pb-8 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            
            <div className="relative flex items-center justify-between min-h-[140px]">
              
              {/* Sol Menü / Navigasyon (Z-index ile en üstte) */}
              <div className="flex items-center space-x-6 z-20 bg-white pr-6 font-sans">
                <button className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-700 cursor-pointer hover:text-black">Popular</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-700 cursor-pointer hover:text-black">Latest</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-700 cursor-pointer hover:text-black">Newsletters</span>
              </div>

              {/* Arka Plandaki Kesikli/Düz Çizgi (Sadece Logodan Sağa ve Sola Uzanan Sınırlı Alan) */}
              <div className="absolute inset-x-0 flex items-center justify-between px-48 pointer-events-none z-0" aria-hidden="true">
                <div className="w-[42%] border-t border-gray-300"></div>
                <div className="w-[42%] border-t border-gray-300"></div>
              </div>

              {/* ORTADAKİ LOGO (Çizgiyi Ortadan Kesen Beyaz Alan) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10 bg-white px-8 py-2">
                <a href="/" className="block">
                  <img 
                    src="/logo.png" 
                    alt="The Vexia Logo" 
                    className="h-28 md:h-36 w-auto object-contain"
                  />
                </a>
              </div>

              {/* Sağ Butonlar (Z-index ile en üstte) */}
              <div className="flex items-center space-x-5 z-20 bg-white pl-6 font-sans">
                <a href="#" className="text-xs font-semibold uppercase tracking-wider text-gray-700 hover:text-black hidden sm:inline">
                  Sign In
                </a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold uppercase tracking-[0.12em] px-4 py-2 rounded-xs">
                  Subscribe
                </a>
              </div>

            </div>
          </div>
        </header>

        {/* ----------------- İÇERİK DÜZENİ ----------------- */}
        <main className="max-w-7xl mx-auto px-4 pt-10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* SOL KOLON */}
            <div className="lg:col-span-3 space-y-8 border-r border-gray-200 pr-0 lg:pr-8">
              <article className="space-y-3 cursor-pointer group">
                <div className="bg-gray-100 mb-3 overflow-hidden rounded-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" 
                    alt="Parliament" 
                    className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                  />
                </div>
                <h2 
                  className="text-xl md:text-2xl font-normal text-gray-900 leading-[1.25] group-hover:underline decoration-1 underline-offset-3" 
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Siding With Putin Is a Huge Mistake
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500 font-sans">
                  DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
                </p>
              </article>

              <hr className="border-gray-200" />

              <article className="space-y-3 bg-gray-50/60 p-4

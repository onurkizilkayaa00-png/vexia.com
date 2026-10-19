import React from 'react';

export default function Home() {
  return (
    <>
      {/* The Atlantic Stili Editoryal Fontlar (Playfair Display) */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
        rel="stylesheet"
      />

      <div className="min-h-screen bg-white text-gray-900 font-serif">
        {/* ----------------- HEADER / NAVİGASYON ----------------- */}
        <header className="w-full bg-white pt-6 pb-8 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            
            {/* Üst Çizgi ve Logo Düzeni */}
            <div className="relative flex items-center justify-between h-28">
              
              {/* Sol Menü / Navigasyon */}
              <div className="flex items-center space-x-6 z-10 bg-white pr-6 font-sans">
                <button className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hidden md:inline">Popular</span>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hidden md:inline">Latest</span>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hidden md:inline">Newsletters</span>
              </div>

              {/* Arka Plandaki İnce Kesik Çizgi */}
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-300"></div>
              </div>

              {/* ORTADAKİ BÜYÜTÜLMÜŞ LOGO (Çizgiyi Kesen Büyüklükte) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10 bg-white px-6">
                <a href="/" className="block">
                  <img 
                    src="/logo.png" 
                    alt="The Vexia Logo" 
                    className="h-32 md:h-40 w-auto object-contain -my-4"
                  />
                </a>
              </div>

              {/* Sağ Butonlar */}
              <div className="flex items-center space-x-4 z-10 bg-white pl-6 font-sans">
                <a href="#" className="text-sm font-semibold text-gray-800 hover:text-black hidden sm:inline">
                  Sign In
                </a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-sm">
                  Subscribe
                </a>
              </div>

            </div>
          </div>
        </header>

        {/* ----------------- İÇERİK DÜZENİ (THE ATLANTIC GRID & TYPOGRAPHY) ----------------- */}
        <main className="max-w-7xl mx-auto px-4 pt-10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* SOL KOLON (3 Kolon Genişlik) */}
            <div className="lg:col-span-3 space-y-8 border-r border-gray-200 pr-0 lg:pr-6">
              <article className="space-y-3">
                <div className="bg-gray-100 mb-3 overflow-hidden rounded-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" 
                    alt="Parliament" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-gray-900 leading-snug hover:underline cursor-pointer tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Siding With Putin Is a Huge Mistake
                </h2>
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-sans">
                  DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
                </p>
              </article>

              <hr className="border-gray-200" />

              <article className="space-y-3 bg-gray-50 p-4 rounded-sm border border-gray-100">
                <h2 className="text-lg md:text-xl font-serif font-bold text-gray-900 leading-snug hover:underline cursor-pointer tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Mamdani Is the Centrist We’ve Been Waiting For
                </h2>
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-sans">
                  JONATHAN CHAIT
                </p>
              </article>
            </div>

            {/* ORTA MANŞET ALANI (6 Kolon Genişlik) */}
            <div className="lg:col-span-6 space-y-6">
              <article className="space-y-6">
                <div className="overflow-hidden rounded-sm bg-gray-100">
                  <img 
                    src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80" 
                    alt="Obama on phone" 
                    className="w-full h-[400px] object-cover"
                  />
                  <p className="text-[11px] text-gray-400 mt-1 text-right italic font-sans">Andrew Caballero-Reynolds / AFP / Getty</p>
                </div>

                <div className="text-center space-y-4 px-2">
                  <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-gray-900 leading-tight hover:underline cursor-pointer tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                    America Is Now an Ally of Russia
                  </h1>
                  <p className="text-xl md:text-2xl font-serif italic text-gray-700 font-normal">
                    Donald Trump has abandoned the Western order.
                  </p>
                  <p className="text-xs uppercase font-bold text-gray-500 tracking-widest pt-2 font-sans">
                    TOM NICHOLS
                  </p>
                </div>
              </article>
            </div>

            {/* SAĞ KOLON (3 Kolon Genişlik - LİSTE) */}
            <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
              
              <article className="flex gap-4 items-start pb-6 border-b border-gray-200">
                <div className="flex-1 space-y-1">
                  <h3 className="text-base font-serif font-bold text-gray-900 leading-snug hover:underline cursor-pointer" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Like <span className="italic">Yesteryear</span>, but Better
                  </h3>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-sans">
                    STEPHANIE HAYES
                  </p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                  alt="Profile" 
                  className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
                />
              </article>

              <article className="flex gap-4 items-start pb-6 border-b border-gray-200">
                <div className="flex-1 space-y-1">
                  <h3 className="text-base font-serif font-bold text-gray-900 leading-snug hover:underline cursor-pointer" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Decoupling From the U.S. Is Awkward
                  </h3>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-sans">
                    PHILIPPE LAGASSÉ
                  </p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" 
                  alt="Profile" 
                  className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
                />
              </article>

              <article className="flex gap-4 items-start pb-6 border-b border-gray-200">
                <div className="flex-1 space-y-1">
                  <h3 className="text-base font-serif font-bold text-gray-900 leading-snug hover:underline cursor-pointer" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Maine Has Changed. Susan Collins Hasn’t.
                  </h3>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-sans">
                    RUSSELL BERMAN
                  </p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" 
                  alt="Profile" 
                  className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
                />
              </article>

            </div>

          </div>
        </main>
      </div>
    </>
  );
}

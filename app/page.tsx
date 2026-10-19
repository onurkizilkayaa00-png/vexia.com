import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ----------------- HEADER / NAVİGASYON ----------------- */}
      <header className="w-full bg-white pt-6 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* The Atlantic Tarzı Kusursuz Grid Header */}
          <div className="relative grid grid-cols-3 items-center min-h-[140px] before:content-[''] before:absolute before:inset-x-0 before:top-1/2 before:-translate-y-1/2 before:border-t before:border-gray-300 before:z-0">
            
            {/* Sol Menü (Çizginin tam üzerinde yer alır, beyaz arka planı çizgiyi ortadan keser) */}
            <div className="relative z-10 flex items-center justify-start">
              <div className="bg-white pr-6 py-2 flex items-center space-x-6 font-sans">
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
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-700 cursor-pointer hover:text-black">Popular</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-700 cursor-pointer hover:text-black">Latest</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-700 cursor-pointer hover:text-black">Newsletters</span>
              </div>
            </div>

            {/* Ortadaki Logo (Çizgiyi tam ortadan keser) */}
            <div className="relative z-10 flex justify-center">
              <div className="bg-white px-8 py-2">
                <a href="/" className="block">
                  <img 
                    src="/logo.png" 
                    alt="The Vexia Logo" 
                    className="h-28 md:h-36 w-auto object-contain"
                  />
                </a>
              </div>
            </div>

            {/* Sağ Butonlar (Çizginin tam üzerinde yer alır, beyaz arka planı çizgiyi keser) */}
            <div className="relative z-10 flex items-center justify-end">
              <div className="bg-white pl-6 py-2 flex items-center space-x-5 font-sans">
                <a href="#" className="text-xs font-semibold uppercase tracking-wider text-gray-700 hover:text-black hidden sm:inline">
                  Sign In
                </a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold uppercase tracking-[0.12em] px-4 py-2 rounded-xs">
                  Subscribe
                </a>
              </div>
            </div>

          </div>

        </div>
      </header>

      {/* ----------------- İÇERİK DÜZENİ ----------------- */}
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16">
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
                style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
              >
                Siding With Putin Is a Huge Mistake
              </h2>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500 font-sans">
                DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
              </p>
            </article>

            <hr className="border-gray-200" />

            <article className="space-y-3 bg-gray-50 p-4 rounded-xs border border-gray-100 cursor-pointer group">
              <h2 
                className="text-lg md:text-xl font-normal text-gray-900 leading-[1.25] group-hover:underline decoration-1 underline-offset-3"
                style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
              >
                Mamdani Is the Centrist We&apos;ve Been Waiting For
              </h2>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500 font-sans">
                JONATHAN CHAIT
              </p>
            </article>
          </div>

          {/* ORTA MANŞET ALANI */}
          <div className="lg:col-span-6 space-y-6">
            <article className="space-y-6 cursor-pointer group">
              <div className="overflow-hidden rounded-xs bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80" 
                  alt="Obama on phone" 
                  className="w-full h-[400px] object-cover group-hover:opacity-95 transition-opacity"
                />
                <p className="text-[10px] text-gray-400 mt-1.5 text-right italic font-sans">Andrew Caballero-Reynolds / AFP / Getty</p>
              </div>

              <div className="text-center space-y-3 px-2">
                <h1 
                  className="text-4xl md:text-5xl lg:text-[52px] font-normal text-gray-900 leading-[1.12] group-hover:underline decoration-1 underline-offset-4"
                  style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
                >
                  America Is Now an Ally of Russia
                </h1>
                <p 
                  className="text-xl md:text-2xl text-gray-700 font-normal italic leading-relaxed"
                  style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
                >
                  Donald Trump has abandoned the Western order.
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-500 pt-1 font-sans">
                  TOM NICHOLS
                </p>
              </div>
            </article>
          </div>

          {/* SAĞ KOLON */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-8">
            
            <article className="flex gap-4 items-start pb-6 border-b border-gray-200 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 
                  className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2"
                  style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
                >
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </h3>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500 font-sans">
                  STEPHANIE HAYES
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-16 h-16 object-cover rounded-xs flex-shrink-0"
              />
            </article>

            <article className="flex gap-4 items-start pb-6 border-b border-gray-200 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 
                  className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2"
                  style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
                >
                  Decoupling From the U.S. Is Awkward
                </h3>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500 font-sans">
                  PHILIPPE LAGASSÉ
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-16 h-16 object-cover rounded-xs flex-shrink-0"
              />
            </article>

            <article className="flex gap-4 items-start pb-6 border-b border-gray-200 cursor-pointer group">
              <div className="flex-1 space-y-1">
                <h3 
                  className="text-base md:text-lg font-normal text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2"
                  style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', Times, serif" }}
                >
                  Maine Has Changed. Susan Collins Hasn&apos;t.
                </h3>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500 font-sans">
                  RUSSELL BERMAN
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" 
                alt="Profile" 
                className="w-16 h-16 object-cover rounded-xs flex-shrink-0"
              />
            </article>

          </div>

        </div>
      </main>
    </div>
  );
}

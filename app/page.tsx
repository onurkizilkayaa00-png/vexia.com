import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900" style={{ fontFamily: '"EB Garamond", Garamond, Georgia, serif', WebkitFontSmoothing: 'antialiased' }}>
      <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet" />

      <header className="w-full bg-white pt-6 pb-12">
        <div className="w-full px-4 sm:px-8 relative">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-300"></div>

          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
                <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
                <button type="button" aria-label="Search" className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </button>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Popular</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Latest</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Newsletters</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-white px-8 py-2">
                <a href="/" className="block"><img src="/logo.png" alt="The Vexia Logo" className="h-28 md:h-36 w-auto object-contain" /></a>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <div className="flex items-center space-x-5 bg-white pl-6 py-2 font-sans -translate-y-12">
                <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-2 pb-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-3 space-y-6 border-r border-gray-200 pr-0 lg:pr-6">
            <article className="space-y-2 cursor-pointer group pb-6 border-b border-gray-200">
              <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Harnik / Getty</p>
              <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">Siding With Putin Is a Huge Mistake</h2>
              <div className="pt-2 border-t border-gray-200">
                <p style={{ fontFamily: '"Logic Monospace", monospace' }} className="text-[13px] font-bold uppercase tracking-wider text-gray-900">DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR</p>
              </div>
            </article>

            <article className="space-y-2 cursor-pointer group pb-6">
              <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">Mamdani Is the Centrist We Have Been Waiting For</h2>
              <div className="pt-2 border-t border-gray-200">
                <p style={{ fontFamily: '"Logic Monospace", monospace' }} className="text-[13px] font-bold uppercase tracking-wider text-gray-900">JONATHAN CHAIT</p>
              </div>
            </article>
          </div>

          {/* ORTA MANŞET - ÜZERİNDE FARKLI RENKTE GRADIENT OVERLAY EFEKTİ OLAN KUTULAR */}
          <div className="lg:col-span-6 space-y-6 lg:px-4">
            
            {/* 1. Manşet: Mor / Bordo Tonlarında Gradient Overlay */}
            <article className="relative overflow-hidden rounded-xs cursor-pointer group p-8 min-h-[420px] flex flex-col justify-end text-white">
              <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80" alt="Obama and leaders" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3d1531]/95 via-[#5e1f4b]/80 to-[#2b0d23]/60 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-black/20"></div>
              </div>

              <div className="relative z-10 space-y-3">
                <p className="text-[10px] text-gray-300 font-sans tracking-wide">Andrew Caballero-Reynolds / AFP / Getty</p>
                <h1 className="text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4">America Is Now an Ally of Russia</h1>
                <p style={{ fontFamily: '"EB Garamond", Garamond, Georgia, serif', fontSize: '24px', lineHeight: '32px' }} className="font-normal not-italic text-gray-200">
                  Donald Trump has abandoned the Western order.
                </p>
                <div className="pt-2">
                  <p style={{ fontFamily: '"Logic Monospace", monospace' }} className="text-[13px] font-bold uppercase tracking-widest text-white">TOM NICHOLS</p>
                </div>
              </div>
            </article>

            {/* 2. Manşet: Yeşil Tonlarında Gradient Overlay */}
            <article className="relative overflow-hidden rounded-xs cursor-pointer group p-8 min-h-[360px] flex flex-col justify-end text-white">
              <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1508873696983-2df5c92091c7?auto=format&fit=crop&w=1200&q=80" alt="Police" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#143828]/95 via-[#1e4d38]/80 to-[#0e261c]/60 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-black/20"></div>
              </div>

              <div className="relative z-10 space-y-3">
                <p className="text-[10px] text-gray-300 font-sans tracking-wide">Bloomberg / Getty</p>
                <h2 className="text-[32px] font-normal leading-[1.15] group-hover:underline decoration-1 underline-offset-4">America Has a Police Shortage</h2>
                <p style={{ fontFamily: '"EB Garamond", Garamond, Georgia, serif', fontSize: '20px', lineHeight: '28px' }} className="font-normal not-italic text-gray-200">
                  Many Americans have decided that their country has too many police officers. In fact, it has too few.
                </p>
                <div className="pt-2">
                  <p style={{ fontFamily: '"Logic Monospace", monospace' }} className="text-[13px] font-bold uppercase tracking-widest text-white">MALCOLM GLADWELL</p>
                </div>
              </div>
            </article>

            {/* 3. Manşet: Sarı / Hardal Tonlarında Gradient Overlay */}
            <article className="relative overflow-hidden rounded-xs cursor-pointer group p-8 min-h-[360px] flex flex-col justify-end text-white">
              <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80" alt="Discussion" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4d3b0e]/95 via-[#735815]/80 to-[#362906]/60 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-black/20"></div>
              </div>

              <div className="relative z-10 space-y-3">
                <p className="text-[10px] text-gray-300 font-sans tracking-wide">The Atlantic</p>
                <h2 className="text-[32px] font-normal leading-[1.15] group-hover:underline decoration-1 underline-offset-4">Are We Too Political?</h2>
                <p style={{ fontFamily: '"EB Garamond", Garamond, Georgia, serif', fontSize: '20px', lineHeight: '28px' }} className="font-normal not-italic text-gray-200">
                  Long careers spent covering politicians have taught David Brooks and Jeffrey Goldberg the importance of putting politics in its place.
                </p>
                <div className="pt-2">
                  <p style={{ fontFamily: '"Logic Monospace", monospace' }} className="text-[13px] font-bold uppercase tracking-widest text-white">DAVID BROOKS</p>
                </div>
              </div>
            </article>

<header className="w-full bg-white pt-4 pb-6 border-b border-gray-100">
  <div className="max-w-7xl mx-auto px-4">
    {/* Üst Çizgi ve Logo Düzeni */}
    <div className="relative flex items-center justify-between h-24">
      
      {/* Sol Menü / Navigasyon */}
      <div className="flex items-center space-x-6 z-10 bg-white pr-4">
        <button className="text-gray-800 hover:text-black">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <button className="text-gray-800 hover:text-black">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <span className="text-xs font-bold uppercase tracking-wider text-gray-800 cursor-pointer hidden md:inline">Popular</span>
        <span className="text-xs font-bold uppercase tracking-wider text-gray-800 cursor-pointer hidden md:inline">Latest</span>
        <span className="text-xs font-bold uppercase tracking-wider text-gray-800 cursor-pointer hidden md:inline">Newsletters</span>
      </div>

      {/* Arka Plandaki İnce Kesik Çizgi (The Atlantic Stili) */}
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <div className="w-full border-t border-gray-300"></div>
      </div>

      {/* ORTADAKİ ORİJİNAL LOGO (Çizginin Tam Ortasına Oturur) */}
      <div className="absolute left-1/2 transform -translate-x-1/2 z-10 bg-white px-4">
        <a href="/" className="block">
          <img 
            src="/logo.png" 
            alt="The Vexia Logo" 
            className="h-20 md:h-24 w-auto object-contain"
          />
        </a>
      </div>

      {/* Sağ Butonlar */}
      <div className="flex items-center space-x-4 z-10 bg-white pl-4">
        <a href="#" className="text-sm font-semibold text-gray-800 hover:text-black hidden sm:inline">
          Sign In
        </a>
        <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-sm">
          Subscribe
        </a>
      </div>

    </div>
  </div>
</header>

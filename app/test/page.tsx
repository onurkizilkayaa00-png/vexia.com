'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Kategoriler
const categories = [
  { label: "World", href: "/category/world" },
  { label: "Business", href: "/category/business" },
  { label: "Technology", href: "/category/technology" },
  { label: "Politics", href: "/category/politics" },
  { label: "Sports", href: "https://vexiasports.com" },
  { label: "Entertainment", href: "/category/entertainment" },
  { label: "Lifestyle", href: "/category/lifestyle" }
];

// Akıştaki diğer haberler
const initialNewsList = [
  {
    id: 1,
    time: "12m ago",
    category: "Business",
    title: "Markets Rally as Tech Stocks Lead the Charge",
    description: "U.S. stocks rose on optimism about interest rate cuts and strong corporate earnings.",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
    href: "/category/business"
  },
  {
    id: 2,
    time: "18m ago",
    category: "Politics",
    title: "New Policy Moves Aim to Strengthen Economic Security",
    description: "The government unveils fresh measures to support households and businesses.",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/US_Capitol_West_Front.jpg/1200px-US_Capitol_West_Front.jpg",
    href: "/category/politics"
  },
  {
    id: 3,
    time: "25m ago",
    category: "Technology",
    title: "AI Breakthrough Brings New Possibilities",
    description: "Researchers unveil a more efficient model that could transform industries.",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    href: "/category/technology"
  },
  {
    id: 4,
    time: "32m ago",
    category: "Sports",
    title: "Underdogs Shock the League in Stunning Upset",
    description: "A remarkable performance seals a historic win for the underdogs.",
    img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80",
    href: "https://vexiasports.com"
  },
  {
    id: 5,
    time: "40m ago",
    category: "Entertainment",
    title: "Star Announces Highly Anticipated New Film",
    description: "Fans are buzzing after the surprise reveal at last night's event.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    href: "/category/entertainment"
  }
];

const moreNewsList = [
  {
    id: 6,
    time: "55m ago",
    category: "World",
    title: "Global Energy Summit Concludes with New Accord",
    description: "Delegates signed a landmark agreement on renewable investments for the next decade.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    href: "/category/world"
  },
  {
    id: 7,
    time: "1h ago",
    category: "Lifestyle",
    title: "The Shift Toward Minimalist Urban Living Spaces",
    description: "Architects explain why compact, multi-functional homes are becoming the standard.",
    img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
    href: "/category/lifestyle"
  }
];

export default function LatestNewsPage() {
  const [newsList, setNewsList] = useState(initialNewsList);
  const [hasMore, setHasMore] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const loadMore = () => {
    setNewsList((prev) => [...prev, ...moreNewsList]);
    setHasMore(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif selection:bg-red-600 selection:text-white">
      
      {/* 1. ÜST SİYAH İNCE ÇİZGİ */}
      <div className="w-full bg-black h-[3px]"></div>

      {/* 2. HEADER - Görseldeki Tasarıma Birebir Uyarlı */}
      <header className="w-full border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          
          {/* Logo / Gazete İsmi */}
          <Link href="/" className="text-2xl sm:text-3xl font-black tracking-tighter uppercase font-sans text-black">
            NewsDaily
          </Link>

          {/* Desktop Kategoriler Menüsü */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-sans font-medium text-gray-700">
            {categories.map((cat) => (
              <Link 
                key={cat.label} 
                href={cat.href} 
                className="hover:text-red-600 transition-colors flex items-center gap-1"
                {...(cat.href.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {cat.label}
                <svg className="w-3 h-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            ))}
          </nav>

          {/* Sağ İkonlar */}
          <div className="flex items-center space-x-4">
            <button aria-label="Search" className="p-1 text-gray-800 hover:text-black focus:outline-none cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button 
              aria-label="Menu" 
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1 text-gray-800 hover:text-black focus:outline-none cursor-pointer md:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobil Açılır Menü */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 px-4 py-3 grid grid-cols-2 gap-2 font-sans text-sm bg-gray-50">
            {categories.map((cat) => (
              <Link 
                key={cat.label} 
                href={cat.href} 
                onClick={() => setMenuOpen(false)}
                className="py-1.5 px-2 hover:text-red-600 font-medium"
                {...(cat.href.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* 3. BREAKING NEWS ŞERİDİ */}
      <div className="border-b border-gray-200 bg-gray-50/75 py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-sans">
          <div className="flex items-center space-x-3 overflow-hidden">
            <span className="bg-red-600 text-white font-bold px-2 py-0.5 rounded-xs text-[10px] tracking-wider uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              LIVE
            </span>
            <p className="truncate font-medium text-gray-800">
              <span className="font-bold text-red-600 mr-1">Breaking News:</span> 
              Global markets react to new economic data
            </p>
          </div>
          <div className="hidden sm:block text-gray-500 font-mono text-[11px] flex-shrink-0 ml-4">
            10:24 AM (EST)
          </div>
        </div>
      </div>

      {/* 4. MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 space-y-10">
        
        {/* Sayfa Başlığı ve Açıklaması */}
        <div className="space-y-2 border-b border-black pb-6">
          <h1 className="text-4xl sm:text-5xl font-normal font-serif tracking-tight text-black">
            Latest News
          </h1>
          <p className="text-gray-600 font-sans text-base">
            Stay informed with the latest updates from around the world.
          </p>
        </div>

        {/* ÜST ÖNE ÇIKAN BÜYÜK MANŞET (TOP FEATURED STORY) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-gray-200">
          
          {/* Sol: Büyük Görsel */}
          <div className="lg:col-span-7 overflow-hidden rounded-xs bg-gray-100 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" 
              alt="Manhattan Skyline" 
              className="w-full h-[320px] sm:h-[420px] object-cover group-hover:scale-102 transition-transform duration-500" 
            />
          </div>

          {/* Sağ: Manşet Metni */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="bg-red-600 text-white font-bold px-2 py-0.5 rounded-xs text-[10px] tracking-wider uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                LIVE
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-normal leading-tight font-serif hover:underline cursor-pointer text-gray-900">
              Global Leaders Commit to Stronger Climate Action
            </h2>
            
            <p className="text-gray-600 font-serif text-lg leading-relaxed">
              World leaders have renewed their commitment to accelerate climate action, pledging deeper emissions cuts in the years ahead.
            </p>
            
            <div className="flex items-center space-x-4 text-xs font-mono text-gray-500 pt-2 border-t border-gray-100">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                2m ago
              </span>
              <span>&bull;</span>
              <span className="font-bold text-gray-800 uppercase tracking-wider">World</span>
            </div>
          </div>

        </div>

        {/* KRONOLOJİK HABER AKIŞI (LATEST FEED LIST) */}
        <div className="divide-y divide-gray-200">
          {newsList.map((item) => (
            <article key={item.id} className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer">
              
              {/* Sol: Zaman ve Kategori */}
              <div className="md:col-span-2 space-y-1">
                <span className="text-red-600 font-mono font-bold text-sm block">
                  {item.time}
                </span>
                <span className="text-gray-600 font-sans text-xs uppercase tracking-wider font-semibold block">
                  {item.category}
                </span>
              </div>

              {/* Orta: Başlık ve Açıklama */}
              <div className="md:col-span-7 space-y-2">
                <h3 className="text-xl sm:text-2xl font-normal font-serif group-hover:underline leading-snug text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-serif text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Sağ: Thumbnail Görsel */}
              <div className="md:col-span-3 overflow-hidden rounded-xs bg-gray-100 h-28 sm:h-32">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

            </article>
          ))}
        </div>

        {/* LOAD MORE NEWS BUTONU */}
        {hasMore && (
          <div className="pt-8 flex justify-center">
            <button
              type="button"
              onClick={loadMore}
              className="px-8 py-3 rounded-full border border-gray-400 hover:border-black text-xs font-mono font-bold tracking-widest uppercase flex items-center space-x-2 transition-colors bg-white hover:bg-gray-50 cursor-pointer"
            >
              <span>Load More News</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-gray-200 bg-gray-50 py-10 font-sans text-xs text-gray-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} NewsDaily Inc. All Rights Reserved.</p>
          <div className="flex space-x-6 font-medium">
            <Link href="#" className="hover:text-black">Privacy Policy</Link>
            <Link href="#" className="hover:text-black">Terms of Service</Link>
            <Link href="#" className="hover:text-black">Contact</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}

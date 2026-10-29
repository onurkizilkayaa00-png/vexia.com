'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Üst slider manşet verileri (Koyu ve etkileyici görsellerle)
const heroSlides = [
  {
    id: 1,
    league: "LA LIGA",
    title: "Real Madrid, Liderliğini Sürdürüyor",
    desc: "La Liga'da heyecan devam ederken Real Madrid, son maçta aldığı galibiyetle zirvedeki yerini korudu.",
    img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80",
    match: { home: "Real Madrid", homeLogo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg", score: "2 - 0", away: "Barcelona", awayLogo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg", minute: "90'" }
  },
  {
    id: 2,
    league: "PREMIER LEAGUE",
    title: "Manchester City Claims Crucial Victory at Etihad",
    desc: "An intense battle for the championship race as City secures three vital points in stoppage time.",
    img: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1600&q=80",
    match: { home: "Man City", homeLogo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg", score: "3 - 1", away: "Chelsea", awayLogo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg", minute: "FT" }
  },
  {
    id: 3,
    league: "UEFA CHAMPIONS LEAGUE",
    title: "Night of Surprises in European Giants Clash",
    desc: "Under the lights of Champions League, tactical masterclasses and late goals thrilled football fans worldwide.",
    img: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=80",
    match: { home: "Inter", homeLogo: "https://upload.wikimedia.org/wikipedia/en/0/05/FC_Internazionale_Milano_2021.svg", score: "3 - 2", away: "Bayern", awayLogo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%29.svg", minute: "81'" }
  }
];

// Üst logolu branş menüsü
const sportsNavItems = [
  { name: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg" },
  { name: "LaLiga", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
  { name: "Serie A", logo: "https://upload.wikimedia.org/wikipedia/en/e/e9/Serie_A_logo_%282019%29.svg" },
  { name: "Bundesliga", logo: "https://upload.wikimedia.org/wikipedia/commons/d/df/Bundesliga_logo_%282017%29.svg" },
  { name: "Ligue 1", logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Ligue_1_Uber_Eats_logo.svg" },
  { name: "UEFA Champions League", logo: "https://upload.wikimedia.org/wikipedia/en/f/f4/UEFA_Champions_League_logo_2.svg" },
  { name: "NBA", logo: "https://upload.wikimedia.org/wikipedia/en/0/03/National_Basketball_Association_logo.svg" },
  { name: "EuroLeague", logo: "https://upload.wikimedia.org/wikipedia/en/9/91/EuroLeague_Logo.svg" },
  { name: "Formula 1", logo: "https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg" },
  { name: "ATP Tour", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/ATP_Tour_logo.svg" },
  { name: "WTA", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b3/WTA_Logo.svg" },
  { name: "MotoGP", logo: "https://upload.wikimedia.org/wikipedia/commons/df/df/MotoGP_logo.svg" }
];

// Top Stories yan haberler
const topStoriesSide = [
  { id: 1, tag: "NBA", title: "Playoff Race Heats Up in the East", time: "3 hours ago", img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=400&q=80" },
  { id: 2, tag: "FORMULA 1", title: "Verstappen Wins in Spain After Thrilling Duel", time: "5 hours ago", img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80" },
  { id: 3, tag: "TENNIS", title: "Alcaraz Reaches Rome Final in Straight Sets", time: "7 hours ago", img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=400&q=80" },
  { id: 4, tag: "BASKETBALL", title: "Anadolu Efes Clinches Crucial Win in Final Seconds", time: "9 hours ago", img: "https://images.unsplash.com/photo-1519766304817-4f37bda74a26?auto=format&fit=crop&w=400&q=80" }
];

// Efsane Sporcular (4'lü dikey short tarzı kutular)
const legendShorts = [
  { id: 1, title: "Legends Never Die: The Unforgettable Moments", desc: "Reliving the greatest athletic achievements in history.", img: "https://images.unsplash.com/photo-1517649763962-0c6232660102?auto=format&fit=crop&w=600&q=80" },
  { id: 2, title: "Mindset of a Winner: Inside the Training", desc: "How legends built their unmatched legacy through discipline.", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80" },
  { id: 3, title: "The Championship DNA That Shaped Decades", desc: "Analyzing tactical genius and clutch performances.", img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80" },
  { id: 4, title: "Beyond the Court: Iconic Cultural Impact", desc: "When sports transcend boundaries and redefine culture.", img: "https://images.unsplash.com/photo-1517649763962-0c6232660102?auto=format&fit=crop&w=600&q=80" }
];

// Puan durumu verileri
const standingsData = [
  { pos: 1, name: "Real Madrid", p: 32, w: 26, d: 5, l: 1, gd: "+52", pts: 83, logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" },
  { pos: 2, name: "Barcelona", p: 32, w: 24, d: 4, l: 4, gd: "+45", pts: 76, logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
  { pos: 3, name: "Girona", p: 33, w: 21, d: 6, l: 6, gd: "+24", pts: 69, logo: "https://upload.wikimedia.org/wikipedia/en/9/90/Girona_FC_Logo.svg" },
  { pos: 4, name: "Atlético Madrid", p: 32, w: 20, d: 4, l: 8, gd: "+20", pts: 64, logo: "https://upload.wikimedia.org/wikipedia/en/c/c1/Atletico_Madrid_Logo_2024.svg" },
  { pos: 5, name: "Athletic Bilbao", p: 32, w: 17, d: 8, l: 7, gd: "+18", pts: 59, logo: "https://upload.wikimedia.org/wikipedia/en/9/98/Athletic_Club_Bilbao_logo.svg" }
];

// Canlı skor şeridi verileri
const liveMatches = [
  { id: 1, league: "LA LIGA", score: "2 - 0", home: { name: "Real Madrid", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" }, away: { name: "Barcelona", logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" }, min: "78'" },
  { id: 2, league: "SÜPER LİG", score: "1 - 0", home: { name: "Galatasaray", logo: "https://upload.wikimedia.org/wikipedia/commons/4/49/Galatasaray_SK_football_logo.png" }, away: { name: "Fenerbahçe", logo: "https://upload.wikimedia.org/wikipedia/tr/archive/8/86/20210127193236%21Fenerbah%C3%A7e_SK.png" }, min: "62'" },
  { id: 3, league: "CHAMPIONS LEAGUE", score: "3 - 2", home: { name: "Inter", logo: "https://upload.wikimedia.org/wikipedia/en/0/05/FC_Internazionale_Milano_2021.svg" }, away: { name: "Bayern", logo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%29.svg" }, min: "81'" },
  { id: 4, league: "PREMIER LEAGUE", score: "1 - 1", home: { name: "Man City", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" }, away: { name: "Arsenal", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" }, min: "64'" },
  { id: 5, league: "SERIE A", score: "2 - 1", home: { name: "Juventus", logo: "https://upload.wikimedia.org/wikipedia/en/d/d2/Juventus_FC_The_Black_White_Stripe_Logo.svg" }, away: { name: "Milan", logo: "https://upload.wikimedia.org/wikipedia/en/d/d0/AC_Milan_Logo.svg" }, min: "90'" }
];

export default function SportsPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Otomatik slider geçişi
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans pb-20 selection:bg-red-600 selection:text-white">
      
      {/* ÜST SİYAH ÇİZGİ */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* HEADER & NAVIGATION */}
      <header className="w-full bg-white border-b border-gray-200 pt-4 pb-3 sticky top-[3px] z-40">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          {/* Sol İkonlar */}
          <div className="flex items-center space-x-5">
            <button aria-label="Menu" className="text-gray-800 hover:text-black cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button aria-label="Search" className="text-gray-800 hover:text-black cursor-pointer">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* SPORTS LOGO VE TERS SLASH */}
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-6 bg-black inline-block -skew-x-12"></span>
            <span className="text-2xl font-black tracking-wider text-black font-sans uppercase">SPORTS</span>
          </div>

          {/* Sağ İkonlar */}
          <div className="flex items-center space-x-4 font-sans">
            <a href="#" className="text-xs font-semibold text-gray-900 hover:opacity-75">Sign In</a>
            <a href="#" className="bg-red-600 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
          </div>

        </div>

        {/* ALT BRANŞ LOGOLU KAYDIRILABİLİR ŞERİT */}
        <div className="max-w-7xl mx-auto px-4 mt-3 pt-3 border-t border-gray-100 overflow-x-auto scrollbar-none flex space-x-6 items-center">
          {sportsNavItems.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-2 flex-shrink-0 cursor-pointer group hover:opacity-80">
              <img src={item.logo} alt={item.name} className="w-5 h-5 object-contain" />
              <span className="text-xs font-bold text-gray-800 group-hover:text-black font-mono">{item.name}</span>
            </div>
          ))}
        </div>
      </header>

      {/* 1. TAM GENİŞLİKTE SLIDER MANŞET (Koyu Görseller) */}
      <section className="w-full bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        <img 
          src={slide.img} 
          alt={slide.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-opacity duration-1000"
        />

        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[420px]">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-1 h-3.5 bg-red-600 inline-block"></span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-red-500">{slide.league}</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-serif font-normal leading-tight text-white">
              {slide.title}
            </h1>

            <p className="text-gray-300 text-base sm:text-lg max-w-xl font-serif">
              {slide.desc}
            </p>

            <div className="pt-2">
              <Link href="#" className="inline-flex items-center space-x-2 bg-white text-black font-mono text-xs font-bold px-5 py-2.5 rounded-xs hover:bg-gray-100 transition-colors">
                <span>Read Article</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Sağ Tarafta Maç Skoru Kartı */}
          <div className="lg:col-span-5 flex justify-lg-end">
            <div className="bg-black/70 backdrop-blur-md border border-white/10 p-5 rounded-lg w-full max-w-sm space-y-4 shadow-2xl">
              <div className="flex justify-between items-center text-xs font-mono text-gray-400 border-b border-white/10 pb-2">
                <span>{slide.league}</span>
                <span className="text-red-500 font-bold">{slide.match.minute}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={slide.match.homeLogo} alt={slide.match.home} className="w-8 h-8 object-contain" />
                  <span className="font-bold text-sm">{slide.match.home}</span>
                </div>
                <span className="text-xl font-mono font-black bg-white/10 px-3 py-1 rounded">{slide.match.score}</span>
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-sm text-right">{slide.match.away}</span>
                  <img src={slide.match.awayLogo} alt={slide.match.away} className="w-8 h-8 object-contain" />
                </div>
              </div>
              <div className="text-center text-[10px] font-mono text-gray-400 pt-1">
                Match Result / Live Score Update
              </div>
            </div>
          </div>

        </div>

        {/* Slider Noktaları */}
        <div className="absolute bottom-4 left-4 z-30 flex space-x-2">
          {heroSlides.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all ${currentSlide === idx ? 'w-8 bg-red-600' : 'w-3 bg-white/40'}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ANA İÇERİK CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 mt-12 space-y-16">

        {/* TOP STORIES SECTION (Ana Manşet + Yan Haberler + Puan Tablosu) */}
        <section className="space-y-6">
          <div className="flex items-center space-x-2 border-b border-black pb-2">
            <span className="w-1 h-5 bg-red-600 inline-block -skew-x-12"></span>
            <h2 className="text-xl font-bold font-sans uppercase tracking-tight text-gray-900">Top Stories</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Büyük Sol Manşet */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="#" className="block group space-y-3">
                <div className="overflow-hidden rounded-xs bg-gray-900 relative h-[320px]">
                  <img 
                    src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80" 
                    alt="Madrid Momentum" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute top-3 left-3 bg-red-600 text-white font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
                    La Liga
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-gray-900 group-hover:underline leading-snug">
                  Madrid's Momentum Continues After Thrilling Win
                </h3>
                <p className="text-gray-600 text-sm font-serif line-clamp-2">
                  Real Madrid remain at the top of La Liga as they secure another vital win in the race for the title.
                </p>
                <div className="flex items-center space-x-4 text-xs font-mono text-gray-500 pt-1">
                  <span>12 min ago</span>
                  <span>&bull;</span>
                  <span>24 comments</span>
                </div>
              </Link>
            </div>

            {/* Ortadaki 4 Dikey/Kare Haber */}
            <div className="lg:col-span-4 space-y-4 divide-y divide-gray-200">
              {topStoriesSide.map((story) => (
                <Link key={story.id} href="#" className="block group pt-4 first:pt-0">
                  <div className="flex space-x-4 items-center">
                    <div className="w-24 h-20 flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                      <img src={story.img} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest">{story.tag}</span>
                      <h4 className="text-sm font-serif font-normal text-gray-900 group-hover:underline leading-snug line-clamp-2">
                        {story.title}
                      </h4>
                      <p className="text-[10px] font-mono text-gray-500">{story.time}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Sağ Sütun: Puan Durumu Tablosu */}
            <div className="lg:col-span-3 bg-gray-50 border border-gray-200 p-4 rounded-xs space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="font-serif font-bold text-sm text-gray-900">Premier League</h3>
                <span className="text-xs font-mono text-gray-500">&darr;</span>
              </div>
              <div className="grid grid-cols-[20px_1fr_24px_32px_28px] text-[10px] font-mono font-bold text-gray-400 border-b border-gray-200 pb-1">
                <span>#</span>
                <span>Club</span>
                <span className="text-center">P</span>
                <span className="text-center">GD</span>
                <span className="text-right">Pts</span>
              </div>
              <div className="space-y-2 font-sans">
                {standingsData.map((team) => (
                  <div key={team.pos} className="grid grid-cols-[20px_1fr_24px_32px_28px] items-center text-xs py-1 hover:bg-white px-1 rounded">
                    <span className="font-mono font-bold text-gray-900">{team.pos}</span>
                    <div className="flex items-center space-x-2 truncate">
                      <img src={team.logo} alt={team.name} className="w-4 h-4 object-contain" />
                      <span className="truncate font-semibold text-gray-800">{team.name}</span>
                    </div>
                    <span className="text-center font-mono text-gray-600">{team.p}</span>
                    <span className="text-center font-mono text-gray-600">{team.gd}</span>
                    <span className="text-right font-mono font-bold text-gray-900">{team.pts}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 text-center border-t border-gray-200">
                <Link href="#" className="text-xs font-mono font-bold text-black uppercase hover:underline">View Full Table &rarr;</Link>
              </div>
            </div>

          </div>
        </section>

        {/* 4'LÜ DİKEY SHORTS TARZI KUTULAR (Michael Jordan Efsaneleri) */}
        <section className="space-y-6">
          <div className="flex items-center space-x-2 border-b border-black pb-2">
            <span className="w-1 h-5 bg-red-600 inline-block -skew-x-12"></span>
            <h2 className="text-xl font-bold font-sans uppercase tracking-tight text-gray-900">Legendary Moments & Shorts</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {legendShorts.map((item) => (
              <div key={item.id} className="relative h-[420px] rounded-lg overflow-hidden group cursor-pointer shadow-md bg-black">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                <div className="absolute top-4 left-4">
                  <span className="bg-red-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
                    LEGENDS
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 space-y-3 text-white">
                  <h3 className="text-xl font-serif font-normal leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 font-serif line-clamp-2">
                    {item.desc}
                  </p>
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-red-600 transition-colors">
                    <span className="text-sm">&rarr;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* SAYFANIN EN ALTINDA STICKY CANLI SKORLAR ŞERİDİ */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 text-white border-t border-gray-800 py-3 shadow-2xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between overflow-x-auto scrollbar-none space-x-6">
          
          <div className="flex items-center space-x-2 flex-shrink-0 pr-4 border-r border-gray-800">
            <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping"></span>
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-white">LIVE SCORES</span>
          </div>

          <div className="flex items-center space-x-6 overflow-x-auto scrollbar-none py-1">
            {liveMatches.map((match) => (
              <div key={match.id} className="flex items-center space-x-3 bg-gray-900/80 border border-gray-800 px-3 py-1.5 rounded flex-shrink-0">
                <span className="text-[10px] font-mono font-bold text-gray-400">{match.league}</span>
                <div className="flex items-center space-x-1.5">
                  <img src={match.home.logo} alt={match.home.name} className="w-4 h-4 object-contain" />
                  <span className="text-xs font-bold">{match.home.name}</span>
                </div>
                <span className="bg-red-600 text-white font-mono text-xs px-2 py-0.5 font-bold rounded">{match.score}</span>
                <div className="flex items-center space-x-1.5">
                  <span className="text-xs font-bold">{match.away.name}</span>
                  <img src={match.away.logo} alt={match.away.name} className="w-4 h-4 object-contain" />
                </div>
                <span className="text-[10px] font-mono text-red-400 font-semibold">{match.min}</span>
              </div>
            ))}
          </div>

        </div>
      </footer>

    </div>
  );
}

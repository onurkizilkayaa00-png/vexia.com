'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// Video Story Veritabanı
const videoExplainers = [
  {
    id: 1,
    title: "European Security Council: New idea or a repackaged hybrid toolbox?",
    duration: "02:29",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "The EU agrees on new Return Order, longer detention and return hubs",
    duration: "02:42",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "What does it mean to be an ‘associate member’ of the EU?",
    duration: "02:36",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "The 'EU Kids Act' targets addictive apps to protect children online",
    duration: "02:14",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "EU digital wallet: 24 members will miss deadline",
    duration: "02:43",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    title: "Quantum computing breakthrough in European research centers",
    duration: "03:10",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    badge: "TECH",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

// Haber Veritabanı
const articlesData: Record<string, {
  category: string;
  title: string;
  subtitle: string;
  author: string;
  authorBio: string;
  authorImg: string;
  date: string;
  source: string;
  img: string;
  content: string[];
}> = {
  "1": {
    category: "CULTURE",
    title: "How the Rabbit Revolution Went Too Far",
    subtitle: "The golden age of vibrators is not what it seems.",
    author: "SARAH NEPOLA",
    authorBio: "Sarah Nepola is a staff writer at The Vexia covering culture and modern society.",
    authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by Adam Maida / The Vexia",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1600&q=80",
    content: [
      "The landscape of modern wellness and intimate technology has shifted dramatically over the past decade. What began as niche innovation quickly blossomed into a multi-billion-dollar cultural phenomenon.",
      "As market saturation increased, so did the complexity of consumer expectations. Engineers and designers found themselves pushing boundaries not just in functionality, but in aesthetic and psychological integration.",
      "Yet, every revolution carries unintended consequences. When a product category moves from taboo to mainstream overnight, the regulatory frameworks and cultural norms often struggle to keep pace.",
      "Looking forward, the industry faces a reckoning. The challenge is no longer about disruption for its own sake, but about sustainable, ethical growth that respects consumer well-being above rapid commercial expansion."
    ]
  },
  "2": {
    category: "POLITICS",
    title: "America Has a Police Shortage",
    subtitle: "Many Americans have decided that their country has too many police officers.",
    author: "MALCOLM GLADWELL",
    authorBio: "Malcolm Gladwell is a contributing writer at The Vexia and author of several bestselling books.",
    authorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 22, 2026, 11 AM ET",
    source: "Bloomberg / Getty",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    content: [
      "For generations, the debate surrounding law enforcement recruitment and retention focused primarily on funding, training hours, and community outreach programs.",
      "Today, however, a more profound philosophical question looms over municipal governments nationwide: Are we deploying public safety resources effectively, or has the footprint of policing grown too large?",
      "In cities across the country, recruitment numbers continue to plunge, prompting departments to rethink patrol strategies and administrative duties.",
      "This shortage, while viewed by some as a crisis in civic order, is seen by others as a unique historic opportunity to restructure civil governance from the ground up."
    ]
  }
};

export default function ArticleDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const videoScrollRef = useRef<HTMLDivElement>(null);

  // Sağ kenar okuma takip çubuğu hesaplaması
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollVideos = (direction: 'left' | 'right') => {
    if (videoScrollRef.current) {
      const { scrollLeft, clientWidth } = videoScrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      videoScrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Varsayılan Makale
  const article = articlesData[id] || {
    category: "NATIONAL SECURITY",
    title: "The Man in the Middle of Trump’s Deeply Conflicted Ukraine Policy",
    subtitle: "CIA Director John Ratcliffe leads an agency that’s at war with Russia, even as Trump makes nice with Putin.",
    author: "Shane Harris",
    authorBio: "Shane Harris is a staff writer at The Vexia covering national security and intelligence.",
    authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by The Vexia*",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/17/Donald_Trump_%2853951823882%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original",
    content: [
      "DONALD TRUMP AND VOLODYMYR ZELENSKY have never enjoyed a warm relationship, or even a stable one. But last week, it hit a new low. Trump called on the Ukrainian people to elect a new president, describing Zelensky as “more difficult to deal with” than Vladimir Putin. He accused Zelensky of prolonging Ukraine’s war with Russia. “He says he wants to settle, but he doesn’t,” Trump told Newsmax, without mentioning that it was Putin who started the war nearly five years ago. “Zelensky is not a good guy for us to deal with.”",
      "Behind the scenes, intelligence officials and national security advisors are attempting to navigate an unprecedented policy divide. While official posture remains committed to NATO frameworks, executive directives frequently challenge established intelligence assessments.",
      "The result is a national security apparatus operating on dual tracks: routine defense cooperation continues uninterrupted on paper, while high-level diplomatic channels signal potential retreats from long-standing European commitments.",
      "As military analysts evaluate the winter readiness of frontline forces, political observers in Washington and European capitals remain glued to every shift in administration rhetoric, wondering whether the foundation of post-WWII security can survive another season of turbulence."
    ]
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative selection:bg-red-600 selection:text-white">

      {/* SAĞ TARAFTAKİ DİKEY OKUMA İLERLEME ÇUBUĞU (RED SIDE READING BAR) */}
      <div className="fixed right-64 top-32 w-[3px] h-[80vh] bg-gray-200 z-50 hidden xl:block rounded-full overflow-visible">
        <div 
          className="bg-red-600 w-full transition-all duration-150 ease-out relative rounded-full"
          style={{ height: `${scrollProgress}%` }}
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-600 rounded-full shadow-md"></div>
        </div>
      </div>

      {/* BLURRED BACKGROUND CONTAINER WHEN COMMENTS OPEN */}
      <div className={`transition-all duration-300 ${isCommentsOpen ? 'filter blur-md pointer-events-none select-none' : ''}`}>
        
        {/* PERSISTENT HEADER (ANA SAYFADAKİ SCROLL SONRASI MENÜ İLE BİREBİR AYNI YAPIDA) */}
        <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-40 py-2 shadow-xs">
          <div className="w-full px-4 sm:px-8 relative">
            <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
              
              {/* SOL KISIM */}
              <div className="flex items-center space-x-5 bg-white pr-4 py-1 z-10 font-sans">
                <div className="flex items-center overflow-hidden w-6 opacity-100 mr-2">
                  <Link href="/" className="flex items-center">
                    <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain cursor-pointer" />
                  </Link>
                </div>

                <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black focus:outline-none cursor-pointer">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                <button type="button" aria-label="Search" className="text-gray-800 hover:text-black focus:outline-none cursor-pointer">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Popular</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Latest</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">GAMES</span>
              </div>

              {/* ORTA KISIM: TEXT LOGO */}
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center bg-white px-4 pointer-events-auto h-6 opacity-100 z-10">
                <Link href="/" className="block">
                  <img src="/logo-text.png" alt="The Vexia Text" className="h-5 w-auto object-contain" />
                </Link>
              </div>

              {/* SAĞ KISIM */}
              <div className="flex items-center space-x-5 bg-white pl-4 py-1 z-10 font-sans">
                <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
              </div>

            </div>
          </div>
        </header>

        {/* TOP SECTION: NARROW CONTAINER FOR TITLE */}
        <section className="max-w-3xl mx-auto px-4 pt-10 pb-6">
          <div className="mb-4">
            <span className="text-[11px] font-sans font-bold tracking-widest text-red-600 uppercase">
              {article.category}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-[36px] sm:text-[46px] font-normal text-gray-900 leading-[1.12] tracking-tight">
              {article.title}
            </h1>

            <p className="text-[20px] sm:text-[23px] leading-[28px] sm:leading-[32px] text-gray-800 font-normal">
              {article.subtitle}
            </p>

            <div className="pt-2">
              <p className="font-sans text-[14px] font-semibold text-gray-900">
                By {article.author}
              </p>
            </div>
          </div>
        </section>

        {/* WIDE IMAGE SECTION */}
        <section className="max-w-5xl mx-auto px-4 mb-8">
          <div className="overflow-hidden bg-gray-100 shadow-sm">
            <img 
              src={article.img} 
              alt={article.title} 
              className="w-full h-auto max-h-[620px] object-cover" 
            />
          </div>
          <p className="text-[10px] text-gray-500 font-sans tracking-wide mt-2">
            {article.source}
          </p>

          {/* DATE & DISCUSS BAR */}
          <div className="border-y border-gray-200 py-3 mt-4 flex flex-wrap items-center justify-between text-[11px] font-sans text-gray-700 font-medium tracking-wider">
            <div className="uppercase">
              {article.date}
            </div>

            <div className="flex items-center space-x-6 uppercase">
              <button type="button" className="hover:text-black flex items-center space-x-1 cursor-pointer">
                <span>SHARE</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>

              <button 
                type="button" 
                onClick={() => setIsCommentsOpen(true)}
                className="hover:text-black flex items-center space-x-1 cursor-pointer bg-gray-100 px-2 py-1 rounded border border-gray-300"
              >
                <span>DISCUSS</span>
                <span className="bg-black text-white px-1.5 py-0.5 rounded-full text-[10px] font-bold">42</span>
              </button>

              <button type="button" className="hover:text-black flex items-center space-x-1 cursor-pointer">
                <span>SAVE</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* ARTICLE BODY */}
        <main className="max-w-3xl mx-auto px-4 pb-12">
          <div className="space-y-6 text-[19px] sm:text-[21px] leading-[32px] sm:leading-[34px] text-gray-900 font-serif">
            {article.content.map((paragraph, index) => {
              if (index === 0) {
                const firstLetter = paragraph.charAt(0);
                const restOfParagraph = paragraph.slice(1);

                return (
                  <p key={index} className="clearfix">
                    <span className="float-left text-[68px] leading-[54px] pt-2 pr-3 pb-1 font-serif font-bold text-black select-none">
                      {firstLetter}
                    </span>
                    {restOfParagraph}
                  </p>
                );
              }

              return (
                <p key={index}>
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* VIEW DISCUSSION BUTTON AT END OF ARTICLE */}
          <div className="my-12 text-center">
            <button
              type="button"
              onClick={() => setIsCommentsOpen(true)}
              className="w-full bg-[#222] hover:bg-black text-white font-sans text-xs font-bold uppercase tracking-widest py-3 px-6 rounded transition-colors flex items-center justify-center space-x-3 cursor-pointer"
            >
              <span>View Discussion</span>
              <span className="bg-white text-black px-2 py-0.5 rounded-full text-[11px] font-bold">42</span>
            </button>
          </div>
        </main>

        {/* MOST POPULAR SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-12 border-t border-gray-300 font-serif">
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-black">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className="text-xl font-bold font-sans tracking-tight uppercase text-gray-900">
                MOST POPULAR
              </h2>
            </div>
            <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
              VIEW ALL &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* SOL BLOK: 3 DİKEY ÖNE ÇIKAN KART (MOBİLDE GİZLENDİ: 'hidden sm:grid') */}
            <div className="hidden sm:grid lg:col-span-6 grid-cols-1 sm:grid-cols-3 gap-4 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-6">
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" 
                    alt="Global Economics" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">ECONOMY</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    How Central Banks Are Re-Engineering Global Inflation Controls
                  </h3>
                </div>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80" 
                    alt="Artificial Intelligence" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">TECH & AI</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    What Should You Do With Your Money in the Age of AI?
                  </h3>
                </div>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" 
                    alt="Geopolitics" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">WORLD AFFAIRS</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Silent Diplomatic Shifts Reshaping Eastern Europe
                  </h3>
                </div>
              </div>
            </div>

            {/* SAĞ BLOK: 6'LI IZGARA HABER LİSTESİ */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" alt="Immigration Reform" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    When ICE Comes for a MAGA Supporter
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">CONOR FRIEDERSDORF</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80" alt="Aviation Tech" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Pants That Define the Cool Millennial Mom
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">LILY MEYER</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" alt="Elections" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Israeli Election Results Hazy, Try Again
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">GRAEME WOOD</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80" alt="Workplace" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Why So Many Men Aren’t Working Anymore
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">KEITH HUMPHREYS</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=400&q=80" alt="Diplomacy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Collapse of Cuba and What Comes Next
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">ROBERT F. WORTH</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" alt="Leadership" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Limits of ‘Radical Transparency’ in Modern Media
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">MARK LEIBOVICH</p>
                </div>
              </Link>
            </div>

          </div>
        </section>

        {/* SHORTS VIDEO BÖLÜMÜ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-12 border-t border-gray-300 space-y-6">
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-sans text-gray-900 tracking-tight">
              Shorts Video
            </h2>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scrollVideos('left')}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div 
              ref={videoScrollRef}
              className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videoExplainers.map((video) => (
                <div 
                  key={video.id} 
                  onClick={() => setActiveVideo({ title: video.title, embedUrl: video.embedUrl })}
                  className={`flex-none w-[150px] h-[240px] sm:w-[240px] sm:h-[380px] relative rounded-lg overflow-hidden group/card cursor-pointer shadow-sm border border-gray-200 ${video.bg}`}
                >
                  <img 
                    src={video.img} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" 
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center space-x-2">
                    <span className="bg-yellow-400 text-black text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                      {video.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 space-y-1.5 sm:space-y-2 text-white font-sans">
                    <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-3">
                      {video.title}
                    </p>
                    <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollVideos('right')}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="w-full bg-neutral-100 text-neutral-900 font-serif border-t-4 border-red-600 mt-16 pt-16 pb-12">
          <div className="max-w-7xl mx-auto px-4 space-y-12">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-neutral-300">
              
              <div className="space-y-4">
                <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Explore</h4>
                <ul className="space-y-2.5 text-sm font-serif text-neutral-800">
                  <li><a href="#" className="hover:text-black transition-colors">World</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Politics</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Business</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Tech</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Sports</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Lifestyle</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Culture</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch & Listen</h4>
                <ul className="space-y-2.5 text-sm font-serif text-neutral-800">
                  <li><a href="#" className="hover:text-black transition-colors">Video Explainers</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Podcasts</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">The Feed</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Radio VEXIA</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
                <ul className="space-y-2.5 text-sm font-serif text-neutral-800">
                  <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Editorial Standards</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Press Inquiries</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
                <ul className="space-y-2.5 text-sm font-serif text-neutral-800">
                  <li><a href="#" className="hover:text-black transition-colors">X (Twitter)</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">YouTube</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Spotify</a></li>
                </ul>
              </div>

              <div className="lg:col-span-2 flex flex-col justify-between p-6 bg-white border border-neutral-300 rounded-none shadow-2xs space-y-4">
                <div className="space-y-3">
                  <img src="/logo.png" alt="The VEXIA Logo" className="h-16 w-auto object-contain ml-30" />
                  <p className="text-sm font-serif text-neutral-700 leading-relaxed italic">
                    &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.&rdquo;
                  </p>
                </div>
                <div className="pt-2 border-t border-neutral-200">
                  <span className="text-xs font-mono font-bold text-gray-900 uppercase tracking-widest">
                    ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                  </span>
                </div>
              </div>

            </div>

            <div className="flex flex-col md:flex-row items-center justify-between pt-2 text-xs font-mono text-neutral-700 space-y-4 md:space-y-0">
              <div className="flex items-center space-x-3">
                <img src="/logo-v.png" alt="VEXIA" className="h-5 w-auto opacity-90" />
                <span>&copy; {new Date().getFullYear()} The VEXIA Publishing Group. All Rights Reserved.</span>
              </div>

              <div className="flex space-x-6 text-xs font-bold">
                <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-red-600 transition-colors">Cookie Preferences</a>
              </div>
            </div>

          </div>
        </footer>

      </div>

      {/* RIGHT SIDE COMMENTS SLIDE-OVER DRAWER */}
      {isCommentsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-xs transition-opacity"
            onClick={() => setIsCommentsOpen(false)}
          ></div>

          <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between p-8 font-sans overflow-y-auto">
            <button 
              type="button" 
              onClick={() => setIsCommentsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black p-2 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-8 mt-8 text-center flex flex-col items-center">
              <div className="w-32 h-32 flex items-center justify-center">
                <svg className="w-28 h-28 text-black" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 10 C30 10 15 22 15 38 C15 48 22 56 32 61 L28 75 L42 67 C45 68 47 68 50 68 C70 68 85 56 85 38 C85 22 70 10 50 10 Z" fill="none" stroke="black" strokeWidth="3" />
                  <circle cx="35" cy="38" r="4" fill="black" />
                  <circle cx="50" cy="38" r="4" fill="black" />
                  <circle cx="65" cy="38" r="4" fill="black" />
                </svg>
              </div>

              <div className="space-y-3">
                <div className="inline-block bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Introducing Discussions
                </div>
                <p className="text-sm text-gray-700 leading-relaxed font-serif max-w-xs mx-auto">
                  <span className="italic font-bold">The Vexia’s</span> home for conversation about our stories. See others’ perspectives, spark new ideas, and move the discussion forward.
                </p>
              </div>
            </div>

            <div className="space-y-3 w-full mt-8">
              <button 
                type="button"
                className="w-full bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors cursor-pointer"
              >
                Get started
              </button>
              <button 
                type="button"
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors cursor-pointer"
              >
                Subscribe to add your voice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* YOUTUBE SHORTS MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-[360px] h-[640px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col">
            <button 
              type="button" 
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-30 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
            >
              ✕
            </button>
            <div className="absolute top-4 left-4 right-12 z-20 font-sans text-white text-xs font-semibold drop-shadow-md line-clamp-1">
              {activeVideo.title}
            </div>
            <div className="w-full h-full relative bg-gray-900 flex items-center justify-center">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1&mute=0`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

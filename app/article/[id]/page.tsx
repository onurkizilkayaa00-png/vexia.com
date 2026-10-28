'use client';

import React, { useState } from 'react';
import Link from 'next/link';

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

  // Varsayılan Makale (Trump / Ukraine manşet haberi)
  const article = articlesData[id] || {
    category: "NATIONAL SECURITY",
    title: "The Man in the Middle of Trump’s Deeply Conflicted Ukraine Policy",
    subtitle: "CIA Director John Ratcliffe leads an agency that’s at war with Russia, even as Trump makes nice with Putin.",
    author: "Shane Harris",
    authorBio: "Shane Harris is a staff writer at The Vexia covering national security and intelligence. He can be reached on Signal at shaneharris.64.",
    authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by The Vexia*",
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1600&q=80",
    content: [
      "DONALD TRUMP AND VOLODYMYR ZELENSKY have never enjoyed a warm relationship, or even a stable one. But last week, it hit a new low. Trump called on the Ukrainian people to elect a new president, describing Zelensky as “more difficult to deal with” than Vladimir Putin. He accused Zelensky of prolonging Ukraine’s war with Russia. “He says he wants to settle, but he doesn’t,” Trump told Newsmax, without mentioning that it was Putin who started the war nearly five years ago. “Zelensky is not a good guy for us to deal with.”",
      "Behind the scenes, intelligence officials and national security advisors are attempting to navigate an unprecedented policy divide. While official posture remains committed to NATO frameworks, executive directives frequently challenge established intelligence assessments.",
      "The result is a national security apparatus operating on dual tracks: routine defense cooperation continues uninterrupted on paper, while high-level diplomatic channels signal potential retreats from long-standing European commitments.",
      "As military analysts evaluate the winter readiness of frontline forces, political observers in Washington and European capitals remain glued to every shift in administration rhetoric, wondering whether the foundation of post-WWII security can survive another season of turbulence."
    ]
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* BLURRED BACKGROUND CONTAINER WHEN COMMENTS OPEN */}
      <div className={`transition-all duration-300 ${isCommentsOpen ? 'filter blur-md pointer-events-none select-none' : ''}`}>
        
        {/* PERSISTENT HEADER */}
        <header className="w-full bg-white border-b border-gray-300 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-5 font-sans">
              <Link href="/" className="flex items-center">
                <img src="/logo-v.png" alt="V Logo" className="h-6 w-auto object-contain" />
              </Link>
              <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button type="button" aria-label="Search" className="text-gray-800 hover:text-black">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Popular</span>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Latest</span>
              <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden lg:inline">Newsletters</span>
            </div>

            {/* ORTA KISIM: LOGO - Ana sayfadaki boyutlar ile aynı h-6/h-24 mantığı eklendi */}
            <div className="flex justify-center items-center">
              <Link href="/" className="block">
                <img src="/logo-text.png" alt="The Vexia Logo" className="h-6 opacity-100 w-auto object-contain" />
              </Link>
            </div>

            <div className="flex items-center space-x-4 font-sans">
              <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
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
              <button type="button" className="hover:text-black flex items-center space-x-1">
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

              <button type="button" className="hover:text-black flex items-center space-x-1">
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

        {/* MOST POPULAR SECTION (ANA SAYFADAKİ ENTERTAINMENT WIDGET YAPISIYLA BİREBİR) */}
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
            
            {/* SOL BLOK: 3 DİKEY ÖNE ÇIKAN KART */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-6">
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/tr/8/8e/Dune_%282021_film%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" 
                    alt="Dune: Part Two" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">MUST WATCH</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Have You Seen Dune: Part Two? Don&apos;t Miss This Epic
                  </h3>
                </div>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/tr/c/c5/The-last-of-us-cover.png?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" 
                    alt="The Last of Us" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">BINGE-WORTHY</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Have You Watched The Last of Us? Don&apos;t Miss It
                  </h3>
                </div>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80" 
                    alt="Cyberpunk 2077" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">MUST PLAY</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Have You Played Cyberpunk 2077? Don&apos;t Miss Out
                  </h3>
                </div>
              </div>
            </div>

            {/* SAĞ BLOK: 6'LI IZGARA HABER LİSTESİ */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&q=80" alt="Cinema" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Christopher Nolan Announces Next IMAX Epic Project
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">FILM INSIDER</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="Actor" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Pedro Pascal Shares Behind-the-Scenes Secrets of Season 2
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">ACTOR SPOTLIGHT</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" alt="Console" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Next-Gen Console Upgrades Setting New Visual Benchmarks
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">GAMING TECH</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80" alt="Theater" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Why High-Budget Fantasy Television is Evolving Rapidly
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">SERIES CRITIQUE</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" alt="Box Office" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Box Office Breaks Historic Records in Late Autumn Surge
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">HOLLYWOOD</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=400&q=80" alt="Fashion" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Red Carpet Fashion Highlights From International Festival
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">RED CARPET</p>
                </div>
              </Link>
            </div>

          </div>
        </section>
      </div>

      {/* RIGHT SIDE COMMENTS SLIDE-OVER DRAWER */}
      {isCommentsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay Click to Close */}
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-xs transition-opacity"
            onClick={() => setIsCommentsOpen(false)}
          ></div>

          {/* Drawer Panel */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between p-8 font-sans overflow-y-auto">
            {/* Close Button */}
            <button 
              type="button" 
              onClick={() => setIsCommentsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-8 mt-8 text-center flex flex-col items-center">
              {/* Illustration / Icon */}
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

            {/* Bottom Actions */}
            <div className="space-y-3 w-full mt-8">
              <button 
                type="button"
                className="w-full bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors"
              >
                Get started
              </button>
              <button 
                type="button"
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors"
              >
                Subscribe to add your voice
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

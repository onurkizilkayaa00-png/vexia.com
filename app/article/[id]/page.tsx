import React from 'react';

// Haber Veritabanı
const articlesData: Record<string, {
  category: string;
  title: string;
  subtitle: string;
  author: string;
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
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by Adam Maida / The Atlantic",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1200&q=80",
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
    date: "OCTOBER 22, 2026, 11 AM ET",
    source: "Bloomberg / Getty",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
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

  // Varsayılan Makale (Trump / Ukraine manşet haberi)
  const article = articlesData[id] || {
    category: "NATIONAL SECURITY",
    title: "The Man in the Middle of Trump’s Deeply Conflicted Ukraine Policy",
    subtitle: "CIA Director John Ratcliffe leads an agency that’s at war with Russia, even as Trump makes nice with Putin.",
    author: "SHANE HARRIS",
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by The Atlantic*",
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
    content: [
      "DONALD TRUMP AND VOLODYMYR ZELENSKY have never enjoyed a warm relationship, or even a stable one. But last week, it hit a new low. Trump called on the Ukrainian people to elect a new president, describing Zelensky as “more difficult to deal with” than Vladimir Putin. He accused Zelensky of prolonging Ukraine’s war with Russia. “He says he wants to settle, but he doesn’t,” Trump told Newsmax, without mentioning that it was Putin who started the war nearly five years ago. “Zelensky is not a good guy for us to deal with.”",
      "Behind the scenes, intelligence officials and national security advisors are attempting to navigate an unprecedented policy divide. While official posture remains committed to NATO frameworks, executive directives frequently challenge established intelligence assessments.",
      "The result is a national security apparatus operating on dual tracks: routine defense cooperation continues uninterrupted on paper, while high-level diplomatic channels signal potential retreats from long-standing European commitments.",
      "As military analysts evaluate the winter readiness of frontline forces, political observers in Washington and European capitals remain glued to every shift in administration rhetoric, wondering whether the foundation of post-WWII security can survive another season of turbulence."
    ]
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* PERSISTENT ARTICLE HEADER */}
      <header className="w-full bg-white border-b border-gray-300 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
          
          {/* Sol Kısım: V Logo, Menü & Arama */}
          <div className="flex items-center space-x-5 font-sans">
            <a href="/" className="flex items-center">
              <img src="/logo-v.png" alt="V Logo" className="h-6 w-auto object-contain" />
            </a>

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

            <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Popular</span>
            <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden md:inline">Latest</span>
            <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75 hidden lg:inline">Newsletters</span>
          </div>

          {/* Orta Kısım: Text Logo */}
          <div className="flex justify-center items-center">
            <a href="/" className="block">
              <img src="/logo-text.png" alt="The Vexia Logo" className="h-5 md:h-6 w-auto object-contain" />
            </a>
          </div>

          {/* Sağ Kısım: Sign In & Subscribe */}
          <div className="flex items-center space-x-4 font-sans">
            <a href="#" className="text-xs font-normal tracking-wide text-gray-900 hover:opacity-75 hidden sm:inline">Sign In</a>
            <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Subscribe</a>
          </div>

        </div>
      </header>

      {/* ARTICLE CONTENT */}
      <main className="max-w-3xl mx-auto px-4 pt-10 pb-20">
        
        {/* KATEGORİ BAŞLIĞI */}
        <div className="mb-4">
          <span className="text-[11px] font-sans font-bold tracking-widest text-red-600 uppercase">
            {article.category}
          </span>
        </div>

        {/* BAŞLIK & ÖZET */}
        <div className="space-y-4 mb-6">
          <h1 className="text-[36px] sm:text-[44px] font-normal text-gray-900 leading-[1.12] tracking-tight">
            {article.title}
          </h1>

          <p className="text-[20px] sm:text-[22px] leading-[28px] sm:leading-[30px] text-gray-800 font-normal">
            {article.subtitle}
          </p>

          <div className="pt-2">
            <p className="font-sans text-[13px] font-semibold text-gray-900">
              By {article.author}
            </p>
          </div>
        </div>

        {/* GÖRSEL ALANI */}
        <div className="space-y-2 mb-8">
          <div className="overflow-hidden bg-gray-100">
            <img 
              src={article.img} 
              alt={article.title} 
              className="w-full h-auto max-h-[500px] object-cover" 
            />
          </div>
          <p className="text-[10px] text-gray-500 font-sans tracking-wide">
            {article.source}
          </p>
        </div>

        {/* BİLGİ VE PAYLAŞIM BARI (Tarih, Share, Discuss, Save) */}
        <div className="border-y border-gray-200 py-3 mb-10 flex flex-wrap items-center justify-between text-[11px] font-sans text-gray-700 font-medium tracking-wider">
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

            <button type="button" className="hover:text-black flex items-center space-x-1">
              <span>DISCUSS</span>
              <span className="border border-gray-400 px-1.5 py-0.5 rounded-full text-[10px]">20</span>
            </button>

            <button type="button" className="hover:text-black flex items-center space-x-1">
              <span>SAVE</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>
        </div>

        {/* MAKALE METNİ (Eb Garamond + Drop Cap) */}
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

      </main>
    </div>
  );
}

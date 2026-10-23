import React from 'react';
import Link from 'next/link';

const bottomArticles = [
  {
    id: 1,
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80",
    alt: "Rabbit",
    source: "Illustration by Adam Maida / The Atlantic",
    title: "How the Rabbit Revolution Went Too Far",
    desc: "The golden age of vibrators is not what it seems.",
    author: "SARAH NEPOLA",
    borderClass: "sm:border-r border-gray-200 sm:pr-4"
  },
  {
    id: 2,
    bg: "bg-gradient-to-b from-red-700/50 via-rose-800/50 to-red-950/55 hover:from-red-800/50 hover:to-rose-850/50",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    alt: "People working",
    source: "Bloomberg / Getty",
    title: "America Has a Police Shortage",
    desc: "Many Americans have decided that their country has too many police officers.",
    author: "MALCOLM GLADWELL",
    borderClass: "lg:border-r border-gray-200 lg:pr-4"
  },
  {
    id: 3,
    bg: "bg-gradient-to-b from-amber-400/50 via-yellow-500/50 to-amber-600/50 hover:from-amber-500/50 hover:to-yellow-600/50",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    alt: "Discussion",
    source: "The Atlantic",
    title: "Are We Too Political?",
    desc: "Long careers spent covering politicians have taught David Brooks the importance.",
    author: "DAVID BROOKS",
    borderClass: "sm:border-r border-gray-200 sm:pr-4"
  },
  {
    id: 4,
    bg: "bg-gradient-to-b from-orange-300/50 via-orange-400/50 to-red-500/50 hover:from-orange-400/50 hover:to-red-500/50",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    alt: "Retro computer",
    source: "Illustration by Adam Maida",
    title: "Theranos-Style Fraud Has Become the Norm",
    desc: "Elizabeth Holmes was ahead of her time.",
    author: "IDREES KAHLOON",
    borderClass: ""
  },
  {
    id: 5,
    bg: "bg-gradient-to-b from-emerald-600/50 via-teal-600/50 to-green-700/50 hover:from-emerald-700/50 hover:to-green-800/50",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    alt: "Architecture",
    source: "Getty Images / Editorial",
    title: "The New Urban Architecture Wave",
    desc: "How modern skyscrapers are reshaping cityscapes around the globe.",
    author: "ELENA ROSTOVA",
    borderClass: "sm:border-r border-gray-200 sm:pr-4"
  },
  {
    id: 6,
    bg: "bg-gradient-to-b from-blue-600/50 via-indigo-700/50 to-slate-800/50 hover:from-blue-700/50 hover:to-indigo-900/50",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    alt: "Global network",
    source: "Science Photo Library",
    title: "Quantum Computing Shifts Ahead",
    desc: "Researchers achieve unexpected breakthroughs in qubit stability.",
    author: "ARTHUR PENDLETON",
    borderClass: "lg:border-r border-gray-200 lg:pr-4"
  },
  {
    id: 7,
    bg: "bg-gradient-to-b from-yellow-500/50 via-amber-500/50 to-orange-500/50 hover:from-yellow-600/50 hover:to-orange-600/50",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    alt: "Developer working",
    source: "Tech Insider / Graphic",
    title: "The Quiet Rise of Open Source AI",
    desc: "Community-driven models are challenging tech monopolies.",
    author: "MARCUS VANCE",
    borderClass: "sm:border-r border-gray-200 sm:pr-4"
  },
  {
    id: 8,
    bg: "bg-gradient-to-b from-red-700/50 via-rose-800/50 to-red-950/55 hover:from-red-800/50 hover:to-rose-850/50",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    alt: "Corporate executive",
    source: "Financial Times / Reuters",
    title: "Rethinking Corporate Leadership",
    desc: "Why empathy is becoming the most valued trait in modern boardrooms.",
    author: "CLARA MONTGOMERY",
    borderClass: ""
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* HEADER */}
      <header className="w-full bg-white pt-6 pb-12">
        <div className="w-full px-4 sm:px-8 relative">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-300"></div>

          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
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

                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Popular</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Latest</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer hover:opacity-75">Newsletters</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-white px-8 py-2">
                <a href="/" className="block">
                  <img src="/logo.png" alt="The Vexia Logo" className="h-28 md:h-36 w-auto object-contain" />
                </a>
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

        {/* TOP NEWS GRID (5 ARTICLES TOTAL) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-3 space-y-6 border-r border-gray-200 pr-0 lg:pr-6">
            <Link href="/article/3" className="block group">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">Andrew Harnik / Getty</p>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">
                  Siding With Putin Is a Huge Mistake
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR
                  </p>
                </div>
              </article>
            </Link>

            <Link href="/article/4" className="block group">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                  Mamdani Is the Centrist We Have Been Waiting For
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    JONATHAN CHAIT
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE - TRUMP & PUTIN WORKING IMAGE */}
          <div className="lg:col-span-6 space-y-6 lg:px-4">
            <Link href="/article/main" className="block group">
              <article className="space-y-3 cursor-pointer">
                <div className="overflow-hidden rounded-xs bg-gray-100 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80" 
                    alt="Donald Trump and Vladimir Putin summit" 
                    className="w-full h-[400px] object-cover group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">
                  Mikhail Metzel / Sputnik / Kremlin via Reuters
                </p>

                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className="text-[38px] font-normal text-gray-900 leading-[1.12] group-hover:underline decoration-1 underline-offset-4">
                    America Is Now an Ally of Russia
                  </h1>

                  <p className="text-[24px] leading-[32px] text-black mx-auto max-w-[665px] font-normal not-italic text-center">
                    Donald Trump has abandoned the Western order.
                  </p>

                  <div className="pt-2">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-gray-900">
                      TOM NICHOLS
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
            <Link href="/article/5" className="block group">
              <article className="space-y-2 cursor-pointer pb-6 border-b border-gray-200">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Stephanie Hayes" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <p className="text-[10px] text-gray-500 font-sans tracking-wide">The Atlantic Staff</p>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.18] group-hover:underline decoration-1 underline-offset-3">
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    STEPHANIE HAYES
                  </p>
                </div>
              </article>
            </Link>

            <Link href="/article/6" className="block group">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className="bg-gray-100 mb-2.5 overflow-hidden rounded-xs">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Philippe Lagasse" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
                </div>

                <h2 className="text-[24px] font-normal text-gray-900 leading-[1.2] group-hover:underline decoration-1 underline-offset-3">
                  Decoupling From the US Is Awkward
                </h2>

                <div className="pt-2 border-t border-gray-200">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                    PHILIPPE LAGASSE
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* BOTTOM EIGHT-CARD GRID */}
        <section className="pt-8 border-t border-gray-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomArticles.map((item) => (
              <Link key={item.id} href={`/article/${item.id}`} className="block group">
                <article className={`space-y-3 cursor-pointer pb-6 ${item.borderClass}`}>
                  <div className={`relative h-44 rounded-xs overflow-hidden ${item.bg}`}>
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-white/10 pointer-events-none"></div>
                  </div>

                  <p className="text-[10px] text-gray-500 font-sans tracking-wide">
                    {item.source}
                  </p>

                  <h3 className="text-[20px] font-bold text-gray-900 leading-snug group-hover:underline decoration-1 underline-offset-2">
                    {item.title}
                  </h3>

                  <p className="text-[20px] leading-[28px] font-normal text-gray-800">
                    {item.desc}
                  </p>

                  <div className="pt-1">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-gray-900">
                      {item.author}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {/* THE ATLANTIC GAMES */}
        <section className="pt-12 pb-8 border-t-2 border-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight uppercase">
              THE ATLANTIC GAMES
            </h2>
            <a href="#" className="text-xs font-bold uppercase tracking-wider hover:underline">
              View All Games
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-[#f2703f] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">🏛️</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">Bracket City</h3>
                <p className="text-sm leading-relaxed">
                  Solve nested clues to reveal a fun fact about history.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Play Game
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-black/5 transition-colors">
                  Archive
                </button>
              </div>
            </div>

            <div className="bg-[#fcd138] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">♟️</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">Crossword</h3>
                <p className="text-sm leading-relaxed">
                  This mini puzzle gets more challenging every weekday.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Play Game
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-black/5 transition-colors">
                  Archive
                </button>
              </div>
            </div>

            <div className="bg-[#f0a6be] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">🐰</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">Rabbithole</h3>
                <p className="text-sm leading-relaxed">
                  Go down a tunnel of trivia where each answer turns into the next question.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Play Game
                </button>
                <button type="button" className="w-full bg-transparent border border-black text-black py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-black/5 transition-colors">
                  Archive
                </button>
              </div>
            </div>

            <div className="bg-[#b3b4f5] p-6 flex flex-col justify-between rounded-xs text-black border border-black/10">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold rounded-sm">🔍</div>
                </div>
                <h3 className="text-2xl font-bold font-serif">
                  Mystery Detective
                </h3>
                <p className="text-sm leading-relaxed">
                  Step into the role of detective and unravel an interactive murder mystery.
                </p>
              </div>
              <div className="mt-6">
                <button type="button" className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-gray-800 transition-colors">
                  Start Solving
                </button>
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}

'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

// Video veritabanı (Shorts videoları - AI gündemi)
const videoExplainers = [
  {
    id: 1,
    title: "Multimodal Foundation Models Set New Benchmarks in Reasoning and Logic",
    duration: "02:29",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    badge: "MODELS",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "Autonomous AI Agents Execute Complex Multi-Step Enterprise Workflows",
    duration: "02:42",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    badge: "AGENTS",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "Neuromorphic Computing Chips Achieve Sub-Millisecond Inference Speeds",
    duration: "02:36",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
    badge: "HARDWARE",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "Generative Video Synthesis Reaches Cinematic Photorealism Standards",
    duration: "02:14",
    img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80",
    badge: "SYNTHESIS",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "AI-Driven Protein Folding Accelerates Pharmaceutical Drug Discovery",
    duration: "02:43",
    img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
    badge: "BIOTECH",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    title: "Global AI Governance Frameworks Standardize Safety and Transparency",
    duration: "03:10",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    badge: "GOVERNANCE",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

// AI Spotlight List
const aiSpotlightList = [
  { id: 1, rank: 1, tag: "REASONING MODELS", title: "Beyond Pattern Matching: How Self-Correction and Test-Time Compute Redefine AI Intelligence", rating: "4.9/5", year: "2026", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" },
  { id: 2, rank: 2, tag: "AUTONOMOUS AGENTS", title: "Multi-Agent Systems Coordinate Enterprise Workflows Without Human Intervention", rating: "4.8/5", year: "2026", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80" },
  { id: 3, rank: 3, tag: "INFRASTRUCTURE", title: "Liquid-Cooled Compute Clusters Scale to Meet Exponential Generative Demands", rating: "4.7/5", year: "2026", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" },
  { id: 4, rank: 4, tag: "CREATIVE AI", title: "Neural Rendering and Real-Time Diffusion Models Transform Digital Media Production", rating: "4.6/5", year: "2026", img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80" },
  { id: 5, rank: 5, tag: "SCIENTIFIC AI", title: "Foundation Models Simulate Molecular Dynamics for Clean Energy Innovations", rating: "4.9/5", year: "2026", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80" }
];

// Trending AI Items
const trendingAiItems = [
  { id: "ai-1", title: "Open-Source LLMs Close Performance Gap with Proprietary Giants", tag: "OPEN SOURCE", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" },
  { id: "ai-2", title: "Edge AI Chips Bring Local Large Language Models to Consumer Devices", tag: "EDGE AI", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" },
  { id: "ai-3", title: "Neural Network Verification Tools Ensure Safety in Autonomous Systems", tag: "SAFETY", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" }
];

// Footer: Explore listesi
const exploreLinks = [
  { label: "World", href: "/world" },
  { label: "Politics", href: "/politics" },
  { label: "Tech", href: "/tech" },
  { label: "AI", href: "/ai" },
  { label: "Sports", href: "#" },
  { label: "Lifestyle", href: "/lifestyle" },
  { label: "Art-Culture", href: "#" },
  { label: "Biographies", href: "#" },
  { label: "Economy", href: "#" },
  { label: "Games", href: "#" },
  { label: "Tv-series", href: "/tv-series" },
  { label: "Tv-shows", href: "/tv-shows" },
  { label: "Poetry", href: "#" },
  { label: "Gastronomy", href: "/gastronomy" },
  { label: "Travel", href: "/travel" },
  { label: "Human-Stories", href: "#" },
  { label: "Movies", href: "#" },
  { label: "Poems", href: "#" },
  { label: "Poets", href: "#" },
  { label: "The Feed", href: "/the-feed" }
];

export default function AIPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 30) {
        setScrollStage(0);
      } else if (y >= 30 && y < 100) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { scrollLeft, clientWidth } = ref.current;
      const scrollAmount = clientWidth * 0.75;
      ref.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className="w-full bg-black text-white h-[3px] fixed top-0 left-0 z-50"></div>

      {/* 2. HEADER */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b ${
          darkMode ? "bg-[#0a0a0b] border-neutral-800" : "bg-white border-gray-200"
        } ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative pt-4 pb-4 mt-[3px]"
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">
            
            {/* SOL KISIM */}
            <div className={`flex items-center space-x-0.5 sm:space-x-5 pr-1 sm:pr-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-1.5 sm:mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
              </div>

              <button type="button" aria-label="Menu" className={`focus:outline-none cursor-pointer p-0.5 sm:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <button type="button" aria-label="Search" className={`focus:outline-none cursor-pointer p-0.5 sm:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Mobil: dark mode butonu arama butonunun yanında */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`sm:hidden p-0.5 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              <span className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Popular</span>
              <span className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Latest</span>
              <span className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>Games</span>
            </div>

            {/* ORTA KISIM: LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 mt-16 sm:mt-25">
              <div
                className={`transition-all duration-300 flex items-center justify-center px-6 py-1 pointer-events-auto ${
                  darkMode ? "bg-[#0a0a0b]" : "bg-white"
                } ${
                  scrollStage === 0
                    ? "h-20 md:h-36 opacity-100"
                    : scrollStage === 1
                    ? "h-10 opacity-50 -translate-y-1"
                    : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img
                  src={darkMode ? "/kırmızı_beyaz_logo.png" : "/logo.png"}
                  alt="The Vexia Logo"
                  className="h-full w-auto object-contain"
                />
              </div>

              <div
                className={`transition-all duration-300 px-0 sm:px-4 pointer-events-auto ${
                  darkMode ? "sm:bg-[#0a0a0b]" : "sm:bg-white"
                } ${
                  scrollStage === 2 ? "h-3.5 sm:h-6 opacity-100 block -mt-10 sm:-mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-1 sm:pl-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 hidden sm:flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"
                }`}
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              <a href="#" className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>Sign In</a>
              <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xs">Follow us</a>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16 space-y-12">

        {/* TOP NEWS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href="#">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80" alt="Multimodal Models" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Multimodal Foundation Models Set New Benchmarks in Reasoning and Logic
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    MODELS
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="#">
              <article className={`space-y-2 cursor-pointer pb-6 border-b sm:border-b-0 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80" alt="AI Agents" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Autonomous AI Agents Execute Complex Multi-Step Enterprise Workflows
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    AGENTS
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
            <Link className="block group" href="#">
              <article className={`space-y-3 cursor-pointer pb-6 sm:pb-0 border-b sm:border-b-0 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80" 
                    alt="Artificial Intelligence Core" 
                    className="w-full h-[340px] sm:h-[400px] object-cover object-top group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Beyond Pattern Matching: How Self-Correction and Test-Time Compute Redefine AI
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    An in-depth look at how reasoning-focused architectures are breaking past traditional token-prediction limits and achieving human-level synthesis.
                  </p>
                  <div>
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-red-600">
                      AI SPECIAL REPORT
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            <Link className="block group" href="#">
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80" alt="Neuromorphic Chips" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Neuromorphic Computing Chips Achieve Sub-Millisecond Inference Speeds
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    HARDWARE
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href="#">
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80" alt="Generative Synthesis" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Generative Video Synthesis Reaches Cinematic Photorealism Standards
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    SYNTHESIS
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* SHORTS VIDEO SECTION */}
        <section className={`pt-8 border-t space-y-6 ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              Shorts Video
            </h2>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scroll(scrollRef, 'left')}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div 
              ref={scrollRef}
              className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videoExplainers.map((video) => (
                <div 
                  key={video.id} 
                  onClick={() => setActiveVideo({ title: video.title, embedUrl: video.embedUrl })}
                  className={`flex-none w-[150px] h-[240px] sm:w-[240px] sm:h-[380px] relative overflow-hidden group/card cursor-pointer shadow-sm border border-gray-200 ${video.bg}`}
                >
                  <img 
                    src={video.img} 
                    alt={video.title} 
                    className="w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" 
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
              onClick={() => scroll(scrollRef, 'right')}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* TOP 3 CARDS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-serif">
          
          {/* CARD 1: AI spotlight list */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex flex-col flex-1">
              {aiSpotlightList.slice(0, 1).map((item) => (
                <div key={item.id} className="group cursor-pointer flex flex-col flex-1 gap-3">
                  <img src={item.img} alt={item.title} className="w-full h-[235px] object-cover object-top group-hover:opacity-90 transition-opacity" />
                  <h4 className={`text-[24px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                  <p className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">{item.tag}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CARD 2: Trend AI items */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex flex-col justify-between h-full space-y-4">
              {trendingAiItems.map((item) => (
                <div key={item.id} className="group cursor-pointer flex gap-4 items-center">
                  <img src={item.img} alt={item.title} className="w-32 sm:w-44 h-24 sm:h-28 object-cover object-top flex-shrink-0 shadow-sm" />
                  <div className="space-y-1.5">
                    <h4 className={`text-[20px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                    <p className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">{item.tag}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CARD 3: AI Scientist of the Week */}
          <div className={`lg:col-span-3 relative rounded-2xl border ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-[#fbf8ff] border-[#efe6fb]"}`}>
            <div className="lg:absolute lg:inset-0 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-widest block text-[#a100ff]">
                  ★ AI SCIENTIST OF THE WEEK
                </span>
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" 
                  alt="AI Chief Scientist" 
                  className="w-full h-[190px] object-cover object-[center_35%]" 
                />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className={`text-[24px] font-normal ${darkMode ? "text-white" : "text-gray-900"}`}>Dr. Elena Vance</h3>
                <p className="text-xs font-mono text-[#a100ff] font-semibold">Director of Neural Architecture</p>
                <p className={`text-[13px] leading-snug line-clamp-3 pt-1 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  Leading breakthroughs in test-time reasoning compute and autonomous multi-agent systems...
                </p>
              </div>

              <button className="w-full py-2.5 rounded-lg bg-[#a100ff] hover:bg-[#8a00dd] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer">
                Read Profile
              </button>
            </div>
          </div>

        </div>

        {/* KATEGORİ BLOKLARI: 2 dikey görsel + yanında 2 sütun x 4 küçük haber (2 satır) */}
        {[
          {
            key: "reasoning",
            reverse: false,
            big: [
              { tag: "REASONING", title: "Test-Time Compute Scaling Unlocks New Horizons in AI Logic", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" },
              { tag: "NEURAL NETS", title: "Liquid Neural Networks Adapt Continuously to Real-Time Data Streams", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "AGENTS", title: "Self-Healing Software Written Entirely by Autonomous Agent Swarms", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80" },
              { tag: "SAFETY", title: "Alignment Protocols Prevent Unauthorized Policy Violations in LLMs", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80" },
              { tag: "CHIPS", title: "Optical Processors Replace Electronic Gates in Next-Gen AI Servers", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80" },
              { tag: "SYNTHESIS", title: "Generative Audio Engines Produce Fully Orchestrated Soundtracks", img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80" },
              { tag: "ROBOTICS", title: "Foundation Models Guide Humanoid Robots Through Complex Household Tasks", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=400&q=80" },
              { tag: "BIOTECH", title: "AI-Generated Enzymes Degrade Industrial Plastics in Hours", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=400&q=80" },
              { tag: "OPEN SOURCE", title: "Community Models Outperform Commercial APIs on Specialized Math Benchmarks", img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80" },
              { tag: "VISION", title: "Real-Time 3D Gaussian Splatting Reconstructs Environments Instantly", img: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=400&q=80" }
            ]
          },
          {
            key: "governance",
            reverse: true,
            big: [
              { tag: "GOVERNANCE", title: "Global Regulatory Bodies Establish Unified Standards for Frontier AI Models", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" },
              { tag: "INFRASTRUCTURE", title: "Nuclear Energy Partnerships Power Next-Gen Hyperscale AI Data Centers", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "SECURITY", title: "Cryptographic Watermarking Detects Deepfakes Across Social Networks", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80" },
              { tag: "WORKFORCE", title: "Enterprise Upskilling Initiatives Adapt to AI-Driven Productivity Shifts", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" },
              { tag: "HARDWARE", title: "Sub-Nanometer Transistor Arrays Deliver 10x Energy Efficiency", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80" },
              { tag: "HEALTHCARE", title: "Diagnostic AI Assistants Reduce Hospital Readmission Rates by 30%", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=400&q=80" },
              { tag: "EDUCATION", title: "Personalized AI Tutors Provide Tailored Instruction to Millions of Students", img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80" },
              { tag: "CREATIVE", title: "Hollywood Studios Embrace Generative Background Tools for Feature Films", img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80" },
              { tag: "FINANCE", title: "Algorithmic Risk Models Detect Global Market Anomalies in Microseconds", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80" },
              { tag: "FUTURE", title: "Researchers Outline Roadmap Toward Artificial General Intelligence", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" }
            ]
          }
        ].map((block) => (
          <div key={block.key} className={`grid grid-cols-2 lg:grid-cols-4 gap-6 font-serif pt-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
            {block.big.map((item, idx) => (
              <Link key={idx} href="#" className={`group block ${block.reverse ? (idx === 0 ? "lg:order-3" : "lg:order-4") : (idx === 0 ? "lg:order-1" : "lg:order-2")}`}>
                <img src={item.img} alt={item.title} className={`w-full h-64 lg:h-[420px] object-cover object-top group-hover:opacity-90 transition-opacity ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`} />
                <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-red-600">{item.tag}</p>
                <h3 className={`mt-2 text-[24px] font-normal leading-[1.25] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
              </Link>
            ))}

            {[block.small.slice(0, 4), block.small.slice(4, 8)].map((col, cIdx) => (
              <div key={cIdx} className={`col-span-2 lg:col-span-1 ${block.reverse ? `lg:border-r lg:pr-6 ${cIdx === 0 ? "lg:order-1" : "lg:order-2"}` : `lg:border-l lg:pl-6 ${cIdx === 0 ? "lg:order-3" : "lg:order-4"}`} ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                {col.map((item, idx) => (
                  <Link key={idx} href="#" className={`group flex gap-4 items-center py-4 first:pt-0 last:pb-0 ${idx < col.length - 1 ? `border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}` : ""}`}>
                    <img src={item.img} alt={item.title} className="w-28 h-28 object-cover object-top flex-shrink-0" />
                    <div className="space-y-1.5">
                      <h4 className={`text-[18px] font-normal leading-[1.3] group-hover:underline line-clamp-4 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-red-600">{item.tag}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-10 md:pt-14 pb-8 md:pb-10 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-6 md:space-y-10">

          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-6 md:gap-x-8 gap-y-7 md:gap-y-10 pb-6 md:pb-10 border-b ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}>

            {/* EXPLORE */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600 md:text-center">Explore</h4>
              <ul className={`grid grid-cols-3 gap-x-4 gap-y-2 md:grid-flow-col md:grid-rows-10 md:grid-cols-2 md:gap-x-10 md:gap-y-2.5 md:w-fit md:mx-auto text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-red-600 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* WATCH & LISTEN */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2 md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shorts Video</a></li>
              </ul>
            </div>

            {/* ABOUT */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2 md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Standards</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* FOLLOW */}
            <div className="col-span-2 md:col-span-1 space-y-3 md:space-y-4">
              <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-2.5 text-[13px] md:text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Tiktok</a></li>
              </ul>
            </div>

            {/* MARKA KARTI */}
            <div className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-4 md:p-6 border space-y-3 md:space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-10 md:w-14 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-3 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-[13px] md:text-sm text-center md:text-left font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`block text-center md:text-left text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                </span>
              </div>
            </div>

          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between text-[11px] md:text-xs font-mono space-y-3 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
            <div className="flex items-center space-x-2 md:space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-4 md:h-5 w-auto opacity-90" />
              <span className="text-left">&copy; {new Date().getFullYear()} The VEXIA AI Group. All Rights Reserved.</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:gap-x-6 text-[11px] md:text-xs font-bold">
              <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-red-600 transition-colors">Cookie Preferences</a>
            </div>
          </div>

        </div>
      </footer>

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

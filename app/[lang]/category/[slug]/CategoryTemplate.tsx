'use client';
import LiveImg, { isLive } from '@/app/_components/LiveImg';

import T from '@/app/_components/T';
import React, { useRef, useState, useEffect } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useDarkMode } from '@/app/_components/useDarkMode';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { categories, categoryHrefForTag, personHref, siteLinks, socialLinks, type CategoryContent, type Story } from './categoryData';
import ShortsModal from './ShortsModal';

// Haber detay sayfası: app/article/[id]
const articleHref = (id: string) => `/article/${id}`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-11-19T14:30" -> "19 Nov 2026 · 14:30"
function formatNewsDate(iso: string) {
  const [d, t = ''] = iso.split('T');
  const [y, m, day] = d.split('-').map(Number);
  if (!y || !m || !day) return '';
  return `${day} ${MONTHS[m - 1]} ${y}${t ? ` · ${t.slice(0, 5)}` : ''}`;
}

function NewsDate({ iso, darkMode = false, onDark = false, className = '' }: { iso: string; darkMode?: boolean; onDark?: boolean; className?: string }) {
  const tone = onDark ? 'text-white/80' : darkMode ? 'text-neutral-400' : 'text-gray-500';
  return (
    <time dateTime={iso} className={`block font-sans text-[11px] leading-none tabular-nums ${tone} ${className}`}>
      {formatNewsDate(iso)}
    </time>
  );
}

// Haber kartlarındaki kategori etiketi. Etiket bir kategori adıyla eşleşiyorsa tıklanınca o kategoriye gider.
// Kart zaten haber sayfasına giden bir link olduğu için iç içe <a> yerine tıklanabilir <p> kullanılır.
function Tag({ tag, className }: { tag: string; className: string }) {
  const router = useRouter();
  const ui = useT();
  const href = categoryHrefForTag(tag);
  if (!href) return <p className={className}>{tag}</p>;
  const go = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (href.startsWith('http')) window.open(href, '_blank', 'noopener,noreferrer');
    else router.push(href);
  };
  return (
    <p
      role="link"
      tabIndex={0}
      onClick={go}
      onKeyDown={(e) => { if (e.key === 'Enter') go(e); }}
      className={`${className} cursor-pointer hover:underline`}
    >
      {tag}
    </p>
  );
}

export default function CategoryTemplate({ content }: { content: CategoryContent }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const ui = useT();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useDarkMode(); // koyu mod tüm sayfalarda ortak
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);

  const { top, spotlight, trending, person, blocks, videos } = content;
  const border = darkMode ? "border-neutral-800" : "border-gray-200";

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (window.innerWidth < 640 || y < 30) setScrollStage(0);
      else if (y < 100) setScrollStage(1);
      else setScrollStage(2);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // "Follow us" menüsü dışarı tıklanınca kapansın
  useEffect(() => {
    if (!followOpen) return;
    const onDown = (e: MouseEvent) => {
      if (followRef.current && !followRef.current.contains(e.target as Node)) setFollowOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [followOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setQuery('');
    router.push(`${siteLinks.search}?q=${encodeURIComponent(q)}`);
  };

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

  const smallTop = (item: Story, first: boolean) => (
    <Link key={item.articleId} className="block group" href={articleHref(item.articleId)}>
      <article className={`space-y-2 cursor-pointer pb-6 ${first ? `border-b ${border}` : ""}`}>
        <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
          <img src={item.img} alt={item.alt || item.title} className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
        </div>
        <h2 className={`text-[24px] font-normal ${first ? "leading-[1.18]" : "leading-[1.2]"} group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
          {item.title}
        </h2>
        <div className="pt-2 space-y-2">
          <Tag tag={item.tag} className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600" />
          <NewsDate iso={item.date} darkMode={darkMode} />
        </div>
      </article>
    </Link>
  );

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>

      {/* 1. ÜST SİYAH ŞERİT */}
      <div className={`w-full h-[3px] fixed top-0 left-0 z-50 ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}></div>

      {/* 2. HEADER */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b ${
          darkMode ? "bg-[#0a0a0b] border-neutral-800" : "bg-white border-gray-200"
        } ${
          scrollStage === 2
            ? "fixed top-[3px] left-0 shadow-sm py-2"
            : "relative max-sm:sticky max-sm:top-[3px] pt-4 pb-4 max-sm:pb-[79px] max-sm:border-b-transparent mt-[3px]"
        }`}
      >
        {/* Mobil: logonun iki yanındaki çizgi (altındaki beyaz alan header ile birleşik) */}
        <div className={`sm:hidden absolute left-0 right-0 top-[82px] h-px pointer-events-none ${darkMode ? "bg-neutral-800" : "bg-gray-200"}`} />
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">

            {/* SOL KISIM */}
            <div className={`flex items-center pl-0.5 md:pl-0 md:space-x-5 pr-4 py-1 ${menuOpen ? "z-30" : "z-10"} has-[[aria-expanded=true]]:z-40 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? "w-6 opacity-100 mr-2" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <Link href="/" className="block">
                  <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
                </Link>
              </div>

              {/* Menü: masaüstünde hover, mobilde tıklama */}
              <div
                className="relative"
                onMouseEnter={() => {
                  if (window.innerWidth >= 768) {
                    clearTimeout(closeTimerRef.current);
                    setMenuOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (window.innerWidth >= 768) {
                    closeTimerRef.current = setTimeout(() => {
                      setMenuOpen(false);
                    }, 150);
                  }
                }}
              >
                <button
                  type="button"
                  aria-label="Menu"
                  onClick={() => {
                    if (window.innerWidth < 768) setMenuOpen(!menuOpen);
                  }}
                  className={`focus:outline-none cursor-pointer flex items-center justify-center w-5 h-5 md:w-auto md:h-auto p-0 md:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                {menuOpen && (
                  <div
                    className={`absolute left-0 top-full mt-2 z-50 border shadow-2xl rounded-md p-5 w-[340px] sm:w-[300px] md:w-[280px] lg:w-[320px] xl:w-[470px] grid grid-cols-2 xl:grid-cols-3 gap-x-2 gap-y-0.5 font-serif text-sm ${darkMode ? "bg-[#0a0a0b] border-neutral-800 text-white" : "bg-white border-gray-200 text-gray-900"}`}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 768) {
                        clearTimeout(closeTimerRef.current);
                        setMenuOpen(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.innerWidth >= 768) {
                        closeTimerRef.current = setTimeout(() => {
                          setMenuOpen(false);
                        }, 150);
                      }
                    }}
                  >
                    {categories.map((c) => (
                      <Link
                        key={c.label}
                        href={c.href}
                        onClick={() => setMenuOpen(false)}
                        className="hover:text-red-600 transition-colors py-1.5 px-1.5 block font-serif text-sm"
                        {...(c.href.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {categoryLabel(ui, c.label)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <button type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)} className={`focus:outline-none cursor-pointer flex items-center justify-center w-5 h-5 md:w-auto md:h-auto p-0 md:p-1 ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {searchOpen && (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    autoFocus
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Escape') { setSearchOpen(false); setQuery(''); } }}
                    placeholder={ui.searchPlaceholder}
                    aria-label={ui.searchLabel}
                    className={`w-28 sm:w-36 md:w-44 text-[13px] bg-transparent border-b outline-none py-0.5 ${darkMode ? "border-neutral-600 text-gray-200 placeholder-neutral-500" : "border-gray-400 text-gray-900 placeholder-gray-400"}`}
                  />
                </form>
              )}


              {/* Dark mode (mobil: solda, arama ikonunun yanında) */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`md:hidden w-5 h-5 p-0 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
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
              <LanguageSwitcher darkMode={darkMode} className="md:hidden ml-2" align="left" />

              {!searchOpen && <Link href={siteLinks.popular} className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>{ui.popular}</Link>}
              {!searchOpen && <Link href={siteLinks.latest} className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${darkMode ? "text-gray-300" : "text-gray-900"}`}>{ui.latest}</Link>}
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
                <Link href="/" className="block h-full">
                  <img
                    src={darkMode ? "/kırmızı_beyaz_logo.png" : "/logo.png"}
                    alt="The Vexia Logo"
                    className="h-full w-auto object-contain"
                  />
                </Link>
              </div>

              <div
                className={`transition-all duration-300 px-4 pointer-events-auto ${
                  darkMode ? "bg-[#0a0a0b]" : "bg-white"
                } ${
                  scrollStage === 2 ? "h-6 opacity-100 hidden sm:block -mt-11 sm:-mt-15" : "h-0 opacity-0 overflow-hidden hidden"
                }`}
              >
                <Link href="/" className="block h-full">
                  <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
                </Link>
              </div>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-4 py-1 z-10 font-sans ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 hidden md:flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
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

              <LanguageSwitcher darkMode={darkMode} className="hidden md:block" />
              <Link href={siteLinks.signIn} className={`text-xs font-normal tracking-wide hidden sm:inline ${darkMode ? "text-gray-300 hover:text-white" : "text-gray-900 hover:opacity-75"}`}>{ui.signIn}</Link>
              <div ref={followRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={followOpen}
                  onClick={() => setFollowOpen((v) => !v)}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xs cursor-pointer"
                >
                  {ui.followUs}
                </button>
                {followOpen && (
                  <div className={`absolute right-0 top-full mt-2 z-50 w-44 border shadow-2xl rounded-md py-2 font-sans text-sm ${darkMode ? "bg-[#0a0a0b] border-neutral-800 text-white" : "bg-white border-gray-200 text-gray-900"}`}>
                    {socialLinks.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setFollowOpen(false)}
                        className="block px-4 py-2 hover:text-red-600 transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16 space-y-12">

        {/* SEO için sayfa başlığı (görünmez) */}
        <h1 className="sr-only">{categoryLabel(ui, content.title)}</h1>

        {/* TOP NEWS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${border} pr-0 lg:pr-6`}>
            {smallTop(top.leftA, true)}
            {smallTop(top.leftB, false)}
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
            <Link className="block group" href={articleHref(top.hero.articleId)}>
              <article className="space-y-3 cursor-pointer">
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img
                    src={top.hero.img}
                    alt={top.hero.alt || top.hero.title}
                    className="w-full h-[340px] sm:h-[400px] object-cover object-top group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h2 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {top.hero.title}
                  </h2>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    {top.hero.subtitle}
                  </p>
                  <div className="space-y-2">
                    <Tag tag={top.hero.tag} className="font-mono text-[13px] font-bold uppercase tracking-widest text-red-600" />
                    <NewsDate iso={top.hero.date} darkMode={darkMode} />
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${border} pl-0 lg:pl-6`}>
            {smallTop(top.rightA, true)}
            {smallTop(top.rightB, false)}
          </div>

        </div>

        {/* SHORTS VIDEO SECTION */}
        <section className={`pt-8 border-t space-y-6 ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              <Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">{ui.shortsVideo}</Link>
            </h2>
          </div>

          <div className="relative group">
            <button
              type="button"
              aria-label="Scroll left"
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
              {videos.map((video, vIdx) => (
                <div
                  key={video.id}
                  onClick={() => setActiveIndex(vIdx)}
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
                    <NewsDate iso={video.date} onDark />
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
              aria-label="Scroll right"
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

          {/* CARD 1: Spotlight */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex flex-col flex-1">
              <Link href={articleHref(spotlight.articleId)} className="group cursor-pointer flex flex-col flex-1 gap-3">
                <img src={spotlight.img} alt={spotlight.title} className="w-full h-[235px] object-cover object-top group-hover:opacity-90 transition-opacity" />
                <h3 className={`text-[24px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{spotlight.title}</h3>
                <Tag tag={spotlight.tag} className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider" />
                <NewsDate iso={spotlight.date} darkMode={darkMode} />
              </Link>
            </div>
          </div>

          {/* CARD 2: Trending */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex flex-col justify-between h-full space-y-4">
              {trending.map((item) => (
                <Link key={item.articleId} href={articleHref(item.articleId)} className="group cursor-pointer flex gap-4 items-center">
                  <img src={item.img} alt={item.title} className="w-32 sm:w-44 h-24 sm:h-28 object-cover object-top flex-shrink-0 shadow-sm" />
                  <div className="space-y-1.5">
                    <h4 className={`text-[20px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                    <Tag tag={item.tag} className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider" />
                    <NewsDate iso={item.date} darkMode={darkMode} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CARD 3: Person of the week */}
          {/* Kartın tamamı tıklanabilir: kişinin biyografisi açılır (/biography/isim-soyisim) */}
          <Link
            href={personHref(person)}
            aria-label={`${person.name} biography`}
            className={`group block lg:col-span-3 relative rounded-2xl border cursor-pointer transition-shadow hover:shadow-md ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-[#fbf8ff] border-[#efe6fb]"}`}
          >
            <div className="lg:absolute lg:inset-0 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-widest block text-[#a100ff]">
                  ★ {person.label}
                </span>
                <div className="overflow-hidden">
                  <img
                    src={person.img}
                    alt={person.alt}
                    className="w-full h-[190px] object-cover object-[center_35%] group-hover:opacity-90 transition-opacity"
                  />
                </div>
              </div>

              <div className="text-center space-y-1.5">
                <h3 className={`text-[24px] font-normal group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{person.name}</h3>
                <p className="text-xs font-mono text-[#a100ff] font-semibold">{person.role}</p>
                <p className={`text-[13px] leading-snug line-clamp-3 pt-1 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  {person.bio}
                </p>
              </div>

              <span className="block w-full py-2.5 rounded-lg bg-[#a100ff] group-hover:bg-[#8a00dd] text-white text-center text-xs font-mono font-bold uppercase tracking-wider transition-colors">
                <T k={"Read Profile"} />
              </span>
            </div>
          </Link>

        </div>

        {/* KATEGORİ BLOKLARI: 2 dikey görsel + yanında 2 sütun x 4 küçük haber */}
        {blocks.map((block) => (
          <div key={block.key} className={`grid grid-cols-2 lg:grid-cols-4 gap-6 font-serif pt-8 border-t ${border}`}>
            {block.big.map((item, idx) => (
              <Link key={item.articleId} href={articleHref(item.articleId)} className={`group block ${block.reverse ? (idx === 0 ? "lg:order-3" : "lg:order-4") : (idx === 0 ? "lg:order-1" : "lg:order-2")}`}>
                <LiveImg src={item.img} alt={item.title} live={isLive(item)} className={`w-full h-64 lg:h-[420px] object-cover object-top group-hover:opacity-90 transition-opacity ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`} />
                <Tag tag={item.tag} className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-red-600" />
                <h3 className={`mt-2 text-[24px] font-normal leading-[1.25] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
                <NewsDate iso={item.date} darkMode={darkMode} className="mt-2" />
              </Link>
            ))}

            {[block.small.slice(0, 4), block.small.slice(4, 8)].map((col, cIdx) => (
              <div key={cIdx} className={`col-span-2 lg:col-span-1 ${block.reverse ? `lg:border-r lg:pr-6 ${cIdx === 0 ? "lg:order-1" : "lg:order-2"}` : `lg:border-l lg:pl-6 ${cIdx === 0 ? "lg:order-3" : "lg:order-4"}`} ${border}`}>
                {col.map((item, idx) => (
                  <Link key={item.articleId} href={articleHref(item.articleId)} className={`group flex gap-4 items-center py-4 first:pt-0 last:pb-0 ${idx < col.length - 1 ? `border-b ${border}` : ""}`}>
                    <img src={item.img} alt={item.title} className="w-28 h-28 object-cover object-top flex-shrink-0" />
                    <div className="space-y-1.5">
                      <h4 className={`text-[18px] font-normal leading-[1.3] group-hover:underline line-clamp-4 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <Tag tag={item.tag} className="font-mono text-[10px] font-bold uppercase tracking-wider text-red-600" />
                      <NewsDate iso={item.date} darkMode={darkMode} />
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}

      </main>

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-14 pb-10 ${darkMode ? "bg-neutral-950 text-neutral-200" : "bg-neutral-100 text-neutral-900"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          
          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pb-10 border-b ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}>
            
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center">{ui.explore}</h4>
              <ul className={`grid grid-flow-col grid-rows-10 grid-cols-2 gap-x-10 gap-y-2.5 w-fit mx-auto text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {categories.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="hover:text-red-600 transition-colors"
                      {...(link.href.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {categoryLabel(ui, link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">{ui.watchListen}</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">{ui.shortsVideo}</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">{ui.aboutHeading}</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                <li><Link href={siteLinks.about} className="hover:text-red-600 transition-colors">{ui.aboutUs}</Link></li>
                <li><Link href={siteLinks.editorial} className="hover:text-red-600 transition-colors">{ui.editorialStandards}</Link></li>
                <li><Link href={siteLinks.contact} className="hover:text-red-600 transition-colors">{ui.contactUs}</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">{ui.follow}</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-6 border space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-300"}`}>
              <div className="space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-14 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-3 w-auto object-contain ${darkMode ? "brightness-200 invert" : "brightness-0"}`} />
                </div>
                <p className={`text-sm font-serif leading-relaxed italic ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                  &ldquo;{ui.tagline}&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? "border-neutral-800" : "border-neutral-200"}`}>
                <span className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                  {ui.established}
                </span>
              </div>
            </div>

          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between text-xs font-mono space-y-4 md:space-y-0 ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
            <div className="flex items-center space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-5 w-auto opacity-90" />
              <span>&copy; {new Date().getFullYear()} The VEXIA {content.footerName}. {ui.rightsReserved}</span>
            </div>

            <div className="flex space-x-6 text-xs font-bold">
              <Link href={siteLinks.privacy} className="hover:text-red-600 transition-colors">{ui.privacyPolicy}</Link>
              <Link href={siteLinks.terms} className="hover:text-red-600 transition-colors">{ui.termsOfService}</Link>
              <Link href={siteLinks.cookies} className="hover:text-red-600 transition-colors">{ui.cookiePreferences}</Link>
            </div>
          </div>

        </div>
      </footer>

      {/* YOUTUBE SHORTS MODAL PLAYER (ana sayfadakiyle aynı) */}
      {activeIndex !== null && (
        <ShortsModal
          videos={videos}
          startIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}

    </div>
  );
}

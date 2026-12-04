'use client';

// Ortak statik sayfa şablonu (Privacy, Terms, Cookie, About, Editorial, Contact).
// Header ve footer kategori sayfalarıyla aynıdır. Menü, adresler ve sosyal medya linkleri
// app/category/[slug]/categoryData.ts dosyasından gelir; orada değiştirince burası da güncellenir.
// Renkler "currentColor" ile verildiği için içerik açık/koyu modda otomatik uyum sağlar.

import T from '@/app/_components/T';
import React, { useEffect, useRef, useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { categories, siteLinks, socialLinks } from '@/app/[lang]/category/[slug]/categoryData';
import { useDarkMode } from './useDarkMode';

// ---------- İçerik yardımcıları (sayfa dosyalarında kullanılır) ----------

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] sm:text-base leading-7 opacity-85 mb-4">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2 mb-4 text-[15px] sm:text-base leading-7 opacity-85 marker:text-red-600">{children}</ul>;
}

export function OL({ children }: { children: React.ReactNode }) {
  return <ol className="list-decimal pl-6 space-y-2 mb-4 text-[15px] sm:text-base leading-7 opacity-85 marker:text-red-600 marker:font-bold">{children}</ol>;
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="font-serif text-lg font-bold mt-6 mb-2">{children}</h3>;
}

export function Callout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="my-6 border-l-4 border-red-600 bg-current/5 pl-5 pr-4 py-4">
      {title && <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-600 mb-2">{title}</p>}
      <div className="text-[15px] leading-7 opacity-90">{children}</div>
    </div>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http') || href.startsWith('mailto:');
  const cls = 'text-red-600 underline underline-offset-2 decoration-1 hover:opacity-80';
  if (external) {
    return (
      <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return <Link href={href} className={cls}>{children}</Link>;
}

// ---------- Şablon ----------

export type StaticSection = { id: string; title: string; body: React.ReactNode };

type Props = {
  eyebrow: string;            // başlığın üstündeki küçük kırmızı yazı
  title: string;
  intro?: string;             // başlığın altındaki özet
  updated?: string;           // "Last updated" tarihi
  sections?: StaticSection[]; // sol taraftaki içindekiler listesi bunlardan otomatik oluşur
  children?: React.ReactNode; // girişten sonra, bölümlerden önce gösterilir
};

export default function StaticPage({ eyebrow, title, intro, updated, sections = [], children }: Props) {
  const router = useRouter();
  const ui = useT();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useDarkMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (window.innerWidth < 640 || y < 30) setScrollStage(0);
      else if (y < 100) setScrollStage(1);
      else setScrollStage(2);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
                <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain" />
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
                <img src="/logo-text.png" alt="The Vexia Text" className={`h-full w-auto object-contain ${darkMode ? "brightness-200 invert" : ""}`} />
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

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16">
        <div className={`grid grid-cols-1 gap-10 ${sections.length > 0 ? "lg:grid-cols-[230px_minmax(0,1fr)]" : ""} max-w-5xl mx-auto`}>

          {/* İÇİNDEKİLER */}
          {sections.length > 0 && (
            <aside className="hidden lg:block">
              <nav aria-label="On this page" className="sticky top-24">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-600 mb-4"><T k={"On this page"} /></p>
                <ul className="space-y-2.5 text-sm border-l border-current/15">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="block pl-4 -ml-px border-l border-transparent hover:border-red-600 hover:text-red-600 opacity-80 hover:opacity-100 transition-colors">
                        <span className="font-mono text-[11px] opacity-60 mr-2">{String(i + 1).padStart(2, '0')}</span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

          {/* İÇERİK */}
          <article className="min-w-0">
            <header className="pb-8 mb-8 border-b border-current/15">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-600 mb-3">{eyebrow}</p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">{title}</h1>
              {intro && <p className="mt-5 text-lg sm:text-xl leading-8 opacity-80 font-serif">{intro}</p>}
              {updated && <p className="mt-5 font-mono text-xs uppercase tracking-wider opacity-60"><T k={"Last updated:"} /> {updated}</p>}
            </header>

            {children}

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                  <h2 className="font-serif text-2xl font-bold tracking-tight">
                    <span className="font-mono text-sm opacity-50 mr-2">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                </div>
                <div>{s.body}</div>
              </section>
            ))}
          </article>

        </div>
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
              <span>&copy; {new Date().getFullYear()} The VEXIA World News Group. {ui.rightsReserved}</span>
            </div>

            <div className="flex space-x-6 text-xs font-bold">
              <Link href={siteLinks.privacy} className="hover:text-red-600 transition-colors">{ui.privacyPolicy}</Link>
              <Link href={siteLinks.terms} className="hover:text-red-600 transition-colors">{ui.termsOfService}</Link>
              <Link href={siteLinks.cookies} className="hover:text-red-600 transition-colors">{ui.cookiePreferences}</Link>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

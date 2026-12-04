'use client';

import T, { translatePhrase } from '@/app/_components/T';
import { useLocale } from '@/app/_components/LocaleLink';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useDarkMode } from '@/app/_components/useDarkMode';
import { useSearchParams } from 'next/navigation';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { categories, siteLinks, socialLinks, type SearchItem } from '../category/[slug]/categoryData';

const PAGE_SIZE = 10;
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// "2026-11-19T14:30" -> "NOVEMBER 19, 2026"
function formatResultDate(iso: string) {
  const [y, m, d] = iso.split('T')[0].split('-').map(Number);
  if (!y || !m || !d) return '';
  return `${FULL_MONTHS[m - 1]} ${d}, ${y}`;
}

// Büyük/küçük harf, Türkçe karakter ve aksan farkı gözetmeden karşılaştırma
function norm(s: string) {
  return (s || '')
    .replace(/İ/g, 'i').replace(/I/g, 'i').replace(/ı/g, 'i')
    .toLowerCase()
    .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9%]+/g, ' ')
    .trim();
}

type SortKey = 'relevance' | 'newest' | 'oldest';

type Indexed = SearchItem & { _title: string; _tag: string; _cat: string; _sub: string };

// Aranan kelimelerin hepsi geçen haberler listelenir; başlıkta geçen kelimeler daha üstte çıkar
function scoreItem(item: Indexed, tokens: string[], phrase: string): number {
  let score = 0;
  for (const t of tokens) {
    const inTitle = item._title.includes(t);
    const inTag = item._tag.includes(t);
    const inCat = item._cat.includes(t);
    const inSub = item._sub.includes(t);
    if (!inTitle && !inTag && !inCat && !inSub) return 0;
    if (inTitle) score += 3;
    if (` ${item._title}`.includes(` ${t}`)) score += 2;
    if (inTag) score += 2;
    if (inCat) score += 1;
    if (inSub) score += 1;
  }
  if (tokens.length > 1 && item._title.includes(phrase)) score += 5;
  return score;
}

export default function SearchClient({ items }: { items: SearchItem[] }) {
  const router = useRouter();
  const ui = useT();
  const pageLang = useLocale();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  // Sayfadaki büyük arama kutusu
  const [input, setInput] = useState(urlQuery);
  const [sort, setSort] = useState<SortKey>('relevance');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const lastPushedRef = useRef(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // Header (sayfanın diğer sayfalarla ortak üst kısmı)
  const [darkMode, setDarkMode] = useDarkMode(); // koyu mod tüm sayfalarda ortak
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);

  // Header'dan yeni bir arama yapılınca (adres değişince) kutuyu güncelle
  useEffect(() => {
    if (urlQuery !== lastPushedRef.current) {
      lastPushedRef.current = urlQuery;
      setInput(urlQuery);
    }
  }, [urlQuery]);

  // Yazdıkça adresi güncelle (/search?q=...), geçmişe tek tek eklemeden
  useEffect(() => {
    const q = input.trim();
    if (q === lastPushedRef.current.trim()) return;
    const t = setTimeout(() => {
      lastPushedRef.current = q;
      router.replace(q ? `${siteLinks.search}?q=${encodeURIComponent(q)}` : siteLinks.search, { scroll: false });
    }, 350);
    return () => clearTimeout(t);
  }, [input, router]);

  // Arama değişince listeyi baştan göster
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [input, sort]);

  useEffect(() => {
    if (!followOpen) return;
    const onDown = (e: MouseEvent) => {
      if (followRef.current && !followRef.current.contains(e.target as Node)) setFollowOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [followOpen]);

  const indexed = useMemo<Indexed[]>(
    () =>
      items.map((it) => ({
        ...it,
        _title: norm(it.title),
        _tag: norm(it.tag),
        _cat: norm(it.category),
        _sub: norm(it.subtitle || ''),
      })),
    [items]
  );

  const results = useMemo(() => {
    const phrase = norm(input);
    const tokens = phrase.split(' ').filter(Boolean);
    if (!tokens.length) return [];
    const scored = indexed
      .map((item) => ({ item, score: scoreItem(item, tokens, phrase) }))
      .filter((r) => r.score > 0);
    scored.sort((a, b) => {
      const da = a.item.date || '';
      const db = b.item.date || '';
      if (sort === 'newest') return db.localeCompare(da);
      if (sort === 'oldest') return (da || '9999').localeCompare(db || '9999');
      return b.score - a.score || db.localeCompare(da);
    });
    return scored.map((r) => r.item);
  }, [indexed, input, sort]);

  const submitMain = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    lastPushedRef.current = q;
    router.replace(q ? `${siteLinks.search}?q=${encodeURIComponent(q)}` : siteLinks.search, { scroll: false });
    inputRef.current?.blur();
  };

  // Header'daki küçük arama kutusu: her sayfada olduğu gibi /search?q=... adresine gider
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setQuery('');
    router.push(`${siteLinks.search}?q=${encodeURIComponent(q)}`);
  };

  const hasQuery = input.trim().length > 0;
  const shown = results.slice(0, visible);

  const muted = darkMode ? 'text-neutral-400' : 'text-gray-600';
  const strong = darkMode ? 'text-[#f3f1ee]' : 'text-gray-900';
  const divider = darkMode ? 'border-neutral-800' : 'border-gray-200';

  return (
    <div
      className={`min-h-screen font-serif antialiased relative selection:bg-red-600 selection:text-white transition-colors duration-300 ${
        darkMode ? 'bg-[#0a0a0b] text-[#f3f1ee]' : 'bg-white text-gray-900'
      }`}
    >
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className={`w-full h-[3px] fixed top-0 left-0 z-50 ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}></div>

      {/* HEADER (DETAY SAYFASI İLE BİREBİR AYNI YAPI) */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b sticky top-[3px] shadow-xs py-2 ${
          darkMode ? 'bg-[#0a0a0b] border-neutral-800' : 'bg-white border-gray-200'
        }`}
      >
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">

            {/* SOL KISIM */}
            <div
              className={`flex items-center pl-0.5 md:pl-0 md:space-x-5 pr-4 py-1 ${menuOpen ? 'z-30' : 'z-10'} has-[[aria-expanded=true]]:z-40 font-sans ${
                darkMode ? 'bg-[#0a0a0b]' : 'bg-white'
              }`}
            >
              <div className="transition-all duration-300 flex items-center overflow-hidden w-6 opacity-100 mr-2">
                <Link href="/" className="block">
                  <img src="/logo-v.png" alt="V Logo" className="w-6 h-auto object-contain cursor-pointer" />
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
                  className={`focus:outline-none cursor-pointer flex items-center justify-center w-5 h-5 md:w-auto md:h-auto p-0 md:p-1 ${
                    darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'
                  }`}
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                {menuOpen && (
                  <div
                    className={`absolute left-0 top-full mt-2 z-50 border shadow-2xl rounded-md p-5 w-[340px] sm:w-[300px] md:w-[280px] lg:w-[320px] xl:w-[470px] grid grid-cols-2 xl:grid-cols-3 gap-x-2 gap-y-0.5 font-serif text-sm ${
                      darkMode ? 'bg-[#0a0a0b] border-neutral-800 text-white' : 'bg-white border-gray-200 text-gray-900'
                    }`}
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
                        {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {categoryLabel(ui, c.label)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-label="Search"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen((v) => !v)}
                className={`focus:outline-none cursor-pointer flex items-center justify-center w-5 h-5 md:w-auto md:h-auto p-0 md:p-1 ${
                  darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'
                }`}
              >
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
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setSearchOpen(false);
                        setQuery('');
                      }
                    }}
                    placeholder={ui.searchPlaceholder}
                    aria-label={ui.searchLabel}
                    className={`w-28 sm:w-36 md:w-44 text-[13px] bg-transparent border-b outline-none py-0.5 ${
                      darkMode
                        ? 'border-neutral-600 text-gray-200 placeholder-neutral-500'
                        : 'border-gray-400 text-gray-900 placeholder-gray-400'
                    }`}
                  />
                </form>
              )}

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`md:hidden w-5 h-5 p-0 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'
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

              {!searchOpen && (
                <Link
                  href={siteLinks.popular}
                  className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${
                    darkMode ? 'text-gray-300' : 'text-gray-900'
                  }`}
                >
                  {ui.popular}
                </Link>
              )}
              {!searchOpen && (
                <Link
                  href={siteLinks.latest}
                  className={`text-[13px] font-normal tracking-wide cursor-pointer hover:opacity-75 hidden md:inline ${
                    darkMode ? 'text-gray-300' : 'text-gray-900'
                  }`}
                >
                  {ui.latest}
                </Link>
              )}
            </div>

            {/* ORTA KISIM: TEXT LOGO (ANASAYFAYA YÖNLENİR) */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 hidden sm:flex items-center justify-center px-4 pointer-events-auto h-6 opacity-100 z-10 ${
                darkMode ? 'bg-[#0a0a0b]' : 'bg-white'
              }`}
            >
              <Link href="/" className="block h-full">
                <img
                  src="/logo-text.png"
                  alt="The Vexia Text"
                  className={`h-full w-auto object-contain cursor-pointer ${darkMode ? 'brightness-200 invert' : ''}`}
                />
              </Link>
            </div>

            {/* SAĞ KISIM */}
            <div className={`flex items-center space-x-4 pl-4 py-1 z-10 font-sans ${darkMode ? 'bg-[#0a0a0b]' : 'bg-white'}`}>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1 hidden md:flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${
                  darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'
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
              <Link
                href={siteLinks.signIn}
                className={`text-xs font-normal tracking-wide hidden sm:inline ${
                  darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-900 hover:opacity-75'
                }`}
              >
                {ui.signIn}
              </Link>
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
                  <div
                    className={`absolute right-0 top-full mt-2 z-50 w-44 border shadow-2xl rounded-md py-2 font-sans text-sm ${
                      darkMode ? 'bg-[#0a0a0b] border-neutral-800 text-white' : 'bg-white border-gray-200 text-gray-900'
                    }`}
                  >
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

      {/* ARAMA ALANI */}
      <main className="max-w-[640px] mx-auto px-4 pt-12 pb-20 min-h-[60vh]">
        <h1 className="sr-only">{hasQuery ? `Search results for “${input.trim()}”` : 'Search The Vexia'}</h1>

        {/* Arama kutusu */}
        <form role="search" onSubmit={submitMain}>
          <div
            className={`flex items-center gap-3 h-10 px-3 rounded-md ${
              darkMode ? 'bg-neutral-900 text-neutral-100' : 'bg-[#f3f3f3] text-gray-900'
            }`}
          >
            <svg className="w-5 h-5 flex-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M21 21l-5.2-5.2m2.2-5.3a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={input}
              autoFocus={!urlQuery}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search"
              aria-label={ui.searchLabel}
              className={`flex-1 min-w-0 bg-transparent outline-none font-sans text-[14px] [&::-webkit-search-cancel-button]:hidden ${
                darkMode ? 'placeholder-neutral-500' : 'placeholder-gray-500'
              }`}
            />
            {hasQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setInput('');
                  inputRef.current?.focus();
                }}
                className={`flex-none w-6 h-6 flex items-center justify-center rounded-full cursor-pointer ${
                  darkMode ? 'hover:bg-neutral-800' : 'hover:bg-gray-200'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            )}
          </div>
        </form>

        {/* Sekme: sadece makaleler (yazar sekmesi yok) */}
        <div className={`mt-4 flex border-b ${darkMode ? 'border-neutral-500' : 'border-black'}`}>
          <span
            aria-current="page"
            className="px-6 sm:px-8 pt-1 pb-2.5 font-mono text-[13px] tracking-wide uppercase text-red-600"
          >
            Articles ({results.length})
          </span>
        </div>

        {/* Bilgi satırı + sıralama */}
        <div className="mt-7 flex items-center justify-between gap-4 font-mono text-[11px]">
          <p className={strong}>
            <T k={"Showing"} /> <i>The Vexia</i> <T k={"articles"} />
          </p>
          <label className={`relative flex items-center gap-1 ${strong}`}>
            <span className="font-bold uppercase"><T k={"Sort:"} /></span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className={`appearance-none bg-transparent pr-5 outline-none cursor-pointer font-mono text-[11px] ${
                darkMode ? 'text-[#f3f1ee] [&>option]:bg-neutral-900' : 'text-gray-900'
              }`}
            >
              <option value="relevance">{translatePhrase("Relevance", pageLang)}</option>
              <option value="newest">{translatePhrase("Newest", pageLang)}</option>
              <option value="oldest">{translatePhrase("Oldest", pageLang)}</option>
            </select>
            <svg className="w-3.5 h-3.5 absolute right-0 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 9l6 6 6-6" />
            </svg>
          </label>
        </div>

        {/* Sonuçlar */}
        {!hasQuery ? (
          <p className={`mt-14 text-center text-[18px] ${muted}`}>
            <T k={"Search The Vexia for news, analysis and biographies."} />
          </p>
        ) : results.length === 0 ? (
          <div className="mt-14 text-center space-y-2">
            <p className={`text-[22px] ${strong}`}>No results for &ldquo;{input.trim()}&rdquo;</p>
            <p className={`text-[16px] ${muted}`}><T k={"Check the spelling or try a broader term."} /></p>
          </div>
        ) : (
          <>
            <ul className="mt-2">
              {shown.map((item) => (
                <li key={item.href} className={`border-b ${divider} last:border-b-0`}>
                  <Link href={item.href} className="group flex items-start justify-between gap-5 sm:gap-12 py-7">
                    <div className="min-w-0 flex-1">
                      <h2 className={`text-[21px] sm:text-[28px] font-normal leading-[1.15] group-hover:underline decoration-1 underline-offset-3 ${strong}`}>
                        {item.title}
                      </h2>
                      {item.subtitle && (
                        <p className={`mt-2.5 text-[16px] sm:text-[17px] leading-[1.5] line-clamp-3 ${darkMode ? 'text-neutral-300' : 'text-gray-900'}`}>
                          {item.subtitle}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                        <span className={strong}>{item.category}</span>
                        {item.date && (
                          <time dateTime={item.date} className="text-red-600">
                            {formatResultDate(item.date)}
                          </time>
                        )}
                      </div>
                    </div>
                    {item.img && (
                      <div className={`flex-none w-[110px] h-[74px] sm:w-[189px] sm:h-[126px] overflow-hidden ${darkMode ? 'bg-neutral-900' : 'bg-gray-100'}`}>
                        <img
                          src={item.img}
                          alt={item.alt || item.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:opacity-90 transition-opacity"
                        />
                      </div>
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {visible < results.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className={`font-mono text-[12px] font-bold uppercase tracking-widest px-6 py-2.5 border transition-colors cursor-pointer ${
                    darkMode ? 'border-neutral-600 hover:bg-neutral-900' : 'border-black hover:bg-black hover:text-white'
                  }`}
                >
                  <T k={"Load more"} />
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* FOOTER (DİĞER SAYFALARLA BİREBİR AYNI YAPI) */}
      <footer
        className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-14 pb-10 ${
          darkMode ? 'bg-neutral-950 text-neutral-200' : 'bg-neutral-100 text-neutral-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 space-y-10">

          <div
            className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pb-10 border-b ${
              darkMode ? 'border-neutral-800' : 'border-neutral-300'
            }`}
          >

            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center">{ui.explore}</h4>
              <ul
                className={`grid grid-flow-col grid-rows-10 grid-cols-2 gap-x-10 gap-y-2.5 w-fit mx-auto text-sm font-serif ${
                  darkMode ? 'text-neutral-300' : 'text-neutral-800'
                }`}
              >
                {categories.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-red-600 transition-colors"
                      {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {categoryLabel(ui, link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">{ui.watchListen}</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                <li><Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">{ui.shortsVideo}</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">{ui.aboutHeading}</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                <li><Link href={siteLinks.about} className="hover:text-red-600 transition-colors">{ui.aboutUs}</Link></li>
                <li><Link href={siteLinks.editorial} className="hover:text-red-600 transition-colors">{ui.editorialStandards}</Link></li>
                <li><Link href={siteLinks.contact} className="hover:text-red-600 transition-colors">{ui.contactUs}</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">{ui.follow}</h4>
              <ul className={`space-y-2.5 text-sm font-serif ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-6 border space-y-4 ${
                darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-300'
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-14 h-auto object-contain" />
                  <img
                    src="/logo-text.png"
                    alt="The VEXIA Text"
                    className={`h-3 w-auto object-contain ${darkMode ? 'brightness-200 invert' : 'brightness-0'}`}
                  />
                </div>
                <p className={`text-sm font-serif leading-relaxed italic ${darkMode ? 'text-neutral-400' : 'text-neutral-700'}`}>
                  &ldquo;{ui.tagline}&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'}`}>
                <span
                  className={`text-xs font-mono font-bold uppercase tracking-widest ${
                    darkMode ? 'text-neutral-400' : 'text-gray-900'
                  }`}
                >
                  {ui.established}
                </span>
              </div>
            </div>

          </div>

          <div
            className={`flex flex-col md:flex-row items-center justify-between text-xs font-mono space-y-4 md:space-y-0 ${
              darkMode ? 'text-neutral-400' : 'text-neutral-700'
            }`}
          >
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

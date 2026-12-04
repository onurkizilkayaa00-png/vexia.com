'use client';

// Header'daki dil seçici. Seçilen dil çereze (vx-lang) kaydedilir ve ziyaretçi
// aynı sayfanın o dildeki adresine gider (örn. /article/x -> /tr/article/x).

import React, { useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleLink';
import { LOCALES, LOCALE_COOKIE, LOCALE_NAMES, localizeHref, type Locale } from './i18n';

// Her dilin bayrağı (flagcdn.com'un resmi bayrak görselleri). Portekizce Brezilya, Arapça Suudi Arabistan bayrağıyla.
const FLAG: Record<string, string> = { en: 'gb', tr: 'tr', de: 'de', fr: 'fr', es: 'es', pt: 'br', ar: 'sa' };

function Flag({ lang, className = '' }: { lang: string; className?: string }) {
  return (
    <img
      src={`https://flagcdn.com/${FLAG[lang] || 'un'}.svg`}
      alt=""
      aria-hidden="true"
      width={20}
      height={14}
      className={`inline-block w-5 h-[14px] object-cover rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)] ${className}`}
    />
  );
}

export default function LanguageSwitcher({ darkMode, className = '', align = 'right' }: { darkMode: boolean; className?: string; align?: 'left' | 'right' }) {
  const current = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Dışarı tıklanınca ya da Esc'e basılınca kapansın
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (lang: Locale) => {
    setOpen(false);
    try {
      document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    } catch {
      /* çerez yazılamazsa sadece sayfa değişir */
    }
    if (lang === current) return;
    const { pathname, search, hash } = window.location;
    window.location.assign(localizeHref(pathname + search, lang) + hash);
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${LOCALE_NAMES[current]}`}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide cursor-pointer focus:outline-none ${
          darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-900 hover:opacity-75'
        }`}
      >
        <Flag lang={current} />
        <span className="ml-0.5">{current}</span>
        <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose language"
          className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} top-full mt-2 z-50 w-48 border shadow-2xl rounded-md py-1.5 font-sans text-sm ${
            darkMode ? 'bg-[#0a0a0b] border-neutral-800 text-white' : 'bg-white border-gray-200 text-gray-900'
          }`}
        >
          {LOCALES.map((lang) => (
            <li key={lang} role="option" aria-selected={lang === current}>
              <button
                type="button"
                onClick={() => choose(lang)}
                lang={lang}
                className={`w-full flex items-center justify-between px-4 py-2 text-left cursor-pointer hover:text-red-600 transition-colors ${
                  lang === current ? 'font-bold text-red-600' : ''
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Flag lang={lang} />
                  <span>{LOCALE_NAMES[lang]}</span>
                </span>
                <span className="font-mono text-[10px] uppercase opacity-60">{lang}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

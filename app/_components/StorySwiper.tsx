'use client';

// Haber detayında sonraki / önceki habere geçiş.
// Mobil: altta kırmızı "kaydır" düğmesi; sola kaydırınca sonraki, sağa kaydırınca önceki haber.
// Masaüstü: sağ ve sol kenarda kırmızı düğmeler; dokunmatik yüzeyde yatay kaydırma ve ← → tuşları da çalışır.

import { useEffect, useRef, useState } from 'react';
import { useLocale, useLocaleRouter } from './LocaleLink';
import type { StoryLink } from '@/app/_lib/live';

const TEXT: Record<string, { next: string; prev: string; swipe: string }> = {
  en: { next: 'Next story', prev: 'Previous', swipe: 'Swipe for next story' },
  tr: { next: 'Sonraki haber', prev: 'Önceki', swipe: 'Sonraki haber için kaydır' },
  de: { next: 'Nächste Story', prev: 'Zurück', swipe: 'Wischen für nächste Story' },
  fr: { next: 'Article suivant', prev: 'Précédent', swipe: 'Glissez pour l’article suivant' },
  es: { next: 'Siguiente noticia', prev: 'Anterior', swipe: 'Desliza para la siguiente' },
  pt: { next: 'Próxima notícia', prev: 'Anterior', swipe: 'Deslize para a próxima' },
  ar: { next: 'الخبر التالي', prev: 'السابق', swipe: 'اسحب للخبر التالي' },
};

// Dokunulan yer kendi içinde yatay kayan bir alan mı? (video şeridi gibi) — orada sayfa değişmesin
function inHorizontalScroller(el: EventTarget | null) {
  let n = el as HTMLElement | null;
  while (n && n !== document.body) {
    if (n.scrollWidth > n.clientWidth + 4) {
      const ox = getComputedStyle(n).overflowX;
      if (ox === 'auto' || ox === 'scroll') return true;
    }
    if (n.dataset?.noswipe !== undefined) return true;
    n = n.parentElement;
  }
  return false;
}

export default function StorySwiper({ prev, next }: { prev?: StoryLink | null; next?: StoryLink | null }) {
  const lang = useLocale();
  const t = TEXT[lang] || TEXT.en;
  const rtl = lang === 'ar';
  const router = useLocaleRouter();
  const [drag, setDrag] = useState(0); // parmağın yatay kayması (px), görsel geri bildirim
  const [leaving, setLeaving] = useState<'next' | 'prev' | null>(null);
  const [hint, setHint] = useState(true);
  const busy = useRef(false);

  const go = (dir: 'next' | 'prev') => {
    const target = dir === 'next' ? next : prev;
    if (!target || busy.current) return;
    busy.current = true;
    setLeaving(dir);
    router.push(`/article/${encodeURIComponent(target.slug)}`);
  };

  useEffect(() => {
    if (next) router.prefetch(`/article/${encodeURIComponent(next.slug)}`);
    if (prev) router.prefetch(`/article/${encodeURIComponent(prev.slug)}`);
    const h = setTimeout(() => setHint(false), 7000);
    return () => clearTimeout(h);
  }, [next, prev, router]);

  useEffect(() => {
    // Arapçada yönler ters: sağa kaydırmak "sonraki"
    const toNext = (dx: number) => (rtl ? dx > 0 : dx < 0);
    let sx = 0, sy = 0, active = false, horizontal: boolean | null = null;

    const start = (e: TouchEvent) => {
      if (e.touches.length !== 1 || inHorizontalScroller(e.target)) return;
      active = true;
      horizontal = null;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    };
    const move = (e: TouchEvent) => {
      if (!active) return;
      const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
      if (horizontal === null && Math.abs(dx) + Math.abs(dy) > 12) horizontal = Math.abs(dx) > Math.abs(dy) * 1.4;
      if (horizontal) setDrag(dx);
    };
    const end = (e: TouchEvent) => {
      if (!active) return;
      active = false;
      const dx = (e.changedTouches[0]?.clientX ?? sx) - sx;
      setDrag(0);
      if (!horizontal || Math.abs(dx) < 80) return;
      go(toNext(dx) ? 'next' : 'prev');
    };

    // Dokunmatik yüzey (trackpad) ile yatay kaydırma
    let acc = 0, accTimer: ReturnType<typeof setTimeout> | undefined;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 2 || inHorizontalScroller(e.target)) return;
      acc += e.deltaX;
      clearTimeout(accTimer);
      accTimer = setTimeout(() => (acc = 0), 250);
      if (Math.abs(acc) > 160) {
        const dir = (rtl ? acc < 0 : acc > 0) ? 'next' : 'prev';
        acc = 0;
        go(dir);
      }
    };
    const key = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(rtl ? 'prev' : 'next');
      if (e.key === 'ArrowLeft') go(rtl ? 'next' : 'prev');
    };

    window.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('touchend', end);
    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('touchstart', start);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', end);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', key);
      clearTimeout(accTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [next, prev, rtl]);

  if (!next && !prev) return null;
  const pull = Math.max(-1, Math.min(1, drag / 120)); // -1..1
  const nextSide = rtl ? 'left' : 'right';

  return (
    <>
      {/* Kaydırma sırasında kenarda beliren ok */}
      {drag !== 0 && (
        <div
          aria-hidden
          className={`fixed top-1/2 z-50 -translate-y-1/2 w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg pointer-events-none ${drag < 0 ? 'right-3' : 'left-3'}`}
          style={{ opacity: Math.min(1, Math.abs(pull) * 1.2), transform: `translateY(-50%) scale(${0.6 + Math.abs(pull) * 0.4})` }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={drag < 0 ? '' : 'rotate-180'}>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </div>
      )}

      {/* Sayfa değişirken ince kırmızı çizgi */}
      {leaving && <div className="fixed top-0 left-0 z-[60] h-[3px] bg-red-600 animate-[swiperbar_1.2s_ease-out_forwards]" />}

      {/* MOBİL: altta kırmızı kaydır düğmesi */}
      <div className="sm:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center pointer-events-none" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="pointer-events-auto flex items-center rounded-full bg-red-600 text-white shadow-[0_8px_24px_rgba(220,38,38,0.35)] overflow-hidden">
          {prev && (
            <button type="button" onClick={() => go('prev')} aria-label={t.prev} className="pl-3.5 pr-2 py-3 active:bg-red-700">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={rtl ? '' : 'rotate-180'}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          )}
          <button
            type="button"
            onClick={() => go('next')}
            disabled={!next}
            className={`flex items-center gap-2 py-3 ${prev ? 'pl-1 border-l border-white/25' : 'pl-4'} pr-4 active:bg-red-700 disabled:opacity-60`}
          >
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">{hint ? t.swipe : t.next}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`${rtl ? 'rotate-180' : ''} ${hint ? 'animate-[swipehint_1.6s_ease-in-out_infinite]' : ''}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      {/* MASAÜSTÜ: kenarlarda düğmeler (üzerine gelince haber başlığı açılır) */}
      {next && (
        <button
          type="button"
          onClick={() => go('next')}
          className={`hidden sm:flex group fixed top-1/2 -translate-y-1/2 z-40 ${nextSide}-0 items-center gap-3 bg-red-600 hover:bg-red-700 text-white shadow-[0_8px_24px_rgba(220,38,38,0.35)] transition-all ${rtl ? 'rounded-r-full pr-3 pl-4 flex-row-reverse' : 'rounded-l-full pl-3 pr-4'} py-3`}
          style={{ transform: `translateY(-50%) translateX(${(rtl ? 1 : -1) * Math.max(0, -pull) * 8}px)` }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${rtl ? 'rotate-180' : ''} ${hint ? 'animate-[swipehint_1.6s_ease-in-out_infinite]' : ''}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          <span className="flex flex-col items-start text-left max-w-0 group-hover:max-w-[240px] overflow-hidden transition-[max-width] duration-300">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">{t.next}</span>
            <span className="text-[13px] font-serif leading-snug line-clamp-2 w-[240px]">{next.title}</span>
          </span>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest [writing-mode:vertical-rl] rotate-180 group-hover:hidden">{t.next}</span>
        </button>
      )}
      {prev && (
        <button
          type="button"
          onClick={() => go('prev')}
          aria-label={`${t.prev}: ${prev.title}`}
          className={`hidden sm:flex group fixed top-1/2 -translate-y-1/2 z-40 ${rtl ? 'right-0 rounded-l-full pl-3 pr-3' : 'left-0 rounded-r-full pr-3 pl-3'} items-center gap-2 py-3 bg-white/90 hover:bg-red-600 text-red-600 hover:text-white border border-red-600 ${rtl ? 'border-r-0' : 'border-l-0'} shadow-sm transition-colors`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={rtl ? '' : 'rotate-180'}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          <span className="max-w-0 group-hover:max-w-[200px] overflow-hidden transition-[max-width] duration-300 text-[13px] font-serif whitespace-nowrap text-ellipsis">{prev.title}</span>
        </button>
      )}

      <style>{`
        @keyframes swipehint { 0%,100% { transform: translateX(0); } 50% { transform: translateX(${rtl ? -5 : 5}px); } }
        @keyframes swiperbar { from { width: 0; } to { width: 85%; } }
      `}</style>
    </>
  );
}

'use client';

// Haber detayında sonraki / önceki habere geçiş.
// Mobil: kaynakların altında kırmızı "kaydır" düğmesi (StorySwipeInline); sola kaydırınca sonraki, sağa kaydırınca önceki haber.
// Masaüstü: sağ ve sol kenarda kırmızı düğmeler; dokunmatik yüzeyde yatay kaydırma ve ← → tuşları da çalışır.

import { useEffect, useRef, useState } from 'react';
import { useLocale, useLocaleRouter } from './LocaleLink';
import type { StoryLink } from '@/app/_lib/live';

const TEXT: Record<string, { next: string; prev: string; prevFull: string; swipe: string }> = {
  en: { next: 'Next story', prev: 'Previous', prevFull: 'Previous story', swipe: 'Swipe for next story' },
  tr: { next: 'Sonraki haber', prev: 'Önceki', prevFull: 'Önceki haber', swipe: 'Sonraki haber için kaydır' },
  de: { next: 'Nächste Story', prev: 'Zurück', prevFull: 'Vorherige Story', swipe: 'Wischen für nächste Story' },
  fr: { next: 'Article suivant', prev: 'Précédent', prevFull: 'Article précédent', swipe: 'Glissez pour l’article suivant' },
  es: { next: 'Siguiente noticia', prev: 'Anterior', prevFull: 'Noticia anterior', swipe: 'Desliza para la siguiente' },
  pt: { next: 'Próxima notícia', prev: 'Anterior', prevFull: 'Notícia anterior', swipe: 'Deslize para a próxima' },
  ar: { next: 'الخبر التالي', prev: 'السابق', prevFull: 'الخبر السابق', swipe: 'اسحب للخبر التالي' },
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

      {/* MASAÜSTÜ: kenarlarda kırmızı düğmeler. Üzerine gelince yanında başlık paneli açılır;
          düğmenin kendisi boyut değiştirmez (imleç kenardayken titreme olmaz). Panel okuma çubuğuna değmeyecek kadar dar. */}
      {next && (
        <div className={`hidden sm:block group fixed top-1/2 -translate-y-1/2 z-40 ${rtl ? 'left-0' : 'right-0'}`}>
          <div
            className={`pointer-events-none absolute top-0 h-full w-[180px] flex flex-col justify-center gap-1 px-4 bg-red-600 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:pointer-events-auto ${rtl ? 'left-full rounded-r-2xl -translate-x-2 group-hover:translate-x-0' : 'right-full rounded-l-2xl translate-x-2 group-hover:translate-x-0'}`}
            onClick={() => go('next')}
          >
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-80">{t.next}</span>
            <span className="text-[13px] font-serif leading-snug line-clamp-3">{next.title}</span>
          </div>
          <button
            type="button"
            onClick={() => go('next')}
            aria-label={`${t.next}: ${next.title}`}
            className={`relative w-[52px] h-[132px] flex flex-col items-center justify-center gap-3 bg-red-600 text-white shadow-[0_8px_24px_rgba(220,38,38,0.3)] cursor-pointer ${rtl ? 'rounded-r-2xl group-hover:rounded-r-none' : 'rounded-l-2xl group-hover:rounded-l-none'}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`${rtl ? 'rotate-180' : ''} ${hint ? 'animate-[swipehint_1.6s_ease-in-out_infinite]' : ''}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">{t.next}</span>
          </button>
        </div>
      )}
      {prev && (
        <div className={`hidden sm:block group fixed top-1/2 -translate-y-1/2 z-40 ${rtl ? 'right-0' : 'left-0'}`}>
          <div
            className={`pointer-events-none absolute top-0 h-full w-[180px] flex flex-col justify-center gap-1 px-4 bg-red-600 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:pointer-events-auto ${rtl ? 'right-full rounded-l-2xl translate-x-2 group-hover:translate-x-0' : 'left-full rounded-r-2xl -translate-x-2 group-hover:translate-x-0'}`}
            onClick={() => go('prev')}
          >
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-80">{t.prevFull}</span>
            <span className="text-[13px] font-serif leading-snug line-clamp-3">{prev.title}</span>
          </div>
          <button
            type="button"
            onClick={() => go('prev')}
            aria-label={`${t.prevFull}: ${prev.title}`}
            className={`relative w-[52px] h-[132px] flex flex-col items-center justify-center gap-3 bg-red-600 text-white shadow-[0_8px_24px_rgba(220,38,38,0.3)] cursor-pointer ${rtl ? 'rounded-l-2xl group-hover:rounded-l-none' : 'rounded-r-2xl group-hover:rounded-r-none'}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={rtl ? '' : 'rotate-180'}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">{t.prevFull}</span>
          </button>
        </div>
      )}

      <style>{`
        @keyframes swipehint { 0%,100% { transform: translateX(0); } 50% { transform: translateX(${rtl ? -5 : 5}px); } }
        @keyframes swiperbar { from { width: 0; } to { width: 85%; } }
      `}</style>
    </>
  );
}

// MOBİL: haberin içinde (kaynakların hemen altında) duran, sayfayla birlikte kayan kırmızı düğme
export function StorySwipeInline({ prev, next }: { prev?: StoryLink | null; next?: StoryLink | null }) {
  const lang = useLocale();
  const t = TEXT[lang] || TEXT.en;
  const rtl = lang === 'ar';
  const router = useLocaleRouter();
  if (!next && !prev) return null;
  const open = (s?: StoryLink | null) => s && router.push(`/article/${encodeURIComponent(s.slug)}`);
  return (
    <div className="sm:hidden mt-6 flex items-stretch rounded-2xl bg-red-600 text-white overflow-hidden shadow-[0_8px_24px_rgba(220,38,38,0.25)]">
      {prev && (
        <button type="button" onClick={() => open(prev)} aria-label={`${t.prevFull}: ${prev.title}`} className="px-4 flex items-center border-r border-white/25 active:bg-black/10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={rtl ? '' : 'rotate-180'}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      )}
      {next && (
        <button type="button" onClick={() => open(next)} className="flex-1 flex items-center gap-3 px-4 py-3.5 text-left active:bg-black/10">
          <span className="flex-1 min-w-0">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-widest opacity-85">{t.swipe}</span>
            <span className="block text-[14px] font-serif leading-snug line-clamp-2 mt-0.5">{next.title}</span>
          </span>
          <span className="shrink-0 flex items-center animate-[swipehint_1.6s_ease-in-out_infinite]" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={rtl ? 'rotate-180' : ''}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </button>
      )}
      <style>{`@keyframes swipehint { 0%,100% { transform: translateX(0); } 50% { transform: translateX(${rtl ? -6 : 6}px); } }`}</style>
    </div>
  );
}

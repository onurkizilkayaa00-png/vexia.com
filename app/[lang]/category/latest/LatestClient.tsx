'use client';
import { fillVideos, firstSentence, LIVE_FALLBACK_IMG } from '@/app/_lib/liveFill';
import { storyTag } from '@/app/_lib/categoryHref';
import type { LiveShort, LiveStory } from '@/app/_lib/live';

import T from '@/app/_components/T';
import React, { useRef, useState, useEffect } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useDarkMode } from '@/app/_components/useDarkMode';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { createPortal } from 'react-dom';

// Video veritabanı (hepsi YouTube Shorts / dikey videolar)
const videoExplainers = [
  {
    id: 1,
    title: "EU and Canada 'stronger together' - Carney speaks to EU Parliament",
    img: "https://i.ytimg.com/vi/WLdJh67rJIU/hqdefault.jpg",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/shorts/WLdJh67rJIU"
  },
  {
    id: 2,
    title: "'Send them back' chants in EU Parliament after anti-migrant bill passes",
    img: "https://i.ytimg.com/vi/CP1SAz_OtpE/hqdefault.jpg",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/shorts/CP1SAz_OtpE"
  },
  {
    id: 3,
    title: "European Parliament's Rima Hassan: I'm a target of 'political harassment'",
    img: "https://i.ytimg.com/vi/vFjWqlqLsiI/hqdefault.jpg",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/shorts/vFjWqlqLsiI"
  },
  {
    id: 4,
    title: "YouTuber Elected to EU Parliament: The Future of Politics?",
    img: "https://i.ytimg.com/vi/YBN9CHrkkWE/hqdefault.jpg",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/shorts/YBN9CHrkkWE"
  },
  {
    id: 5,
    title: "Is it true? The European Parliament on disinformation",
    img: "https://i.ytimg.com/vi/FhVvlVC6kjU/hqdefault.jpg",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/shorts/FhVvlVC6kjU"
  },
  {
    id: 6,
    title: "Euronews Albania: Lajmet kryesore",
    img: "https://i.ytimg.com/vi/zlel6omRx5M/hqdefault.jpg",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/shorts/zlel6omRx5M"
  }
];

// Örnek haber veri havuzu (40+ başlangıç ve yükleme için)
const allLatestFeedItems = Array.from({ length: 120 }, (_, index) => {
  const categoriesList = ["Politics", "World", "Tech", "Economy", "Lifestyle", "Culture", "Sports"];
  const titles = [
    "Global Markets Adapt to Rapidly Changing Monetary Policies",
    "New Breakthroughs in Renewable Energy Infrastructure",
    "Urban Planning Strategies for Sustainable Metropolitan Areas",
    "The Evolution of Digital Privacy Standards Across Borders",
    "Exploring the Next Frontier of Artificial Intelligence Applications",
    "Cultural Shifts in Modern Workplace Architecture and Design",
    "International Trade Agreements Enter a New Phase of Negotiation"
  ];
  const images = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80"
  ];
  return {
    id: index + 1,
    time: `${(index + 1) * 5}m ago`,
    category: categoriesList[index % categoriesList.length],
    title: titles[index % titles.length],
    description: "In-depth coverage and analysis regarding recent developments and global implications.",
    img: images[index % images.length],
    href: ""
  };
});

// Kategoriler listesi
const categories = [
  { label: "World", href: "/category/world" },
  { label: "Politics", href: "/category/politics" },
  { label: "Tech", href: "/category/tech" },
  { label: "Sports", href: "https://vexiasports.com" },
  { label: "Lifestyle", href: "/category/lifestyle" },
  { label: "Art-Culture", href: "/category/art-culture" },
  { label: "Biographies", href: "/category/biographies" },
  { label: "Economy", href: "/category/economy" },
  { label: "Tv-series", href: "/category/tv-series" },
  { label: "Tv-shows", href: "/category/tv-shows" },
  { label: "Poetry", href: "/category/poetry" },
  { label: "Gastronomy", href: "/category/gastronomy" },
  { label: "Travel", href: "/category/travel" },
  { label: "AI", href: "/category/ai" },
  { label: "Human-Stories", href: "/category/human-stories" },
  { label: "Movies", href: "/category/movies" },
  { label: "Poems", href: "/category/poems" },
  { label: "Poets", href: "/category/poets" },
  { label: "The Feed", href: "/category/the-feed" }
];

const siteLinks = {
  popular: "/category/popular",
  latest: "/category/latest",
  search: "/search",
  signIn: "/sign-in",
  about: "/about",
  editorial: "/editorial-standards",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
  cookies: "/cookie-preferences",
  shorts: "/category/videos"
};

const socialLinks = [
  { label: "X (Twitter)", href: "https://x.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "TikTok", href: "https://www.tiktok.com" }
];

const articleHref = (slugOrId: string | number) => `/article/${slugOrId}`;
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const SHORTS_LOGO = '/kırmızı_beyaz_logo.png';
const SHORTS_LOGO_FALLBACK = '/logo-v.png';

let ytApiPromise: Promise<any> | null = null;
function loadYouTubeApi(): Promise<any> {
  if (typeof window === 'undefined') return Promise.reject();
  const w = window as any;
  if (w.YT && w.YT.Player) return Promise.resolve(w.YT);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      resolve(w.YT);
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  });
  return ytApiPromise;
}

function getYouTubeId(url: string) {
  const m = url.match(/(?:embed\/|shorts\/|youtu\.be\/|[?&]v=)([\w-]{11})/);
  return m ? m[1] : '';
}

function formatTime(s: number) {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

function SvgIcon({ children, size = 20 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const ICONS = {
  play: <path d="M8 5v14l11-7z" fill="currentColor" />,
  pause: (
    <>
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  volume: (
    <>
      <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" />
      <path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
    </>
  ),
  mute: (
    <>
      <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" />
      <path d="M22 9l-6 6M16 9l6 6" />
    </>
  ),
  settings: (
    <>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </>
  ),
  share: <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v14" />,
  fsEnter: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  fsExit: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  up: <path d="M6 15l6-6 6 6" />,
  down: <path d="M6 9l6 6 6-6" />,
};

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const HEADER_H = 76;
const WIDTH_FACTOR = 1.15;
const FOOTER_H = 120;

type ShortItem = { id: number; title: string; embedUrl: string };

function ShortsModal({
  videos,
  startIndex,
  onClose,
}: {
  videos: ShortItem[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const indexRef = useRef(startIndex);
  const playerRef = useRef<any>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLDivElement>(null);
  const lastNavRef = useRef(0);
  const dirRef = useRef<1 | -1>(1);
  const touchY = useRef<number | null>(null);
  const swipedRef = useRef(false);
  const speedRef = useRef(1);
  const errTimer = useRef<any>(null);
  const toastTimer = useRef<any>(null);
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const onErrorRef = useRef<() => void>(() => {});

  const [ready, setReady] = useState(false);
  const [playerState, setPlayerState] = useState<number>(-1);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [scrubFrac, setScrubFrac] = useState<number | null>(null);
  const [speed, setSpeed] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [error, setError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const current = videos[index];
  const currentId = getYouTubeId(current.embedUrl);

  const showToast = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  };

  const go = (dir: 1 | -1) => {
    const now = Date.now();
    if (now - lastNavRef.current < 600) return;
    const next = indexRef.current + dir;
    if (next < 0 || next >= videos.length) return;
    lastNavRef.current = now;
    dirRef.current = dir;
    indexRef.current = next;
    setMenuOpen(false);
    setIndex(next);
  };

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p || typeof p.getPlayerState !== 'function') return;
    const st = p.getPlayerState();
    if (st === 1 || st === 3) p.pauseVideo();
    else p.playVideo();
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (p.isMuted()) p.unMute();
    else p.mute();
    setMuted(p.isMuted());
  };

  const seekBy = (delta: number) => {
    const p = playerRef.current;
    if (!p || typeof p.getCurrentTime !== 'function') return;
    const d = p.getDuration() || 0;
    const t = Math.max(0, Math.min(d || Infinity, p.getCurrentTime() + delta));
    p.seekTo(t, true);
    setTime(t);
  };

  const changeSpeed = (r: number) => {
    const p = playerRef.current;
    try { p?.setPlaybackRate(r); } catch {}
    speedRef.current = r;
    setSpeed(r);
    setMenuOpen(false);
  };

  const toggleFullscreen = () => {
    const el: any = rootRef.current;
    const doc: any = document;
    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      (doc.exitFullscreen || doc.webkitExitFullscreen)?.call(doc);
      return;
    }
    const req = el?.requestFullscreen || el?.webkitRequestFullscreen;
    if (req) req.call(el);
    else showToast('Tam ekran bu tarayıcıda desteklenmiyor');
  };

  const share = async () => {
    const url = `https://www.youtube.com/shorts/${currentId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: current.title, url });
        return;
      }
    } catch (e: any) {
      if (e?.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Bağlantı kopyalandı');
    } catch {
      window.open(url, '_blank', 'noopener');
    }
  };

  const fracFromX = (clientX: number) => {
    const el = seekRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };
  const onSeekDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setScrubFrac(fracFromX(e.clientX));
  };
  const onSeekMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scrubFrac !== null) setScrubFrac(fracFromX(e.clientX));
  };
  const onSeekUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scrubFrac === null) return;
    const f = fracFromX(e.clientX);
    const p = playerRef.current;
    const d = p?.getDuration?.() || duration;
    if (p && d) {
      p.seekTo(f * d, true);
      setTime(f * d);
    }
    setScrubFrac(null);
  };

  useEffect(() => {
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 15) return;
      go(e.deltaY > 0 ? 1 : -1);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  keyRef.current = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); go(1); break;
      case 'ArrowUp': e.preventDefault(); go(-1); break;
      case 'ArrowRight': e.preventDefault(); seekBy(5); break;
      case 'ArrowLeft': e.preventDefault(); seekBy(-5); break;
      case ' ':
      case 'k':
      case 'K': e.preventDefault(); togglePlay(); break;
      case 'm':
      case 'M': toggleMute(); break;
      case 'f':
      case 'F': toggleFullscreen(); break;
      case 'Escape': if (!(document as any).fullscreenElement) onClose(); break;
    }
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  useEffect(() => {
    const onFs = () => setIsFs(!!((document as any).fullscreenElement || (document as any).webkitFullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    document.addEventListener('webkitfullscreenchange', onFs);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      document.removeEventListener('webkitfullscreenchange', onFs);
      if ((document as any).fullscreenElement) (document as any).exitFullscreen?.();
    };
  }, []);

  onErrorRef.current = () => {
    setError(true);
    setPlayerState(-1);
    const next = indexRef.current + dirRef.current;
    if (next >= 0 && next < videos.length) {
      clearTimeout(errTimer.current);
      errTimer.current = setTimeout(() => {
        lastNavRef.current = 0;
        go(dirRef.current);
      }, 1800);
    }
  };

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !hostRef.current) return;
      const holder = document.createElement('div');
      hostRef.current.appendChild(holder);
      playerRef.current = new YT.Player(holder, {
        width: '100%',
        height: '100%',
        videoId: getYouTubeId(videos[indexRef.current].embedUrl),
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          cc_load_policy: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (e: any) => {
            setReady(true);
            e.target.unMute?.();
            e.target.playVideo();
            setTimeout(() => {
              const p = playerRef.current;
              if (!p || typeof p.getPlayerState !== 'function') return;
              const st = p.getPlayerState();
              if (st !== 1 && st !== 3) {
                p.mute();
                setMuted(true);
                p.playVideo();
              }
            }, 1200);
          },
          onStateChange: (e: any) => {
            const s = e.data;
            setPlayerState(s);
            if (s === 1) {
              setError(false);
              try { e.target.setPlaybackRate(speedRef.current); } catch {}
            } else if (s === 0) {
              e.target.seekTo(0, true);
              e.target.playVideo();
            }
          },
          onError: () => onErrorRef.current(),
        },
      });
    }).catch(() => {});
    return () => {
      cancelled = true;
      clearTimeout(errTimer.current);
      clearTimeout(toastTimer.current);
      try { playerRef.current?.destroy(); } catch {}
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => {
      const p = playerRef.current;
      if (!p || typeof p.getCurrentTime !== 'function') return;
      setTime(p.getCurrentTime() || 0);
      setDuration(p.getDuration() || 0);
      setBuffered(p.getVideoLoadedFraction?.() || 0);
      setMuted(!!p.isMuted?.());
    }, 250);
    return () => clearInterval(t);
  }, [ready]);

  useEffect(() => {
    clearTimeout(errTimer.current);
    setError(false);
    setTime(0);
    setDuration(0);
    setBuffered(0);
    const p = playerRef.current;
    if (p && typeof p.loadVideoById === 'function') {
      p.loadVideoById(getYouTubeId(videos[index].embedUrl));
    }
  }, [index, videos]);

  const isPlaying = playerState === 1 || playerState === 3;
  const frac = scrubFrac ?? (duration ? Math.min(1, time / duration) : 0);
  const shownTime = scrubFrac !== null ? scrubFrac * duration : time;

  const arrowBtn = 'w-10 h-10 rounded-full bg-black/50 sm:bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer';
  const ctrlBtn = 'w-9 h-9 rounded-full text-white hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer';

  return createPortal(
    <div
      ref={rootRef}
      className={`fixed inset-0 z-50 flex items-center justify-center overscroll-contain ${isFs ? 'bg-black' : 'bg-black/90'}`}
      style={{ touchAction: 'none', transform: 'translateZ(0)' }}
    >
      <div
        className="relative bg-black rounded-2xl shadow-2xl border border-gray-800 flex flex-col"
        style={{
          ['--h' as any]: isFs ? '100vh' : 'min(92vh, 860px)',
          height: 'var(--h)',
          width: `calc((var(--h) - ${HEADER_H + FOOTER_H}px) * 9 / 16 * ${WIDTH_FACTOR})`,
          minWidth: 280,
        }}
      >
        <div className="flex-none flex items-center justify-center bg-black rounded-t-2xl" style={{ height: HEADER_H }}>
          <img
            src={SHORTS_LOGO}
            alt="The Vexia"
            className="h-11 w-auto object-contain"
            onError={(e) => {
              const t = e.currentTarget;
              if (!t.dataset.fb) { t.dataset.fb = '1'; t.src = SHORTS_LOGO_FALLBACK; }
            }}
          />
        </div>

        <div className="relative flex-1 min-h-0 bg-black overflow-hidden">
          <div
            ref={hostRef}
            className="absolute left-0 top-1/2 w-full -translate-y-1/2 pointer-events-none [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
            style={{ aspectRatio: '9 / 16' }}
          />
          <div
            className="absolute inset-0 z-10 cursor-pointer"
            onClick={() => {
              if (swipedRef.current) { swipedRef.current = false; return; }
              if (menuOpen) { setMenuOpen(false); return; }
              togglePlay();
            }}
            onTouchStart={(e) => { touchY.current = e.touches[0].clientY; }}
            onTouchEnd={(e) => {
              if (touchY.current === null) return;
              const dy = touchY.current - e.changedTouches[0].clientY;
              touchY.current = null;
              if (Math.abs(dy) > 50) {
                swipedRef.current = true;
                setTimeout(() => { swipedRef.current = false; }, 400);
                go(dy > 0 ? 1 : -1);
              }
            }}
          />

          {playerState === 2 && !error && (
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-black/55 text-white flex items-center justify-center">
                <SvgIcon size={30}>{ICONS.play}</SvgIcon>
              </div>
            </div>
          )}

          {playerState === 3 && !error && (
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 rounded-full border-4 border-white/25 border-t-white animate-spin" />
            </div>
          )}

          {error && (
            <div className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center text-center px-6 text-white font-sans gap-3">
              <p className="text-sm font-semibold"><T k={"Bu video şu anda oynatılamıyor"} /></p>
              <a
                href={`https://www.youtube.com/shorts/${currentId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold bg-white text-black rounded-full px-4 py-2 hover:bg-gray-200 transition-colors"
              >
                <T k={"YouTube'da aç"} />
              </a>
            </div>
          )}

          {toast && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 bg-white/90 text-black text-xs font-sans font-medium px-3 py-1.5 rounded-full shadow">
              {toast}
            </div>
          )}
        </div>

        <div
          className="relative flex-none bg-black rounded-b-2xl px-3 pt-2 pb-2 flex flex-col justify-between text-white font-sans select-none"
          style={{ height: FOOTER_H }}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold truncate">{current.title}</p>
            <span className="text-[11px] text-white/70 tabular-nums flex-none">
              {formatTime(shownTime)} / {formatTime(duration)}
            </span>
          </div>

          <div
            ref={seekRef}
            role="slider"
            aria-label="Video ilerleme"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(shownTime)}
            className="relative h-6 flex items-center cursor-pointer group/seek"
            style={{ touchAction: 'none' }}
            onPointerDown={onSeekDown}
            onPointerMove={onSeekMove}
            onPointerUp={onSeekUp}
            onPointerCancel={() => setScrubFrac(null)}
          >
            <div className="relative w-full h-1 group-hover/seek:h-1.5 rounded-full bg-white/25 transition-all">
              <div className="absolute inset-y-0 left-0 rounded-full bg-white/30" style={{ width: `${buffered * 100}%` }} />
              <div className="absolute inset-y-0 left-0 rounded-full bg-red-600" style={{ width: `${frac * 100}%` }} />
              <div
                className="absolute top-1/2 w-3 h-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-red-600 shadow"
                style={{ left: `${frac * 100}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Duraklat' : 'Oynat'} className={ctrlBtn}>
                <SvgIcon>{isPlaying ? ICONS.pause : ICONS.play}</SvgIcon>
              </button>
              <button type="button" onClick={toggleMute} aria-label={muted ? 'Sesi aç' : 'Sesi kapat'} className={ctrlBtn}>
                <SvgIcon>{muted ? ICONS.mute : ICONS.volume}</SvgIcon>
              </button>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Ayarlar"
                aria-expanded={menuOpen}
                className={`${ctrlBtn} ${menuOpen ? 'bg-white/20' : ''}`}
              >
                <SvgIcon>{ICONS.settings}</SvgIcon>
              </button>
              <button type="button" onClick={share} aria-label="Paylaş" className={ctrlBtn}>
                <SvgIcon>{ICONS.share}</SvgIcon>
              </button>
              <button type="button" onClick={toggleFullscreen} aria-label="Tam ekran" className={ctrlBtn}>
                <SvgIcon>{isFs ? ICONS.fsExit : ICONS.fsEnter}</SvgIcon>
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="absolute right-3 bottom-full mb-1 z-30 w-40 rounded-lg bg-neutral-900/95 border border-white/10 py-1 shadow-xl">
              <p className="px-3 py-1 text-[11px] text-white/50 uppercase tracking-wide"><T k={"Oynatma hızı"} /></p>
              {SPEEDS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => changeSpeed(r)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-sm text-white hover:bg-white/10 cursor-pointer"
                >
                  <span>{r === 1 ? 'Normal' : `${r}x`}</span>
                  {speed === r && <span className="text-red-500">✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="absolute z-20 top-0 h-full flex flex-col items-center justify-between py-1 right-2 sm:right-auto sm:left-full sm:ml-3 pointer-events-none">
          <button type="button" onClick={onClose} aria-label="Kapat" className={`${arrowBtn} pointer-events-auto`}>
            <SvgIcon>{ICONS.close}</SvgIcon>
          </button>
          <div className="flex flex-col items-center gap-3 pointer-events-auto">
            <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Önceki video" className={arrowBtn}>
              <SvgIcon>{ICONS.up}</SvgIcon>
            </button>
            <span className="text-white/70 text-xs font-sans tabular-nums">{index + 1}/{videos.length}</span>
            <button type="button" onClick={() => go(1)} disabled={index === videos.length - 1} aria-label="Sonraki video" className={arrowBtn}>
              <SvgIcon>{ICONS.down}</SvgIcon>
            </button>
          </div>
          <div className="h-10" />
        </div>
      </div>
    </div>,
    document.body
  );
}

// "5 dk önce" gibi göreli zaman (sunucu ve tarayıcı arasında birkaç dakika fark olabilir)
function ago(iso: string) {
  const m = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  return h < 48 ? `${h}h ago` : `${Math.round(h / 24)}d ago`;
}

export default function LatestNewsPage({ live = [], shorts = [] }: { live?: LiveStory[]; shorts?: LiveShort[] }) {
  // Robotun haberleri en yeniden eskiye; yeterli haber yoksa örnek akış
  const feed = live.length >= 5
    ? live.slice(1).map((st, i) => ({
        id: i + 1,
        time: ago(st.publishedAt),
        category: storyTag(st),
        title: st.title,
        description: firstSentence(st.summary),
        img: st.image || LIVE_FALLBACK_IMG,
        href: st.slug,
      }))
    : allLatestFeedItems;
  const lead = live.length >= 5 ? live[0] : null;
  const leadHref = lead ? lead.slug : 'global-leaders-commit-to-stronger-climate-action';
  const videos = fillVideos(videoExplainers, shorts);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const router = useRouter();

  const ui = useT();
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useDarkMode(); // koyu mod tüm sayfalarda ortak
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);

  // Default olarak 40 haber göster, load more ile 40'ar artır
  const [visibleCount, setVisibleCount] = useState(40);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (window.innerWidth < 640 || y < 30) setScrollStage(0);
      else if (y >= 30 && y < 100) setScrollStage(1);
      else setScrollStage(2);
    };
    handleScroll();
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

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 40, feed.length));
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className={`w-full h-[3px] fixed top-0 left-0 z-50 ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}></div>

      {/* HEADER (ANASAYFA İLE BİREBİR AYNI YAPI, DESKTOP & MOBILE AYNI) */}
      <header
        className={`w-full transition-all duration-300 z-40 border-b ${
          darkMode ? 'bg-[#0a0a0b] border-neutral-800' : 'bg-white border-gray-200'
        } ${
          scrollStage === 2
            ? 'fixed top-[3px] left-0 shadow-sm py-2'
            : 'relative max-sm:sticky max-sm:top-[3px] pt-4 pb-4 max-sm:pb-[79px] max-sm:border-b-transparent mt-[3px]'
        }`}
      >
        {/* Mobil: logonun iki yanındaki çizgi (altındaki beyaz alan header ile birleşik) */}
        <div className={`sm:hidden absolute left-0 right-0 top-[82px] h-px pointer-events-none ${darkMode ? 'bg-neutral-800' : 'bg-gray-200'}`} />
        <div className="w-full px-4 sm:px-8 relative">
          <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-between min-h-[50px]">

            {/* SOL KISIM */}
            <div
              className={`flex items-center pl-0.5 md:pl-0 md:space-x-5 pr-4 py-1 ${menuOpen ? 'z-30' : 'z-10'} has-[[aria-expanded=true]]:z-40 font-sans ${
                darkMode ? 'bg-[#0a0a0b]' : 'bg-white'
              }`}
            >
              <div
                className={`transition-all duration-300 flex items-center overflow-hidden ${
                  scrollStage === 2 ? 'w-6 opacity-100 mr-2' : 'w-0 opacity-0 pointer-events-none'
                }`}
              >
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

            {/* ORTA KISIM: LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 mt-16 sm:mt-25">
              <div
                className={`transition-all duration-300 flex items-center justify-center px-6 py-1 pointer-events-auto ${
                  darkMode ? 'bg-[#0a0a0b]' : 'bg-white'
                } ${
                  scrollStage === 0
                    ? 'h-20 md:h-36 opacity-100'
                    : scrollStage === 1
                    ? 'h-10 opacity-50 -translate-y-1'
                    : 'h-0 opacity-0 overflow-hidden hidden'
                }`}
              >
                <Link href="/" className="block h-full">
                  <img
                    src={darkMode ? '/kırmızı_beyaz_logo.png' : '/logo.png'}
                    alt="The Vexia Logo"
                    className="h-full w-auto object-contain"
                  />
                </Link>
              </div>

              <div
                className={`transition-all duration-300 px-4 pointer-events-auto ${
                  darkMode ? 'bg-[#0a0a0b]' : 'bg-white'
                } ${
                  scrollStage === 2 ? 'h-6 opacity-100 hidden sm:block -mt-11 sm:-mt-15' : 'h-0 opacity-0 overflow-hidden hidden'
                }`}
              >
                <Link href="/" className="block h-full">
                  <img
                    src="/logo-text.png"
                    alt="The Vexia Text"
                    className={`h-full w-auto object-contain ${darkMode ? 'brightness-200 invert' : ''}`}
                  />
                </Link>
              </div>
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

      {/* Header sabitleme boşluğu */}
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-6" />}

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-[50px] sm:pt-12 pb-16 space-y-10">
        
        {/* Sayfa Başlığı (Alt yazı tamamen kaldırıldı) */}
        <div className={`space-y-2 border-b pb-6 ${darkMode ? "border-neutral-700" : "border-black"}`}>
          <h1 className={`text-4xl sm:text-5xl font-normal font-serif tracking-tight ${darkMode ? "text-[#f3f1ee]" : "text-black"}`}>
            <T k={"Latest News"} />
          </h1>
        </div>

        {/* ÜST ÖNE ÇIKAN BÜYÜK MANŞET (Kenar boşlukları silindi, tam 600x300 görsel boyutu) */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
          
          {/* Sol: Büyük Görsel (Kutular/arkaplan kaldırıldı, tam görsel) */}
          <Link href={articleHref(leadHref)} className="lg:col-span-7 group cursor-pointer flex justify-start">
            <img 
              src={lead ? lead.image || LIVE_FALLBACK_IMG : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"}
              alt={lead ? lead.title : "Manhattan Skyline"}
              referrerPolicy="no-referrer"
              style={{ width: '600px', height: '300px' }}
              className="object-cover group-hover:scale-102 transition-transform duration-500 max-w-full rounded-xs" 
            />
          </Link>

          {/* Sağ: Manşet Metni */}
          <div className="lg:col-span-5 space-y-4">
            <Link href={articleHref(leadHref)} className="block">
              <h2 className={`text-3xl sm:text-4xl font-normal leading-tight font-serif hover:underline cursor-pointer ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                {lead ? lead.title : "Global Leaders Commit to Stronger Climate Action"}
              </h2>
            </Link>
            
            <p className={`font-serif text-lg leading-relaxed ${darkMode ? "text-neutral-300" : "text-gray-600"}`}>
              {lead ? firstSentence(lead.summary) : "World leaders have renewed their commitment to accelerate climate action, pledging deeper emissions cuts in the years ahead."}
            </p>
            
            <div className={`flex items-center space-x-4 text-xs font-mono pt-2 border-t ${darkMode ? "border-neutral-800 text-neutral-400" : "border-gray-100 text-gray-500"}`}>
              <span className="flex items-center gap-1 text-red-600 font-bold">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span suppressHydrationWarning>{lead ? ago(lead.publishedAt) : "2m ago"}</span>
              </span>
              <span>&bull;</span>
              <span className={`font-bold uppercase tracking-wider ${darkMode ? "text-neutral-200" : "text-gray-800"}`}>{lead ? storyTag(lead) : "World"}</span>
            </div>
          </div>

        </div>

        {/* KRONOLOJİK HABER AKIŞI (LATEST FEED LIST - Default 40 Adet) */}
        <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-200"}`}>
          {feed.slice(0, visibleCount).map((item) => (
            <Link key={item.id} href={articleHref(item.href || slugify(item.title))} className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer">
              
              {/* Sol: Zaman ve Kategori */}
              <div className="md:col-span-2 space-y-1">
                <span suppressHydrationWarning className="text-red-600 font-mono font-bold text-sm block">
                  {item.time}
                </span>
                <span className={`font-sans text-xs uppercase tracking-wider font-semibold block ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  {item.category}
                </span>
              </div>

              {/* Orta: Başlık ve Açıklama */}
              <div className="md:col-span-7 space-y-2">
                <h3 className={`text-xl sm:text-2xl font-normal font-serif group-hover:underline leading-snug ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                  {item.title}
                </h3>
                <p className={`font-serif text-sm sm:text-base leading-relaxed ${darkMode ? "text-neutral-300" : "text-gray-600"}`}>
                  {item.description}
                </p>
              </div>

              {/* Sağ: Thumbnail Görsel */}
              <div className={`md:col-span-3 overflow-hidden rounded-xs h-28 sm:h-32 ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

            </Link>
          ))}
        </div>

        {/* LOAD MORE NEWS BUTONU */}
        {visibleCount < feed.length && (
          <div className="pt-8 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className={`px-8 py-3 rounded-full border text-xs font-mono font-bold tracking-widest uppercase flex items-center space-x-2 transition-colors cursor-pointer ${
                darkMode ? "border-neutral-700 bg-neutral-900 text-[#f3f1ee] hover:bg-neutral-800 hover:border-neutral-500" : "border-gray-400 bg-white text-gray-900 hover:border-black hover:bg-gray-50"
              }`}
            >
              <span><T k={"Load More News"} /></span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

      </main>

      {/* FOOTER (ANASAYFA İLE BİREBİR AYNI YAPI) */}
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

      {/* YOUTUBE SHORTS MODAL PLAYER */}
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

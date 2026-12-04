'use client';

import T from '@/app/_components/T';
import React, { useRef, useState, useEffect, useMemo } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { categories, categoryContent, siteLinks, socialLinks } from '../[slug]/categoryData';
import ShortsModal from '../[slug]/ShortsModal';
import { useDarkMode } from '@/app/_components/useDarkMode';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

type VideoItem = {
  id: number;
  ytId: string;
  title: string;
  ago: string;
  category: string;
  description: string;
};

// Replace these with your own database / API results.
const videos: VideoItem[] = [
  {
    id: 1,
    ytId: 'WLdJh67rJIU',
    title: "EU and Canada 'stronger together' - Carney speaks to EU Parliament",
    ago: '3 weeks ago',
    category: 'World',
    description:
      "Canada's prime minister addresses the European Parliament and makes the case for deeper transatlantic cooperation on trade, security and climate.",
  },
  {
    id: 2,
    ytId: 'CP1SAz_OtpE',
    title: "'Send them back' chants in EU Parliament after anti-migrant bill passes",
    ago: '1 month ago',
    category: 'Politics',
    description:
      'Scenes from the chamber after a controversial migration bill cleared its final vote, and what the result means for member states.',
  },
  {
    id: 3,
    ytId: 'vFjWqlqLsiI',
    title: "European Parliament's Rima Hassan: I'm a target of 'political harassment'",
    ago: '1 month ago',
    category: 'Human-Stories',
    description: 'An MEP speaks about the pressure she says she faces and why she keeps going.',
  },
  {
    id: 4,
    ytId: 'YBN9CHrkkWE',
    title: 'YouTuber Elected to EU Parliament: The Future of Politics?',
    ago: '2 months ago',
    category: 'Tech',
    description: 'What happens when creators move from the feed to the chamber? A quick look at a new kind of politician.',
  },
  {
    id: 5,
    ytId: 'FhVvlVC6kjU',
    title: 'Is it true? The European Parliament on disinformation',
    ago: '2 months ago',
    category: 'AI',
    description: 'How lawmakers are tackling fake news, deepfakes and coordinated campaigns across the EU.',
  },
  {
    id: 6,
    ytId: 'zlel6omRx5M',
    title: 'Euronews Albania: Lajmet kryesore',
    ago: '3 months ago',
    category: 'World',
    description: 'The top headlines of the day in a single short clip.',
  },
];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/* ------------------------------------------------------------------ */
/*  SHORTS (categoryData.ts içindeki "videos" listelerinden gelir)     */
/* ------------------------------------------------------------------ */

type ShortCard = {
  id: number;
  title: string;
  embedUrl: string;
  img: string;
  bg: string;
  badge: string;
  slug: string;
};

const slugOf = (label: string) => label.toLowerCase().replace(/\s+/g, '-');

// Kategori -> o kategorinin shortları
const shortsBySlug: Record<string, ShortCard[]> = {};
// Tüm kategoriler (aynı başlık tekrar etmesin)
const allShorts: ShortCard[] = [];
{
  const seen = new Set<string>();
  let n = 1;
  for (const [slug, c] of Object.entries(categoryContent)) {
    shortsBySlug[slug] = c.videos.map((v) => ({
      id: n++,
      title: v.title,
      embedUrl: v.embedUrl,
      img: v.img,
      bg: v.bg,
      badge: v.badge,
      slug,
    }));
    for (const s of shortsBySlug[slug]) {
      if (seen.has(s.title)) continue;
      seen.add(s.title);
      allShorts.push(s);
    }
  }
}

const sameLabel = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/* ------------------------------------------------------------------ */
/*  YOUTUBE HELPERS                                                    */
/* ------------------------------------------------------------------ */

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

// Sayfada birden fazla oynatıcı var: biri başlayınca diğerleri durur.
const activePlayers = new Set<any>();
let lastActivePlayer: any = null;
function pauseAllPlayers() {
  activePlayers.forEach((o) => {
    try { o.pauseVideo(); } catch {}
  });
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
  fsEnter: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  fsExit: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
  share: <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v14" />,
  bell: <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" />,
  left: <path d="M15 19l-7-7 7-7" />,
  right: <path d="M9 5l7 7-7 7" />,
};

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

// Hides the scrollbar but keeps scrolling working
const HIDE_SCROLLBAR = '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

/* ------------------------------------------------------------------ */
/*  PLAYER                                                             */
/* ------------------------------------------------------------------ */

function VideoPlayer({
  ytId,
  autoplay,
  onEnded,
  darkMode,
}: {
  ytId: string;
  autoplay: boolean;
  onEnded: () => void;
  darkMode: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const ytIdRef = useRef(ytId);
  const speedRef = useRef(1);
  const onEndedRef = useRef(onEnded);
  const autoplayRef = useRef(autoplay);
  onEndedRef.current = onEnded;
  autoplayRef.current = autoplay;

  const [ready, setReady] = useState(false);
  const [playerState, setPlayerState] = useState(-1);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [scrubFrac, setScrubFrac] = useState<number | null>(null);
  const [speed, setSpeed] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [error, setError] = useState(false);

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

  const changeSpeed = (r: number) => {
    try { playerRef.current?.setPlaybackRate(r); } catch {}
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
    (el?.requestFullscreen || el?.webkitRequestFullscreen)?.call(el);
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

  // Create the player once
  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !hostRef.current) return;
        const holder = document.createElement('div');
        hostRef.current.appendChild(holder);
        playerRef.current = new YT.Player(holder, {
          width: '100%',
          height: '100%',
          videoId: ytIdRef.current,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            origin: window.location.origin,
          },
          events: {
            onReady: (e: any) => {
              setReady(true);
              activePlayers.add(e.target);
              e.target.unMute?.();
              e.target.playVideo();
              // Browsers may block autoplay with sound: fall back to muted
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
                lastActivePlayer = e.target;
                activePlayers.forEach((o) => {
                  if (o !== e.target) { try { o.pauseVideo(); } catch {} }
                });
                setError(false);
                try { e.target.setPlaybackRate(speedRef.current); } catch {}
              } else if (s === 0) {
                if (autoplayRef.current) onEndedRef.current();
                else {
                  e.target.seekTo(0, true);
                  e.target.pauseVideo();
                }
              }
            },
            onError: () => setError(true),
          },
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      activePlayers.delete(playerRef.current);
      try { playerRef.current?.destroy(); } catch {}
      playerRef.current = null;
    };
  }, []);

  // Change video
  useEffect(() => {
    ytIdRef.current = ytId;
    setError(false);
    setTime(0);
    setDuration(0);
    setBuffered(0);
    const p = playerRef.current;
    if (p && typeof p.loadVideoById === 'function') p.loadVideoById(ytId);
  }, [ytId]);

  // Progress polling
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

  // Fullscreen state
  useEffect(() => {
    const onFs = () => setIsFs(!!((document as any).fullscreenElement || (document as any).webkitFullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    document.addEventListener('webkitfullscreenchange', onFs);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      document.removeEventListener('webkitfullscreenchange', onFs);
    };
  }, []);

  // Keyboard shortcuts (ignored while typing)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const p = playerRef.current;
      if (!p || p !== lastActivePlayer) return;
      if (e.key === 'k' || e.key === 'K') { e.preventDefault(); togglePlay(); }
      else if (e.key === 'm' || e.key === 'M') toggleMute();
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (e.key === 'ArrowRight') { p.seekTo((p.getCurrentTime() || 0) + 5, true); }
      else if (e.key === 'ArrowLeft') { p.seekTo(Math.max(0, (p.getCurrentTime() || 0) - 5), true); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const isPlaying = playerState === 1 || playerState === 3;
  const frac = scrubFrac ?? (duration ? Math.min(1, time / duration) : 0);
  const shownTime = scrubFrac !== null ? scrubFrac * duration : time;
  const ctrlBtn = 'w-9 h-9 rounded-full text-white hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer';

  return (
    <div
      ref={rootRef}
      className={`relative flex flex-col bg-black overflow-hidden ${isFs ? 'h-screen' : 'rounded-2xl'} ${
        darkMode ? 'border border-neutral-800' : 'border border-gray-200'
      }`}
    >
      <div className={`relative bg-black ${isFs ? 'flex-1 min-h-0' : 'aspect-video'}`}>
        <div
          ref={hostRef}
          className="absolute inset-0 pointer-events-none [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
        />
        <div
          className="absolute inset-0 z-10 cursor-pointer"
          onClick={() => {
            if (menuOpen) { setMenuOpen(false); return; }
            togglePlay();
          }}
        />

        {/* Duraklatılınca / bitince YouTube'un "More videos" önerilerini gizlemek için kareyi kapak görseliyle örter */}
        {(playerState === 2 || playerState === 0) && !error && (
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none bg-black">
            <img src={thumb(ytId)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="relative w-16 h-16 rounded-full bg-black/55 text-white flex items-center justify-center">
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
          <div className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center text-center px-6 text-white gap-3">
            <p className="text-sm font-semibold"><T k={"This video can't be played right now"} /></p>
            <a
              href={`https://www.youtube.com/watch?v=${ytId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold bg-white text-black rounded-full px-4 py-2 hover:bg-gray-200 transition-colors"
            >
              <T k={"Open on YouTube"} />
            </a>
          </div>
        )}
      </div>

      {/* CONTROLS */}
      <div className="relative bg-black text-white px-3 pt-1 pb-2 select-none">
        <div
          ref={seekRef}
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(shownTime)}
          className="relative h-5 flex items-center cursor-pointer group/seek"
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
            <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'} className={ctrlBtn}>
              <SvgIcon>{isPlaying ? ICONS.pause : ICONS.play}</SvgIcon>
            </button>
            <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className={ctrlBtn}>
              <SvgIcon>{muted ? ICONS.mute : ICONS.volume}</SvgIcon>
            </button>
            <span className="ml-2 text-xs font-mono tabular-nums text-white/80">
              {formatTime(shownTime)} / {formatTime(duration)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Settings"
              aria-expanded={menuOpen}
              className={`${ctrlBtn} ${menuOpen ? 'bg-white/20' : ''}`}
            >
              <SvgIcon>{ICONS.settings}</SvgIcon>
            </button>
            <button type="button" onClick={toggleFullscreen} aria-label="Fullscreen" className={ctrlBtn}>
              <SvgIcon>{isFs ? ICONS.fsExit : ICONS.fsEnter}</SvgIcon>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="absolute right-3 bottom-full mb-1 z-30 w-40 rounded-lg bg-neutral-900/95 border border-white/10 py-1 shadow-xl">
            <p className="px-3 py-1 text-[11px] text-white/50 uppercase tracking-wide font-mono"><T k={"Playback speed"} /></p>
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
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SMALL PIECES                                                       */
/* ------------------------------------------------------------------ */

function SectionTitle({ title, darkMode }: { title: string; darkMode: boolean }) {
  return (
    <div className={`flex justify-between items-center pb-2 mb-6 border-b ${darkMode ? 'border-neutral-700' : 'border-black'}`}>
      <div className="flex items-center space-x-2">
        <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
        <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>
          {title}
        </h2>
      </div>
    </div>
  );
}

function VideoCard({
  video,
  darkMode,
  onSelect,
}: {
  video: VideoItem;
  darkMode: boolean;
  onSelect: () => void;
}) {
  return (
    <div onClick={onSelect} className="group cursor-pointer space-y-3">
      <div className={`relative overflow-hidden rounded-xs aspect-video border ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-gray-100 border-gray-200'}`}>
        <img
          src={thumb(video.ytId)}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="space-y-1">
        <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{video.category}</span>
        <h3 className={`text-base font-normal font-serif group-hover:underline leading-snug line-clamp-2 ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>
          {video.title}
        </h3>
        <p className={`text-[11px] font-sans ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>{video.ago}</p>
      </div>
    </div>
  );
}

// Üstteki "Videos" / "Shorts" başlığı (iki sütunda da aynı yükseklikte)
function PaneTitle({ title, darkMode, right }: { title: string; darkMode: boolean; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 h-8 mb-2">
      <div className="flex items-center gap-2">
        <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
        <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

// Alttaki videolar: tıklayınca sayfa yukarı kayar ve video büyük playerda oynar
function VideoTile({ video, darkMode, onSelect }: { video: VideoItem; darkMode: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Play: ${video.title}`}
      className={`group relative flex flex-col w-full text-left bg-black overflow-hidden rounded-2xl border cursor-pointer ${darkMode ? 'border-neutral-800' : 'border-gray-200'}`}
    >
      <span className="relative block w-full aspect-video">
        <img src={thumb(video.ytId)} alt={video.title} className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-black/55 text-white flex items-center justify-center group-hover:bg-red-600 transition-colors">
            <SvgIcon size={24}>{ICONS.play}</SvgIcon>
          </span>
        </span>
      </span>
      <span className="h-[70px] px-3 flex flex-col justify-center text-white">
        <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest">{video.category}</span>
        <span className="text-[13px] font-serif leading-snug line-clamp-2 group-hover:underline">{video.title}</span>
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function VideoPage() {
  const chipsRef = useRef<HTMLDivElement>(null);
  const playerSectionRef = useRef<HTMLDivElement>(null);
  const topGridRef = useRef<HTMLDivElement>(null);
  const shortsScrollRef = useRef<HTMLDivElement>(null);
  const [shortsCanLeft, setShortsCanLeft] = useState(false);
  const [shortsCanRight, setShortsCanRight] = useState(true);

  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useDarkMode();
  const router = useRouter();
  const ui = useT();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentId, setCurrentId] = useState<number>(videos[0].id);
  const [shortModal, setShortModal] = useState<{ list: ShortCard[]; index: number } | null>(null);
  const [shortW, setShortW] = useState(380); // üstteki büyük short sütununun genişliği (px)
  const [miniW, setMiniW] = useState(430); // alttaki 2 küçük short'un toplam genişliği (px)
  const [autoplay, setAutoplay] = useState(true);
  const [following, setFollowing] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<any>(null);

  const current = videos.find((v) => v.id === currentId) ?? videos[0];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (window.innerWidth < 640 || y < 30) setScrollStage(0);
      else if (y >= 30 && y < 100) setScrollStage(1);
      else setScrollStage(2);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setFollowing(false);
    setShowMore(false);
  }, [currentId]);

  // Shorts sütunu: yanyana 2 adet 9:16 kart görünür, kartların yüksekliği player (16:9 + 70px kontrol çubuğu) ile aynıdır.
  // k = 9/16, n = görünen kart sayısı, g = kartlar arası boşluk, GAP = player ile shorts arası boşluk (gap-x-14 = 56px).
  //   kartYüksekliği = k*(c - GAP - shortW) + 70,  shortW = n*k*kartYüksekliği + (n-1)*g   =>  shortW için çözüm:
  useEffect(() => {
    const el = topGridRef.current;
    if (!el) return;
    const update = () => {
      const c = el.clientWidth;
      const k = 9 / 16, n = 2, g = 12, GAP = 56;
      setShortW(Math.round((n * k * k * (c - GAP) + n * k * 70 + (n - 1) * g) / (1 + n * k * k)));
      // Alt satır: 2 küçük player + 2 küçük short, aralarında 16px boşluk, hepsinin yüksekliği eşit.
      // p = tek player genişliği, sh = tek short genişliği (9:16, player + 70px alt çubuk yüksekliğinde)
      const p = (c - 3 * 16 - 1.125 * 70) / (2 + 162 / 256);
      const sh = (81 / 256) * p + (9 / 16) * 70;
      setMiniW(Math.round(2 * sh + 16));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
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

  const showToast = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  };


  // Seçili kategorinin videoları ve shortları
  const filtered = videos.filter(
    (v) => activeCategory === 'All' || sameLabel(v.category, activeCategory)
  );
  const shortsPool = activeCategory === 'All' ? allShorts : shortsBySlug[slugOf(activeCategory)] ?? [];
  const shorts = shortsPool;
  // Üstteki short kaydırıcısı: seçili kategorinin TÜM shortları (kategoride yoksa genel liste), sınır yok
  const topShorts = shorts.length ? shorts : allShorts;

  const updateShortsArrows = () => {
    const el = shortsScrollRef.current;
    if (!el) return;
    setShortsCanLeft(el.scrollLeft > 4);
    setShortsCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };
  // Kategori değişince başa dön, ok durumlarını güncelle
  useEffect(() => {
    const el = shortsScrollRef.current;
    if (el) el.scrollTo({ left: 0 });
    updateShortsArrows();
  }, [activeCategory, shortW]);

  // Bir tıklamada bir kart kadar kayar (sağ ok: kartlar sağdan sola gelir)
  const scrollShorts = (dir: 1 | -1) => {
    const el = shortsScrollRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 12 : el.clientWidth / 2;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  const currentCategory = categories.find((c) => sameLabel(c.label, current.category));

  // İçeriği olmayan kategorileri çip listesinde gösterme
  const chipLabels = useMemo(
    () => [
      'All',
      ...categories
        .map((c) => c.label)
        .filter(
          (label) =>
            videos.some((v) => sameLabel(v.category, label)) || (shortsBySlug[slugOf(label)]?.length ?? 0) > 0
        ),
    ],
    []
  );

  // Kategori seçilince player da o kategorinin ilk videosuna geçer (shorts zaten kategoriye göre değişir)
  const selectCategory = (label: string) => {
    setActiveCategory(label);
    if (label === 'All') return;
    const inCategory = videos.filter((v) => sameLabel(v.category, label));
    if (inCategory.length && !inCategory.some((v) => v.id === currentId)) {
      setCurrentId(inCategory[0].id);
    }
  };

  const selectVideo = (id: number) => {
    setCurrentId(id);
    playerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Video bitince seçili kategorideki bir sonraki videoya geç
  const playNext = () => {
    if (filtered.length === 0) return;
    const pos = filtered.findIndex((v) => v.id === currentId);
    setCurrentId(filtered[(pos + 1) % filtered.length].id);
  };

  const openShorts = (list: ShortCard[], index: number) => {
    pauseAllPlayers();
    setShortModal({ list, index });
  };

  // Alt bölüm: seçili kategorideki (üstte oynayan hariç) videolar ve (büyük short hariç) shortlar
  const ROWS = 4; // alt bölümde toplam satır sayısı (her satırda 2 video + 2 short)
  // Yeterli içerik yoksa mevcut olanlar başa dönülerek tekrarlanır; hiçbir yer boş kalmaz.
  const fillTo = <T,>(pool: T[], count: number): T[] =>
    pool.length === 0 ? [] : Array.from({ length: count }, (_, i) => pool[i % pool.length]);
  const videoPool = (() => {
    const others = filtered.filter((v) => v.id !== currentId);
    if (others.length) return others;
    if (filtered.length) return filtered;
    return videos.filter((v) => v.id !== currentId);
  })();
  const shortPool = shorts.length > 1 ? shorts.slice(1) : shorts.length ? shorts : allShorts;
  const bottomVideos = fillTo(videoPool, ROWS * 2);
  const bottomShorts = fillTo(shortPool, ROWS * 2);
  const rowCount = bottomVideos.length && bottomShorts.length ? ROWS : 0;

  const share = async () => {
    const url = `https://www.youtube.com/watch?v=${current.ytId}`;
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
      showToast('Link copied');
    } catch {
      window.open(url, '_blank', 'noopener');
    }
  };

  const scrollChips = (direction: 'left' | 'right') => {
    const el = chipsRef.current;
    if (!el) return;
    el.scrollTo({
      left: direction === 'left' ? el.scrollLeft - el.clientWidth * 0.7 : el.scrollLeft + el.clientWidth * 0.7,
      behavior: 'smooth',
    });
  };

  const text = darkMode ? 'text-[#f3f1ee]' : 'text-gray-900';
  const muted = darkMode ? 'text-neutral-400' : 'text-gray-500';
  const border = darkMode ? 'border-neutral-800' : 'border-gray-200';
  const actionBtn = `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold border transition-colors cursor-pointer ${
    darkMode ? 'border-neutral-700 text-neutral-200 hover:bg-neutral-800' : 'border-gray-300 text-gray-800 hover:bg-gray-100'
  }`;

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0b] text-[#f3f1ee]' : 'bg-white text-gray-900'}`}>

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

      <main
        style={{ '--shortw': `${shortW}px`, '--minishort': `${miniW}px` } as React.CSSProperties}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-[50px] sm:pt-20 pb-16 space-y-8"
      >
        {/* ÜST: PLAYER (sol) + BÜYÜK SHORT (sağ, player yüksekliğinde) */}
        <div ref={playerSectionRef} className="scroll-mt-24">
          <div
            ref={topGridRef}
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_var(--shortw)] gap-x-14 gap-y-4"
          >
            <div className="min-w-0">
              <PaneTitle title="Videos" darkMode={darkMode} />
              <VideoPlayer ytId={current.ytId} autoplay={autoplay} onEnded={playNext} darkMode={darkMode} />
            </div>

            {topShorts.length > 0 && (
              <div className="order-last lg:order-none relative flex flex-col w-full min-w-0">
                {/* Videos ile Shorts arasındaki ayırıcı çizgi (56px boşluğun ortasında) */}
                <div className={`hidden lg:block absolute -left-7 top-0 bottom-0 w-px ${darkMode ? 'bg-neutral-700' : 'bg-gray-300'}`} />
                <PaneTitle
                  title="Shorts"
                  darkMode={darkMode}
                  right={
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => scrollShorts(-1)}
                        disabled={!shortsCanLeft}
                        aria-label="Previous shorts"
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-opacity cursor-pointer disabled:opacity-30 disabled:cursor-default ${darkMode ? 'border-neutral-700 text-white hover:bg-neutral-800' : 'border-gray-300 text-black hover:bg-gray-100'}`}
                      >
                        <SvgIcon size={16}>{ICONS.left}</SvgIcon>
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollShorts(1)}
                        disabled={!shortsCanRight}
                        aria-label="Next shorts"
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-opacity cursor-pointer disabled:opacity-30 disabled:cursor-default ${darkMode ? 'border-neutral-700 text-white hover:bg-neutral-800' : 'border-gray-300 text-black hover:bg-gray-100'}`}
                      >
                        <SvgIcon size={16}>{ICONS.right}</SvgIcon>
                      </button>
                    </div>
                  }
                />
                {/* Kaydırıcı: kartlar 9:16, yükseklik player ile aynı */}
                <div className="relative w-full h-[440px] lg:h-auto lg:flex-1">
                  <div
                    ref={shortsScrollRef}
                    onScroll={updateShortsArrows}
                    className={`absolute inset-0 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory ${HIDE_SCROLLBAR}`}
                  >
                    {topShorts.map((sh, i) => (
                      <button
                        key={`${sh.id}-${i}`}
                        type="button"
                        onClick={() => openShorts(topShorts, i)}
                        aria-label={`Play short: ${sh.title}`}
                        className="group/card relative h-full aspect-[9/16] flex-none snap-start overflow-hidden rounded-2xl text-left cursor-pointer bg-black"
                      >
                        <img
                          src={sh.img}
                          alt={sh.title}
                          className="w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none"></div>
                        <span className="absolute top-3 left-3 bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded-xs uppercase">
                          {sh.badge}
                        </span>
                        <div className="absolute bottom-4 left-4 right-4 space-y-3 text-white font-sans">
                          <p className="text-sm font-bold leading-snug line-clamp-4">{sh.title}</p>
                          <div className="w-10 h-10 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="min-w-0 space-y-3 lg:col-start-1">
              <h1 className={`text-2xl sm:text-[28px] font-normal font-serif leading-tight ${text}`}>{current.title}</h1>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Link href="/" className="flex-shrink-0">
                    <img
                      src={darkMode ? '/kırmızı_beyaz_logo.png' : '/logo.png'}
                      alt="The Vexia"
                      className="h-10 w-auto object-contain"
                    />
                  </Link>
                  <span className={`text-[11px] ${muted}`}>{current.ago}</span>
                  <button
                    type="button"
                    onClick={() => setFollowing((v) => !v)}
                    className={`ml-2 flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xs cursor-pointer transition-colors ${
                      following
                        ? darkMode ? 'bg-neutral-800 text-white' : 'bg-gray-200 text-gray-900'
                        : 'bg-red-600 hover:bg-red-700 text-white'
                    }`}
                  >
                    <SvgIcon size={14}>{ICONS.bell}</SvgIcon>
                    {following ? 'Following' : 'Follow'}
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <span className={`text-[11px] font-mono font-bold uppercase ${muted}`}><T k={"Autoplay"} /></span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={autoplay}
                      onClick={() => setAutoplay((v) => !v)}
                      className={`relative w-10 h-5 rounded-full transition-colors ${autoplay ? 'bg-red-600' : darkMode ? 'bg-neutral-700' : 'bg-gray-300'}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${autoplay ? 'translate-x-5' : ''}`} />
                    </button>
                  </label>
                  <button type="button" onClick={share} className={actionBtn}>
                    <SvgIcon size={16}>{ICONS.share}</SvgIcon>
                    <T k={"Share"} />
                  </button>
                </div>
              </div>

              <div className={`text-sm font-serif leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-gray-800'}`}>
                {currentCategory && (
                  <Link href={currentCategory.href} className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest hover:underline block mb-1.5">
                    {currentCategory.label}
                  </Link>
                )}
                <p className={showMore ? '' : 'line-clamp-2'}>{current.description}</p>
                <button type="button" onClick={() => setShowMore((v) => !v)} className="mt-1 text-xs font-mono font-bold uppercase tracking-wider hover:underline cursor-pointer">
                  {showMore ? 'Show less' : 'Show more'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* KATEGORİLER (player ve shortun hemen altında) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollChips('left')}
            aria-label="Scroll categories left"
            className={`absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full shadow-md flex items-center justify-center cursor-pointer border ${darkMode ? 'bg-neutral-900 text-white border-neutral-700' : 'bg-white/90 text-black border-gray-200'}`}
          >
            <SvgIcon size={16}>{ICONS.left}</SvgIcon>
          </button>

          <div ref={chipsRef} className={`flex gap-2 overflow-x-auto scroll-smooth px-1 py-1 ${HIDE_SCROLLBAR}`}>
            {chipLabels.map((label) => {
              const active = activeCategory === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => selectCategory(label)}
                  className={`flex-none px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full border transition-colors cursor-pointer ${
                    active
                      ? 'bg-red-600 border-red-600 text-white'
                      : darkMode
                      ? 'bg-neutral-900 border-neutral-700 text-neutral-200 hover:bg-neutral-800'
                      : 'bg-white border-gray-300 text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollChips('right')}
            aria-label="Scroll categories right"
            className={`absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full shadow-md flex items-center justify-center cursor-pointer border ${darkMode ? 'bg-neutral-900 text-white border-neutral-700' : 'bg-white/90 text-black border-gray-200'}`}
          >
            <SvgIcon size={16}>{ICONS.right}</SvgIcon>
          </button>
        </div>

        {/* ALT: her satırda 2 küçük video + 2 küçük short, yükseklikleri eşit (seçili kategoriye göre) */}
        <div className={`pt-8 border-t font-serif space-y-6 ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
          <SectionTitle title={activeCategory === 'All' ? 'Trending' : activeCategory} darkMode={darkMode} />

          {rowCount === 0 ? (
            <p className={`text-sm font-sans py-10 text-center ${muted}`}><T k={"No more videos or shorts in this category yet."} /></p>
          ) : (
            <div className="space-y-4">
              {Array.from({ length: rowCount }).map((_, r) => {
                const rowVideos = bottomVideos.slice(r * 2, r * 2 + 2);
                const rowShorts = bottomShorts.slice(r * 2, r * 2 + 2);
                return (
                  <div key={`${activeCategory}-${r}`} className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_var(--minishort)] gap-4">
                    {/* 2 küçük video */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0 content-start">
                      {rowVideos.map((v, i) => (
                        <div key={`${v.id}-${r}-${i}`} className="min-w-0">
                          <VideoTile video={v} darkMode={darkMode} onSelect={() => selectVideo(v.id)} />
                        </div>
                      ))}
                    </div>

                    {/* 2 küçük short (videolarla aynı yükseklikte) */}
                    <div className="grid grid-cols-2 gap-4 min-w-0">
                      {rowShorts.map((sh, j) => (
                        <div
                          key={`${sh.id}-${r}-${j}`}
                          className={`relative w-full aspect-[9/16] ${rowVideos.length ? 'lg:aspect-auto' : ''}`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              const list = shorts.length ? shorts : allShorts;
                              openShorts(list, (1 + r * 2 + j) % list.length);
                            }}
                            aria-label={`Play short: ${sh.title}`}
                            className="group/card absolute inset-0 overflow-hidden rounded-2xl text-left cursor-pointer bg-black"
                          >
                            <img
                              src={sh.img}
                              alt={sh.title}
                              className="w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none"></div>
                            <span className="absolute top-2 left-2 bg-yellow-400 text-black text-[9px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                              {sh.badge}
                            </span>
                            <div className="absolute bottom-3 left-3 right-3 space-y-2 text-white font-sans">
                              <p className="text-xs xl:text-[13px] font-semibold leading-snug line-clamp-3">{sh.title}</p>
                              <div className="w-7 h-7 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                                <svg className="w-3.5 h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </div>
                            </div>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* SHORTS: sayfanın ortasında açılan dikey oynatıcı (kategori sayfalarıyla aynı) */}
      {shortModal && (
        <ShortsModal videos={shortModal.list} startIndex={shortModal.index} onClose={() => setShortModal(null)} />
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg">
          {toast}
        </div>
      )}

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
              <span>&copy; {new Date().getFullYear()} The VEXIA Video Group. {ui.rightsReserved}</span>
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

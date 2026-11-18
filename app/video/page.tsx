'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

type VideoItem = {
  id: number;
  ytId: string;
  title: string;
  channel: string;
  views: string;
  ago: string;
  category: string;
  description: string;
  likes: string;
};

// Replace these with your own database / API results.
const videos: VideoItem[] = [
  {
    id: 1,
    ytId: 'WLdJh67rJIU',
    title: "EU and Canada 'stronger together' - Carney speaks to EU Parliament",
    channel: 'The Vexia World',
    views: '842.5K views',
    ago: '3 weeks ago',
    category: 'World',
    likes: '12K',
    description:
      "Canada's prime minister addresses the European Parliament and makes the case for deeper transatlantic cooperation on trade, security and climate.",
  },
  {
    id: 2,
    ytId: 'CP1SAz_OtpE',
    title: "'Send them back' chants in EU Parliament after anti-migrant bill passes",
    channel: 'The Vexia Politics',
    views: '1.2M views',
    ago: '1 month ago',
    category: 'Politics',
    likes: '24K',
    description:
      'Scenes from the chamber after a controversial migration bill cleared its final vote, and what the result means for member states.',
  },
  {
    id: 3,
    ytId: 'vFjWqlqLsiI',
    title: "European Parliament's Rima Hassan: I'm a target of 'political harassment'",
    channel: 'The Vexia Human Stories',
    views: '728K views',
    ago: '1 month ago',
    category: 'Human-Stories',
    likes: '9.1K',
    description: 'An MEP speaks about the pressure she says she faces and why she keeps going.',
  },
  {
    id: 4,
    ytId: 'YBN9CHrkkWE',
    title: 'YouTuber Elected to EU Parliament: The Future of Politics?',
    channel: 'The Vexia Tech',
    views: '534K views',
    ago: '2 months ago',
    category: 'Tech',
    likes: '7.4K',
    description: 'What happens when creators move from the feed to the chamber? A quick look at a new kind of politician.',
  },
  {
    id: 5,
    ytId: 'FhVvlVC6kjU',
    title: 'Is it true? The European Parliament on disinformation',
    channel: 'The Vexia AI',
    views: '812K views',
    ago: '2 months ago',
    category: 'AI',
    likes: '10K',
    description: 'How lawmakers are tackling fake news, deepfakes and coordinated campaigns across the EU.',
  },
  {
    id: 6,
    ytId: 'zlel6omRx5M',
    title: 'Euronews Albania: Lajmet kryesore',
    channel: 'The Vexia Shorts',
    views: '320K views',
    ago: '3 months ago',
    category: 'Shorts Video',
    likes: '3.2K',
    description: 'The top headlines of the day in a single short clip.',
  },
];

const categories = [
  { label: 'World', href: '/world' },
  { label: 'Politics', href: '/politics' },
  { label: 'Tech', href: '/tech' },
  { label: 'Sports', href: '/sports' },
  { label: 'Lifestyle', href: '/lifestyle' },
  { label: 'Art-Culture', href: '/art-culture' },
  { label: 'Biographies', href: '/biographies' },
  { label: 'Economy', href: '/economy' },
  { label: 'Games', href: '/games' },
  { label: 'Tv-series', href: '/tv-series' },
  { label: 'Tv-shows', href: '/tv-shows' },
  { label: 'Poetry', href: '/poetry' },
  { label: 'Gastronomy', href: '/gastronomy' },
  { label: 'Travel', href: '/travel' },
  { label: 'AI', href: '/ai' },
  { label: 'Human-Stories', href: '/human-stories' },
  { label: 'Movies', href: '/movies' },
  { label: 'Poems', href: '/poems' },
  { label: 'Poets', href: '/poets' },
  { label: 'The Feed', href: '/the-feed' },
  { label: 'Shorts Video', href: '/shorts-video' },
];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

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
  like: <path d="M7 11v9H4v-9h3zm0 0l4-8c1.5 0 2.5 1 2.5 2.5V9h5.2a1.8 1.8 0 011.8 2.2l-1.6 7A2 2 0 0117.9 20H7" />,
  share: <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v14" />,
  save: <path d="M6 3h12v18l-6-4-6 4V3z" />,
  bell: <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" />,
  left: <path d="M15 19l-7-7 7-7" />,
  right: <path d="M9 5l7 7-7 7" />,
};

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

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
      if (!p) return;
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
      className={`relative flex flex-col bg-black overflow-hidden ${isFs ? 'h-screen' : 'rounded-xs'} ${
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
          <div className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center text-center px-6 text-white gap-3">
            <p className="text-sm font-semibold">This video can&apos;t be played right now</p>
            <a
              href={`https://www.youtube.com/watch?v=${ytId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold bg-white text-black rounded-full px-4 py-2 hover:bg-gray-200 transition-colors"
            >
              Open on YouTube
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
            <p className="px-3 py-1 text-[11px] text-white/50 uppercase tracking-wide font-mono">Playback speed</p>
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

function SectionTitle({ title, darkMode, href, linkLabel }: { title: string; darkMode: boolean; href?: string; linkLabel?: string }) {
  return (
    <div className={`flex justify-between items-center pb-2 mb-6 border-b ${darkMode ? 'border-neutral-700' : 'border-black'}`}>
      <div className="flex items-center space-x-2">
        <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
        <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>
          {title}
        </h2>
      </div>
      {href && (
        <Link href={href} className={`text-xs font-mono font-bold tracking-widest uppercase ${darkMode ? 'text-neutral-400 hover:text-white' : 'text-gray-800 hover:text-black'}`}>
          {linkLabel} &rarr;
        </Link>
      )}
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
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-xs">
          WATCH
        </span>
      </div>
      <div className="space-y-1">
        <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{video.category}</span>
        <h3 className={`text-base font-normal font-serif group-hover:underline leading-snug line-clamp-2 ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>
          {video.title}
        </h3>
        <p className={`text-[11px] font-sans ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>
          {video.channel} &bull; {video.views} &bull; {video.ago}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function VideoPage() {
  const chipsRef = useRef<HTMLDivElement>(null);
  const playerSectionRef = useRef<HTMLDivElement>(null);

  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<any>(null);

  const current = videos[currentIndex];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('vexia-theme');
      if (saved === 'dark') setDarkMode(true);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem('vexia-theme', darkMode ? 'dark' : 'light'); } catch {}
  }, [darkMode]);

  useEffect(() => {
    setLiked(false);
    setSaved(false);
    setShowMore(false);
  }, [currentIndex]);

  const showToast = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  };

  const selectVideo = (id: number) => {
    const idx = videos.findIndex((v) => v.id === id);
    if (idx === -1) return;
    setCurrentIndex(idx);
    playerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const playNext = () => setCurrentIndex((i) => (i + 1) % videos.length);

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

  const q = query.trim().toLowerCase();
  const matchesQuery = (v: VideoItem) =>
    !q || v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q) || v.category.toLowerCase().includes(q);
  const filtered = videos.filter((v) => (activeCategory === 'All' || v.category === activeCategory) && matchesQuery(v));
  const recommended = [...videos].reverse().filter(matchesQuery);
  const upNext = videos.filter((_, i) => i !== currentIndex);
  const currentCategory = categories.find((c) => c.label === current.category);

  const text = darkMode ? 'text-[#f3f1ee]' : 'text-gray-900';
  const muted = darkMode ? 'text-neutral-400' : 'text-gray-500';
  const border = darkMode ? 'border-neutral-800' : 'border-gray-200';
  const actionBtn = `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold border transition-colors cursor-pointer ${
    darkMode ? 'border-neutral-700 text-neutral-200 hover:bg-neutral-800' : 'border-gray-300 text-gray-800 hover:bg-gray-100'
  }`;

  return (
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0b] text-[#f3f1ee]' : 'bg-white text-gray-900'}`}>
      {/* TOP STRIP */}
      <div className="w-full bg-black h-[3px] fixed top-0 left-0 z-50"></div>

      {/* HEADER */}
      <header className={`sticky top-[3px] z-40 w-full border-b transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0b] border-neutral-800' : 'bg-white border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={`p-1 cursor-pointer focus:outline-none ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <Link href="/" className="flex items-center">
              <img src={darkMode ? '/kırmızı_beyaz_logo.png' : '/logo.png'} alt="The Vexia" className="h-9 w-auto object-contain" />
            </Link>
            <span className="hidden md:inline text-[13px] tracking-wide font-semibold border-l pl-4 border-red-600">
              Videos
            </span>
          </div>

          <div className="flex-1 max-w-xl hidden sm:block">
            <div className={`flex items-center rounded-full border px-4 py-2 ${darkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-gray-50 border-gray-300'}`}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search videos..."
                className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-400 ${text}`}
              />
              <svg className={`w-4 h-4 ${muted}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-1 flex items-center justify-center focus:outline-none transition-colors cursor-pointer ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'}`}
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
            <a href="#" className={`text-xs tracking-wide hidden sm:inline ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-900 hover:opacity-75'}`}>Sign In</a>
            <a href="#" className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-xs">Follow us</a>
          </div>
        </div>

        {/* Mobile search */}
        <div className="sm:hidden px-4 pb-3">
          <div className={`flex items-center rounded-full border px-4 py-2 ${darkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-gray-50 border-gray-300'}`}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search videos..."
              className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-400 ${text}`}
            />
          </div>
        </div>

        {/* Category dropdown panel */}
        {menuOpen && (
          <div className={`absolute left-0 right-0 top-full border-b shadow-lg ${darkMode ? 'bg-[#0a0a0b] border-neutral-800' : 'bg-white border-gray-200'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-2.5 font-serif text-sm">
              {categories.map((c) => (
                <Link key={c.label} href={c.href} onClick={() => setMenuOpen(false)} className="hover:text-red-600 transition-colors">
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 space-y-12">
        {/* PLAYER + UP NEXT */}
        <div ref={playerSectionRef} className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 scroll-mt-24">
          {/* LEFT: PLAYER */}
          <div className="space-y-4 min-w-0">
            <VideoPlayer ytId={current.ytId} autoplay={autoplay} onEnded={playNext} darkMode={darkMode} />

            <div className="space-y-3">
              <h1 className={`text-2xl sm:text-[28px] font-normal font-serif leading-tight ${text}`}>{current.title}</h1>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src="/logo-v.png" alt="Channel" className={`w-10 h-10 rounded-full object-contain p-1.5 border ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-gray-50 border-gray-200'}`} />
                  <div>
                    <p className={`text-sm font-bold ${text}`}>{current.channel}</p>
                    <p className={`text-[11px] ${muted}`}>{current.views} &bull; {current.ago}</p>
                  </div>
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

                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setLiked((v) => !v)} className={`${actionBtn} ${liked ? 'text-red-600 border-red-600' : ''}`}>
                    <SvgIcon size={16}>{ICONS.like}</SvgIcon>
                    {liked ? 'Liked' : current.likes}
                  </button>
                  <button type="button" onClick={share} className={actionBtn}>
                    <SvgIcon size={16}>{ICONS.share}</SvgIcon>
                    Share
                  </button>
                  <button type="button" onClick={() => setSaved((v) => !v)} className={`${actionBtn} ${saved ? 'text-red-600 border-red-600' : ''}`}>
                    <SvgIcon size={16}>{ICONS.save}</SvgIcon>
                    {saved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>

              <div className={`p-4 rounded-xs border text-sm font-serif leading-relaxed ${darkMode ? 'bg-neutral-900 border-neutral-800 text-neutral-300' : 'bg-[#f7f7f7] border-gray-200 text-gray-800'}`}>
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

          {/* RIGHT: UP NEXT */}
          <aside className={`rounded-xs border p-4 h-fit ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-200'}`}>
            <div className={`flex items-center justify-between border-b pb-3 mb-3 ${border}`}>
              <div className="flex items-center space-x-2">
                <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                <h2 className={`text-lg font-bold font-sans uppercase tracking-tight ${text}`}>Up Next</h2>
              </div>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <span className={`text-[11px] font-mono font-bold uppercase ${muted}`}>Autoplay</span>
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
            </div>

            <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
              <div className={`flex gap-3 p-2 rounded-xs border-l-2 border-red-600 ${darkMode ? 'bg-neutral-800/60' : 'bg-red-50'}`}>
                <img src={thumb(current.ytId)} alt={current.title} className="w-32 aspect-video object-cover rounded-xs flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest">Now playing</p>
                  <h4 className={`text-sm font-serif leading-snug line-clamp-2 ${text}`}>{current.title}</h4>
                  <p className={`text-[11px] mt-0.5 ${muted}`}>{current.channel}</p>
                </div>
              </div>

              {upNext.map((v) => (
                <div key={v.id} onClick={() => selectVideo(v.id)} className="group flex gap-3 p-2 cursor-pointer rounded-xs hover:bg-black/5">
                  <img src={thumb(v.ytId)} alt={v.title} className="w-32 aspect-video object-cover rounded-xs flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className={`text-sm font-serif leading-snug line-clamp-2 group-hover:underline ${text}`}>{v.title}</h4>
                    <p className={`text-[11px] mt-0.5 ${muted}`}>{v.channel}</p>
                    <p className={`text-[11px] ${muted}`}>{v.views} &bull; {v.ago}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* CATEGORY CHIPS */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollChips('left')}
            aria-label="Scroll categories left"
            className={`absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full shadow-md flex items-center justify-center cursor-pointer border ${darkMode ? 'bg-neutral-900 text-white border-neutral-700' : 'bg-white/90 text-black border-gray-200'}`}
          >
            <SvgIcon size={16}>{ICONS.left}</SvgIcon>
          </button>

          <div
            ref={chipsRef}
            className="flex gap-2 overflow-x-auto scroll-smooth px-1 py-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {['All', ...categories.map((c) => c.label)].map((label) => {
              const active = activeCategory === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveCategory(label)}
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

        {/* TRENDING */}
        <section className={`pt-2 border-t font-serif ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
          <div className="pt-8">
            <SectionTitle
              title={activeCategory === 'All' ? 'Trending Videos' : activeCategory}
              darkMode={darkMode}
              href={categories.find((c) => c.label === activeCategory)?.href ?? '/the-feed'}
              linkLabel="View all"
            />
          </div>
          {filtered.length === 0 ? (
            <p className={`text-sm font-sans py-10 text-center ${muted}`}>No videos in this category yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
              {filtered.map((v) => (
                <VideoCard key={v.id} video={v} darkMode={darkMode} onSelect={() => selectVideo(v.id)} />
              ))}
            </div>
          )}
        </section>

        {/* RECOMMENDED */}
        <section className={`pt-2 border-t font-serif ${darkMode ? 'border-neutral-800' : 'border-gray-300'}`}>
          <div className="pt-8">
            <SectionTitle title="Recommended For You" darkMode={darkMode} href="/the-feed" linkLabel="View all" />
          </div>
          {recommended.length === 0 ? (
            <p className={`text-sm font-sans py-10 text-center ${muted}`}>No videos match your search.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
              {recommended.map((v) => (
                <VideoCard key={`rec-${v.id}`} video={v} darkMode={darkMode} onSelect={() => selectVideo(v.id)} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg">
          {toast}
        </div>
      )}

      {/* FOOTER */}
      <footer className={`w-full font-serif border-t-4 border-red-600 mt-8 pt-14 pb-10 ${darkMode ? 'bg-neutral-950 text-neutral-200' : 'bg-neutral-100 text-neutral-900'}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pb-10 border-b ${darkMode ? 'border-neutral-800' : 'border-neutral-300'}`}>
            <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center">Explore</h4>
              <ul className={`grid grid-flow-col grid-rows-10 grid-cols-2 gap-x-10 gap-y-2.5 w-fit mx-auto text-sm font-serif ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                {categories.slice(0, 20).map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-red-600 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Watch &amp; Listen</h4>
              <ul className={`space-y-2.5 text-sm ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                <li><Link href="/shorts-video" className="hover:text-red-600 transition-colors">Shorts Video</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">About</h4>
              <ul className={`space-y-2.5 text-sm ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Editorial Standards</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600">Follow</h4>
              <ul className={`space-y-2.5 text-sm ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                <li><a href="#" className="hover:text-red-600 transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Tiktok</a></li>
              </ul>
            </div>

            <div className={`col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between p-6 border space-y-4 ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-300'}`}>
              <div className="space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <img src="/logo-v.png" alt="V Logo" className="w-14 h-auto object-contain" />
                  <img src="/logo-text.png" alt="The VEXIA Text" className={`h-3 w-auto object-contain ${darkMode ? 'brightness-200 invert' : 'brightness-0'}`} />
                </div>
                <p className={`text-sm leading-relaxed italic ${darkMode ? 'text-neutral-400' : 'text-neutral-700'}`}>
                  &ldquo;Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.&rdquo;
                </p>
              </div>
              <div className={`pt-3 border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'}`}>
                <span className={`text-xs font-mono font-bold uppercase tracking-widest ${darkMode ? 'text-neutral-400' : 'text-gray-900'}`}>
                  ESTABLISHED 2026 &bull; GLOBAL EDITORIAL
                </span>
              </div>
            </div>
          </div>

          <div className={`flex flex-col md:flex-row items-center justify-between text-xs font-mono space-y-4 md:space-y-0 ${darkMode ? 'text-neutral-400' : 'text-neutral-700'}`}>
            <div className="flex items-center space-x-3">
              <img src="/logo-v.png" alt="VEXIA" className="h-5 w-auto opacity-90" />
              <span>&copy; {new Date().getFullYear()} The VEXIA World News Group. All Rights Reserved.</span>
            </div>
            <div className="flex space-x-6 text-xs font-bold">
              <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-red-600 transition-colors">Cookie Preferences</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

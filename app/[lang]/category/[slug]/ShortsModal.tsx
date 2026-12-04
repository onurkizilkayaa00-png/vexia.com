'use client';
import { useShortsUrl } from '@/app/_components/useShortsUrl';

import T from '@/app/_components/T';
import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Ana sayfadaki Shorts oynatıcısı ile aynı (tam ekran dikey oynatıcı, kaydırma, hız ayarı, paylaşım)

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

export default function ShortsModal({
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
  // Her video kendi adresinde: /shorts/<id> (Analytics sayfa görüntülemesi)
  useShortsUrl(current?.embedUrl, current?.title, onClose);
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

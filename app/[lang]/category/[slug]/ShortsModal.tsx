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

// Oynatıcı betiği sayfa açılınca önceden yüklenir: Shorts'a tıklanınca video hemen (ve sesli) başlayabilsin
if (typeof window !== 'undefined') {
  const pre = () => { loadYouTubeApi().catch(() => {}); };
  if (document.readyState === 'complete') setTimeout(pre, 1500);
  else window.addEventListener('load', () => setTimeout(pre, 1500), { once: true });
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
  const autoMutedRef = useRef(false); // tarayıcı sesli otomatik oynatmaya izin vermediyse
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

  // Shorts açıkken arkadaki sayfa bulanıklaşır
  useEffect(() => {
    document.documentElement.classList.add('vx-shorts-open');
    return () => document.documentElement.classList.remove('vx-shorts-open');
  }, []);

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
    autoMutedRef.current = false;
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
                // Tarayıcı sesli başlatmaya izin vermedi: sessiz başlat, ilk dokunuşta ses açılır
                p.mute();
                setMuted(true);
                autoMutedRef.current = true;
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

  const vidKey = getYouTubeId(videos[index]?.embedUrl || '');
  useEffect(() => {
    clearTimeout(errTimer.current);
    setError(false);
    setTime(0);
    setDuration(0);
    setBuffered(0);
    const p = playerRef.current;
    if (p && typeof p.loadVideoById === 'function') {
      p.loadVideoById(vidKey);
    }
    // Yalnızca video değişince yeniden yükle: sayfa her yenilendiğinde liste yeniden oluşsa bile (ör. ekonomi
    // sayfasındaki otomatik kayan manşet) aynı video baştan başlamasın
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vidKey]);

  const isPlaying = playerState === 1 || playerState === 3;
  const frac = scrubFrac ?? (duration ? Math.min(1, time / duration) : 0);
  const shownTime = scrubFrac !== null ? scrubFrac * duration : time;

  const ctrlBtn = 'w-9 h-9 rounded-full text-white hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer';
  const navBtn = 'w-12 h-12 rounded-full bg-white/20 text-white backdrop-blur shadow-lg flex items-center justify-center hover:bg-white/35 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer';
  const mmss = (v: number) => {
    const t = Math.max(0, Math.floor(v || 0));
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  };

  // Euronews tarzı oynatıcı. Masaüstü: sayfanın üstünde ortada dikey video kartı, sağ üstte kapat, sağ altta yukarı/aşağı.
  // Mobil: YouTube Shorts gibi tam ekran; yukarı/aşağı kaydırarak video değişir, sağ üstte kapat.
  return createPortal(
    <div
      ref={rootRef}
      data-shorts-portal=""
      className="fixed inset-0 z-[70] flex items-center justify-center overscroll-contain bg-black sm:bg-black/60 animate-[vxShortsIn_.2s_ease-out]"
      // Arka plan bulanıklığı sayfanın kendisine uygulanır (globals.css: html.vx-shorts-open); backdrop-filter
      // ilk karede parça parça çizilip çizgi bıraktığı için kullanılmıyor
      style={{ touchAction: 'none' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <style>{`@keyframes vxShortsIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      {/* Kapat */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Kapat"
        className="fixed top-3 right-3 sm:top-4 sm:right-4 z-[80] w-10 h-10 rounded-full bg-black/45 sm:bg-white text-white sm:text-gray-900 flex items-center justify-center shadow-lg hover:sm:bg-gray-100 cursor-pointer"
      >
        <SvgIcon size={22}>{ICONS.close}</SvgIcon>
      </button>

      <div className="relative flex items-center gap-5 w-full h-full sm:w-auto sm:h-auto">
        {/* VİDEO KARTI */}
        <div
          className="relative overflow-hidden bg-black w-full h-full sm:w-auto sm:h-[min(92vh,960px)] sm:aspect-[9/16] sm:rounded-2xl sm:shadow-2xl"
          // Kaydırma kartın her yerinde çalışır (alt kısımdaki başlık / kontrol alanı dahil)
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
        >
          {/* Mobil: sağ ortada ince yukarı / aşağı düğmeleri */}
          <div className="sm:hidden absolute right-2 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
            <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Önceki video" className="w-8 h-8 rounded-full bg-black/35 text-white flex items-center justify-center disabled:opacity-30">
              <SvgIcon size={16}>{ICONS.up}</SvgIcon>
            </button>
            <button type="button" onClick={() => go(1)} disabled={index === videos.length - 1} aria-label="Sonraki video" className="w-8 h-8 rounded-full bg-black/35 text-white flex items-center justify-center disabled:opacity-30">
              <SvgIcon size={16}>{ICONS.down}</SvgIcon>
            </button>
          </div>
          <div
            ref={hostRef}
            className="absolute top-0 left-1/2 h-full -translate-x-1/2 pointer-events-none [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
            style={{ aspectRatio: '9 / 16', minWidth: '100%' }}
          />

          {/* Dokununca oynat/duraklat (ilk dokunuş ses kapalıysa sesi açar) */}
          <div
            className="absolute inset-0 z-10 cursor-pointer"
            onClick={() => {
              if (swipedRef.current) { swipedRef.current = false; return; }
              const p = playerRef.current;
              if (autoMutedRef.current && p?.unMute) { autoMutedRef.current = false; p.unMute(); setMuted(false); return; }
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
            <div className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center text-center px-6 text-white font-sans gap-3">
              <p className="text-sm font-semibold"><T k={"Bu video şu anda oynatılamıyor"} /></p>
              <a href={`https://www.youtube.com/shorts/${currentId}`} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold bg-white text-black rounded-full px-4 py-2 hover:bg-gray-200 transition-colors">
                <T k={"YouTube'da aç"} />
              </a>
            </div>
          )}
          {toast && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 bg-white/90 text-black text-xs font-sans font-medium px-3 py-1.5 rounded-full shadow">{toast}</div>
          )}

          {/* ALT KATMAN: başlık, paylaş/ses, oynat + ilerleme + süre */}
          <div className="absolute inset-x-0 bottom-0 z-20 pt-24 pb-[max(12px,env(safe-area-inset-bottom))] px-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white font-sans select-none">
            <div className="flex items-end gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-[16px] sm:text-[17px] font-semibold leading-snug line-clamp-2">{current.title}</p>
                <p className="text-[13px] text-white/80 mt-1.5 truncate">The Vexia Shorts · {index + 1}/{videos.length}</p>
              </div>
              <div className="flex flex-col items-center gap-2 flex-none">
                <button type="button" onClick={share} aria-label="Paylaş" className={ctrlBtn}>
                  <SvgIcon size={22}>{ICONS.share}</SvgIcon>
                </button>
                <button type="button" onClick={toggleMute} aria-label={muted ? 'Sesi aç' : 'Sesi kapat'} className={ctrlBtn}>
                  <SvgIcon size={22}>{muted ? ICONS.mute : ICONS.volume}</SvgIcon>
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Duraklat' : 'Oynat'} className="w-7 h-7 flex items-center justify-center cursor-pointer">
                <SvgIcon size={18}>{isPlaying ? ICONS.pause : ICONS.play}</SvgIcon>
              </button>
              <div
                ref={seekRef}
                role="slider"
                aria-label="Video ilerleme"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(shownTime)}
                className="relative flex-1 h-6 flex items-center cursor-pointer group/seek"
                style={{ touchAction: 'none' }}
                onPointerDown={onSeekDown}
                onPointerMove={onSeekMove}
                onPointerUp={onSeekUp}
                onPointerCancel={() => setScrubFrac(null)}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-[2px] group-hover/seek:h-1 bg-white/40 transition-all">
                  <div className="absolute inset-y-0 left-0 bg-white/40" style={{ width: `${buffered * 100}%` }} />
                  <div className="absolute inset-y-0 left-0 bg-white" style={{ width: `${frac * 100}%` }} />
                  <div className="absolute top-1/2 w-3 h-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow" style={{ left: `${frac * 100}%` }} />
                </div>
              </div>
              <span className="text-[13px] tabular-nums flex-none">{mmss(shownTime)} / {mmss(duration)}</span>
            </div>
          </div>
        </div>

        {/* Masaüstü: kartın sağında, altta yukarı / aşağı */}
        <div className="hidden sm:flex flex-col gap-3">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Önceki video" className={navBtn}>
            <SvgIcon size={18}>{ICONS.up}</SvgIcon>
          </button>
          <button type="button" onClick={() => go(1)} disabled={index === videos.length - 1} aria-label="Sonraki video" className={navBtn}>
            <SvgIcon size={18}>{ICONS.down}</SvgIcon>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

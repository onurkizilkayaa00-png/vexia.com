'use client';
import SharedShortsModal from '@/app/[lang]/category/[slug]/ShortsModal';
import { useShortsUrl } from '@/app/_components/useShortsUrl';

import T from '@/app/_components/T';
import React, { useState, useEffect, useRef } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useDarkMode } from './useDarkMode';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { createPortal } from 'react-dom';
// Ortak haber / biyografi detay tasarımı.
// Bu dosya: app/_components/ArticleDetail.tsx
//  - app/article/[id]/page.tsx    -> <ArticleDetail articleId={id} />
//  - app/biography/[slug]/page.tsx -> <ArticleDetail bioSlug={slug} />
import { getBiography, type PersonBiography } from '@/app/[lang]/category/[slug]/categoryData';
import BioHero from './BioHero';
import { focusPos, withFocus } from '@/app/_lib/focus';
import StorySwiper, { StorySwipeInline } from './StorySwiper';
// Haber verileri ayrı dosyada (sunucu da Google başlıkları için kullanıyor)
import { resolveArticle, sectionFor, type ArticleRecord } from './articleData';
// Robotun yazdığı haberler (veritabanından gelir)
import type { LiveStory, ArticleExtras } from '@/app/_lib/live';
import { categoryHref, storyTag } from '@/app/_lib/categoryHref';
import { useLocale } from './LocaleLink';

// Canlı haberin tarihi: "DECEMBER 4, 2026, 01:17 UTC"
function formatLiveDate(iso: string): string {
  const [d, t = ''] = iso.split('T');
  const [y, m, day] = d.split('-').map(Number);
  if (!y || !m || !day) return '';
  return `${FULL_MONTHS[m - 1]} ${day}, ${y}${t ? `, ${t.slice(0, 5)} UTC` : ''}`;
}

function liveToRecord(s: LiveStory): ArticleRecord {
  return {
    category: storyTag(s),
    title: s.title,
    subtitle: '',
    summary: s.summary,
    author: 'The Vexia',
    authorBio: '',
    authorImg: '',
    date: formatLiveDate(s.publishedAt),
    source: s.imageCredit || (s.sources[0] ? `Photo: ${s.sources[0].name}` : ''),
    img: s.image ? (s.hasFocus ? withFocus(s.image, s.focusX, s.focusY) : s.image) : 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',
    content: s.body ? s.body.split(/\n+/).map((p) => p.trim()).filter(Boolean) : [],
  };
}

const videoExplainers = [
  {
    id: 1,
    date: "2026-11-19T08:45",
    title: "EU and Canada 'stronger together' - Carney speaks to EU Parliament",
    duration: "02:29",
    img: "https://i.ytimg.com/vi/WLdJh67rJIU/hqdefault.jpg",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/shorts/WLdJh67rJIU"
  },
  {
    id: 2,
    date: "2026-11-19T07:20",
    title: "'Send them back' chants in EU Parliament after anti-migrant bill passes",
    duration: "02:42",
    img: "https://i.ytimg.com/vi/CP1SAz_OtpE/hqdefault.jpg",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/shorts/CP1SAz_OtpE"
  },
  {
    id: 3,
    date: "2026-11-18T19:10",
    title: "European Parliament's Rima Hassan: I'm a target of 'political harassment'",
    duration: "02:36",
    img: "https://i.ytimg.com/vi/vFjWqlqLsiI/hqdefault.jpg",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/shorts/vFjWqlqLsiI"
  },
  {
    id: 4,
    date: "2026-11-18T15:35",
    title: "YouTuber Elected to EU Parliament: The Future of Politics?",
    duration: "02:14",
    img: "https://i.ytimg.com/vi/YBN9CHrkkWE/hqdefault.jpg",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/shorts/YBN9CHrkkWE"
  },
  {
    id: 5,
    date: "2026-11-18T11:00",
    title: "Is it true? The European Parliament on disinformation",
    duration: "02:43",
    img: "https://i.ytimg.com/vi/FhVvlVC6kjU/hqdefault.jpg",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/shorts/FhVvlVC6kjU"
  },
  {
    id: 6,
    date: "2026-11-17T22:15",
    title: "Euronews Albania: Lajmet kryesore",
    duration: "03:10",
    img: "https://i.ytimg.com/vi/zlel6omRx5M/hqdefault.jpg",
    badge: "TECH",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/shorts/zlel6omRx5M"
  }
];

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
  { label: "Entertainment", href: "/category/entertainment" },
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

const MIN_SUMMARY_CHARS = 450;
const MAX_SUMMARY_CHARS = 550;

// "2026-11-19T11:04" -> "NOVEMBER 19, 2026, 11:04 AM ET"
const FULL_MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
function formatArticleDate(iso: string): string {
  const [d, t = ''] = iso.split('T');
  const [y, m, day] = d.split('-').map(Number);
  if (!y || !m || !day) return '';
  let time = '';
  if (t) {
    const [hh, mm] = t.split(':').map(Number);
    const h12 = hh % 12 === 0 ? 12 : hh % 12;
    time = `, ${h12}${mm ? `:${String(mm).padStart(2, '0')}` : ''} ${hh < 12 ? 'AM' : 'PM'} ET`;
  }
  return `${FULL_MONTHS[m - 1]} ${day}, ${y}${time}`;
}

function buildSummaryText(rawSummary: string, paragraphs: string[], backupOverride?: string): string {
  const backupSummary =
    backupOverride?.trim() ||
    "This report examines how shifting diplomatic rhetoric, public exchanges, and strategic disagreements are reshaping alliances and policy priorities. Drawing on recent developments and institutional reactions, it highlights the core tensions driving the debate and outlines what observers are watching next as events continue to unfold across diplomatic and political channels.";

  let text = [rawSummary.trim(), paragraphs[0]?.trim() || '', backupSummary]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  while (text.length < MIN_SUMMARY_CHARS) {
    text = `${text} ${backupSummary}`.replace(/\s+/g, ' ').trim();
  }

  if (text.length > MAX_SUMMARY_CHARS) {
    let slice = text.slice(0, MAX_SUMMARY_CHARS);
    const lastSpace = slice.lastIndexOf(' ');
    if (lastSpace >= MIN_SUMMARY_CHARS) {
      slice = slice.slice(0, lastSpace);
    }
    slice = slice.replace(/[,;:\-\s]+$/, '');
    if (!/[.!?]$/.test(slice)) {
      const lastPunct = Math.max(slice.lastIndexOf('.'), slice.lastIndexOf('!'), slice.lastIndexOf('?'));
      if (lastPunct >= MIN_SUMMARY_CHARS - 25) {
        slice = slice.slice(0, lastPunct + 1);
      } else {
        slice = `${slice}.`;
      }
    }
    if (slice.length < MIN_SUMMARY_CHARS) {
      slice = text.slice(0, MIN_SUMMARY_CHARS).trimEnd();
    }
    text = slice;
  }

  return text;
}

const popularLeftCards = [
  {
    id: "eco-central-banks-coordinate",
    tag: "ECONOMY",
    title: "How Central Banks Are Re-Engineering Global Inflation Controls",
    img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "tech-money-age-of-ai",
    tag: "TECH & AI",
    title: "What Should You Do With Your Money in the Age of AI?",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "world-eastern-europe-shifts",
    tag: "WORLD AFFAIRS",
    title: "The Silent Diplomatic Shifts Reshaping Eastern Europe",
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80"
  }
];

const popularRightList = [
  {
    id: "human-ice-maga-supporter",
    title: "When ICE Comes for a MAGA Supporter",
    author: "CONOR FRIEDERSDORF",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "human-millennial-mom-pants",
    title: "The Pants That Define the Cool Millennial Mom",
    author: "LILY MEYER",
    img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "world-israeli-election-results",
    title: "Israeli Election Results Hazy, Try Again",
    author: "GRAEME WOOD",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "society-men-not-working",
    title: "Why So Many Men Aren’t Working Anymore",
    author: "KEITH HUMPHREYS",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "geo-collapse-of-cuba",
    title: "The Collapse of Cuba and What Comes Next",
    author: "ROBERT F. WORTH",
    img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "media-radical-transparency",
    title: "The Limits of ‘Radical Transparency’ in Modern Media",
    author: "MARK LEIBOVICH",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80"
  }
];

const articleHref = (slugOrId: string | number) => `/article/${slugOrId}`;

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

export default function ArticleDetail({ articleId, bioSlug, bioData, live, extras }: { articleId?: string; bioSlug?: string; bioData?: PersonBiography; live?: LiveStory; extras?: ArticleExtras }) {
  const id = bioSlug ? `biography-${bioSlug}` : articleId || 'america-is-now-an-ally-of-russia';
  const router = useRouter();
  const ui = useT();

  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showReadingBar, setShowReadingBar] = useState(true);

  const [darkMode, setDarkMode] = useDarkMode(); // koyu mod tüm sayfalarda ortak
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);

  const articleSectionRef = useRef<HTMLDivElement>(null);
  const articleEndRef = useRef<HTMLDivElement>(null);
  const summaryBlockRef = useRef<HTMLDivElement>(null);
  const fullStoryRef = useRef<HTMLDivElement>(null);
  const previewBlockRef = useRef<HTMLDivElement>(null);
  // "Read full story"ye basıldığı anda ekranda görünen kısım (çubuğun zıplamaması için taban)
  const seenAtExpandRef = useRef(0);
  const videoScrollRef = useRef<HTMLDivElement>(null);

  // Biyografi sayfası mı? (/biography/[slug])
  const bio = bioData || (bioSlug ? getBiography(bioSlug) : null);
  const bioArticle: ArticleRecord | null = bio
    ? {
        category: `BIOGRAPHY · ${bio.person.label}`,
        title: bio.person.name,
        subtitle: bio.subtitle,
        summary: bio.person.bio.replace(/(\.\.\.|…)\s*$/, '').trim() + '.',
        author: 'The Vexia',
        authorBio: '',
        authorImg: '',
        date: formatArticleDate(bio.date),
        source: bio.source,
        img: bio.person.img,
        content: bio.content,
      }
    : null;

  const lang = useLocale();
  // Alt bölümler: robotun haberleri ve Shorts videoları (yetmezse örnekler kalır)
  const liveCard = (st: LiveStory) => ({
    id: st.slug,
    tag: storyTag(st),
    author: storyTag(st),
    title: st.title,
    img: st.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80',
    live: true,
  });
  const pop = extras?.popular || [];
  const popLeft = popularLeftCards.map((c, i) => (pop[i] ? { ...c, ...liveCard(pop[i]) } : c));
  const popRight = popularRightList.map((c, i) => (pop[i + 3] ? { ...c, ...liveCard(pop[i + 3]) } : c));
  const videoList = extras?.shorts.length
    ? extras.shorts.map((v, i) => ({
        id: i + 1,
        date: v.date,
        title: v.title,
        duration: '',
        img: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        badge: v.channel,
        bg: videoExplainers[i % videoExplainers.length].bg,
        embedUrl: `https://www.youtube.com/shorts/${v.id}`,
      }))
    : videoExplainers;
  // Canlı haberde "Read full story" metni ilk okunduğunda yazılır ve burada tutulur
  const [liveBody, setLiveBody] = useState<string[] | null>(null);
  const [bodyState, setBodyState] = useState<'idle' | 'loading' | 'error'>('idle');
  const liveArticle = live ? liveToRecord(live) : null;
  if (liveArticle && liveBody) liveArticle.content = liveBody;

  const baseArticle = liveArticle || bioArticle || resolveArticle(id).article;
  // Özeti olmayan canlı haber (tam metin yayını): özet kutusu ve "Read full story" yok, yazının tamamı açık gelir
  const noBrief = !!live && !live.summary.trim() && !!live.body;
  // Breadcrumb: Home / Bölüm / Haber türü
  const livePage = live ? (live.scope === 'human' ? '/category/human-stories' : categoryHref(live.category)) : '';
  const section = live
    ? { label: categoryLabel(ui, livePage.split('/').pop()!.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())), href: livePage }
    : bio ? { label: 'Biographies', href: '/category/biographies' } : sectionFor(id);

  // Biyografilerde özet, diplomasi metniyle değil biyografinin kendi paragraflarıyla tamamlanır
  const summaryText = live ? baseArticle.summary : buildSummaryText(
    baseArticle.summary,
    baseArticle.content,
    bio ? baseArticle.content.slice(1).join(' ') : undefined
  );
  const article: ArticleRecord = {
    ...baseArticle,
    summary: summaryText,
  };

  useEffect(() => {
    setIsExpanded(false);
    setReadingProgress(0);
    setShowReadingBar(true);
  }, [id]);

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

  // Haberin devamını aç. Sayfa olduğu yerde (özette) kalsın, devam alttan açılsın.
  const scrollYBeforeExpandRef = useRef(0);
  // Canlı haberin tam metni yoksa okuyucu düğmeye yaklaşınca arka planda yazdırılır;
  // "Read full story"ye bastığında çoğu zaman hazır olur.
  const bodyJobRef = useRef<Promise<string[] | null> | null>(null);
  const needsBody = !!live && !live.body;
  // Metin akışla gelir: ilk paragraf hazır olunca sayfa açılabilir, kalan paragraflar yazıldıkça eklenir.
  const firstChunkRef = useRef<Promise<string[] | null> | null>(null);
  const loadBody = () => {
    if (!live) return Promise.resolve(null);
    if (!bodyJobRef.current) {
      let resolveFirst: (v: string[] | null) => void = () => {};
      firstChunkRef.current = new Promise((r) => { resolveFirst = r; });
      const toParas = (t: string) => t.split(/\n+/).map((p) => p.trim()).filter(Boolean);
      setBodyState('loading');
      bodyJobRef.current = (async () => {
        // 20 sn içinde ilk satır gelmezse vazgeç (kaynağa bağlantı gösterilir, tekrar tıklanabilir)
        const ctrl = new AbortController();
        const giveUp = setTimeout(() => ctrl.abort(), 20000);
        const res = await fetch('/api/story-body', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: live.id, lang: live.lang, stream: true }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body) throw new Error('no body');
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let text = '';
        let shownFirst = false;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          text += dec.decode(value, { stream: true });
          const paras = toParas(text);
          setLiveBody(paras);
          if (!shownFirst && (paras.length > 1 || text.length > 220)) { shownFirst = true; clearTimeout(giveUp); resolveFirst(paras); }
        }
        clearTimeout(giveUp);
        const paras = toParas(text);
        if (text.trim().length < 200) throw new Error('short');
        setLiveBody(paras);
        setBodyState('idle');
        resolveFirst(paras);
        return paras;
      })().catch(() => {
        bodyJobRef.current = null; // tıklanınca yeniden denensin
        setLiveBody(null);
        setBodyState('error');
        resolveFirst(null);
        return null;
      });
    }
    return bodyJobRef.current;
  };
  // Okuyucu sayfayı kaydırmaya başlayınca yazdırmayı başlat (düğmeye basıldığında çoğu zaman hazırdır)
  useEffect(() => {
    if (!needsBody) return;
    if (typeof navigator !== 'undefined' && (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent))) return;
    const start = () => { if (window.scrollY > 120) { void loadBody(); window.removeEventListener('scroll', start); } };
    window.addEventListener('scroll', start, { passive: true });
    return () => window.removeEventListener('scroll', start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needsBody, live?.id]);
  useEffect(() => {
    if (!needsBody) return;
    if (typeof navigator !== 'undefined' && (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent))) return;
    // Kota idareli kullanılsın: yalnızca okuyucu "Read full story" düğmesine kadar inince yazdır
    const el = previewBlockRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(t);
      if (e.isIntersecting) t = setTimeout(() => { void loadBody(); io.disconnect(); }, 600);
    });
    io.observe(el);
    return () => { clearTimeout(t); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needsBody, live?.id]);

  // "Read full story": haber hemen açılır, sayfa yerinden oynamaz; metin yazıldıkça aşağıya eklenir
  const expandStory = () => {
    scrollYBeforeExpandRef.current = window.scrollY;
    if (needsBody && !liveBody && !bodyJobRef.current) void loadBody();
    setIsExpanded(true);
  };
  useEffect(() => {
    if (!isExpanded) return;
    const y = scrollYBeforeExpandRef.current;
    // Tarayıcı kaydırmayı kaydırsa bile tıklama anındaki konuma geri dön
    window.scrollTo({ top: y, behavior: 'auto' });
    const raf = requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
    return () => cancelAnimationFrame(raf);
  }, [isExpanded]);

  useEffect(() => {
    const el = document.documentElement;
    const prev = el.style.overflowAnchor;
    el.style.overflowAnchor = 'none';
    return () => { el.style.overflowAnchor = prev; };
  }, []);

  // Kırmızı okuma çubuğu: haberin NERESİNDE olduğumuzu gösterir (tam haberin uzunluğuna göre).
  //  - Başlık + görsel + özet, tam haberin belli bir yüzdesidir (örn. %30).
  //  - Devam kapalıyken çubuk en fazla özetin yüzdesine kadar gider ve orada kalır.
  //  - Devam açıkken çubuk, ekranın haberde bulunduğu yere göre hem iner hem çıkar (yukarı çıkınca geri çekilir).
  //  - Haberin sonu ekranda göründüğü anda %100 olur.
  useEffect(() => {
    const updateReadingBar = () => {
      const container = articleSectionRef.current;
      const endEl = articleEndRef.current;
      const summaryEl = summaryBlockRef.current;
      if (!container || !endEl || !summaryEl) return;

      const rect = container.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const headerClearance = 80;

      // Haberin sonunu geçip alt bölümlere inildiğinde çubuğu gösterme
      const pastArticleEnd = endRect.bottom < headerClearance;
      const beforeArticleStart = rect.bottom < headerClearance;
      setShowReadingBar(!pastArticleEnd && !beforeArticleStart);

      // Özetin bittiği nokta (haber alanının üstünden uzaklık) — açık/kapalı durumda aynıdır
      const summaryEndOffset = Math.max(1, summaryEl.getBoundingClientRect().bottom - rect.top);

      // Haber sonunun uzaklığı, devam AÇIKMIŞ gibi: kapalıyken devamın yüksekliği eklenir,
      // yerini alacağı önizleme + buton yüksekliği çıkarılır.
      let endOffset = endRect.top - rect.top;
      if (!isExpanded) {
        const fullStoryHeight = fullStoryRef.current ? fullStoryRef.current.scrollHeight : 0;
        const previewHeight = previewBlockRef.current ? previewBlockRef.current.offsetHeight : 0;
        endOffset += fullStoryHeight - previewHeight;
      }
      endOffset = Math.max(summaryEndOffset / 0.95, endOffset);

      // Ekranın alt kenarı haber alanının başından ne kadar aşağıda: haberin neresindeyiz
      const seen = Math.max(0, viewportHeight - rect.top);
      let ratio = Math.min(1, seen / endOffset);

      // Devam kapalıyken özetin payını aşma
      if (!isExpanded) ratio = Math.min(ratio, summaryEndOffset / endOffset);

      setReadingProgress(Math.min(100, Math.max(0, ratio * 100)));
    };

    updateReadingBar();
    window.addEventListener('scroll', updateReadingBar, { passive: true });
    window.addEventListener('resize', updateReadingBar, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateReadingBar);
      window.removeEventListener('resize', updateReadingBar);
    };
  }, [id, isExpanded, article.content.length, article.summary.length]);

  const scrollVideos = (direction: 'left' | 'right') => {
    if (videoScrollRef.current) {
      const { scrollLeft, clientWidth } = videoScrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      videoScrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const previewText = article.content[1] || article.content[0] || '';

  return (
    <div
      className={`min-h-screen font-serif antialiased relative selection:bg-red-600 selection:text-white transition-colors duration-300 ${
        darkMode ? 'bg-[#0a0a0b] text-[#f3f1ee]' : 'bg-white text-gray-900'
      }`}
    >
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className={`w-full h-[3px] fixed top-0 left-0 z-50 ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}></div>

      {/* BLURRED BACKGROUND CONTAINER WHEN COMMENTS OPEN */}
      <div className={`transition-all duration-300 ${isCommentsOpen ? 'filter blur-md pointer-events-none select-none' : ''}`}>

        {/* HEADER (ANASAYFA İLE BİREBİR AYNI YAPI, DESKTOP & MOBILE AYNI) */}
        <header
          className={`w-full transition-all duration-300 z-40 border-b sticky top-[3px] sm:shadow-xs pt-4 pb-[79px] sm:py-2 max-sm:border-b-transparent ${
            darkMode ? 'bg-[#0a0a0b] border-neutral-800' : 'bg-white border-gray-200'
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
                <div className="transition-all duration-300 hidden sm:flex items-center overflow-hidden w-6 opacity-100 mr-2">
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

              {/* MOBİL: ana sayfanın ilk açılışındaki büyük logo, kaydırınca da yerinde kalır */}
              <div className="sm:hidden absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 mt-16">
                <div className={`h-20 flex items-center justify-center px-6 py-1 pointer-events-auto ${darkMode ? 'bg-[#0a0a0b]' : 'bg-white'}`}>
                  <Link href="/" className="block h-full">
                    <img src={darkMode ? '/kırmızı_beyaz_logo.png' : '/logo.png'} alt="The Vexia Logo" className="h-full w-auto object-contain" />
                  </Link>
                </div>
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

                <LanguageSwitcher darkMode={darkMode} />
              </div>

            </div>
          </div>
        </header>

        {/* HABER BAŞLIĞINDAN HABER SONUNA KADAR UZANAN ALAN */}
        <div ref={articleSectionRef} className="relative" style={{ overflowAnchor: 'none' }}>
          {/* SAĞ TARAFTAKİ DİKEY OKUMA İLERLEME ÇUBUĞU */}
          {/* Haber alanı boyunca uzanan şerit; içindeki çubuk ekrana yapışık (sticky) olduğundan
              çizginin başı ve sonu kullanıcı nerede olursa olsun ekranda görünür */}
          <div aria-hidden="true" className="hidden xl:block pointer-events-none absolute right-64 top-0 bottom-0 w-[3px] z-20">
            <div
              className={`sticky top-28 h-[calc(100vh-9rem)] transition-opacity duration-200 ${
                showReadingBar ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className={`w-full h-full rounded-full relative ${darkMode ? 'bg-neutral-800' : 'bg-gray-200'}`}>
                <div
                  className="bg-red-600 w-full transition-all duration-150 ease-out relative rounded-full"
                  style={{ height: `${readingProgress}%` }}
                >
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-600 rounded-full shadow-md"></div>
                </div>
              </div>
            </div>
          </div>

          {/* TOP SECTION: NARROW CONTAINER FOR TITLE */}
          <section className="max-w-3xl mx-auto px-4 pt-px sm:pt-10 pb-6">
            {/* BREADCRUMB: Home / Bölüm / Haber türü */}
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-sans font-bold tracking-widest uppercase">
                <li>
                  <Link href="/" className={`${darkMode ? 'text-neutral-400' : 'text-gray-500'} hover:text-red-600`}><T k={"Home"} /></Link>
                </li>
                <li aria-hidden="true" className={darkMode ? 'text-neutral-600' : 'text-gray-300'}>/</li>
                <li>
                  <Link href={section.href} className="text-red-600 hover:underline">{section.label}</Link>
                </li>
                {article.category && article.category.toLowerCase() !== section.label.toLowerCase() && (
                  <>
                    <li aria-hidden="true" className={darkMode ? 'text-neutral-600' : 'text-gray-300'}>/</li>
                    <li aria-current="page" className={darkMode ? 'text-neutral-300' : 'text-gray-700'}>{article.category}</li>
                  </>
                )}
              </ol>
            </nav>

            <div className="space-y-4">
              <h1
                className={`text-[36px] sm:text-[46px] font-normal leading-[1.12] tracking-tight ${
                  darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'
                }`}
              >
                {article.title}
              </h1>

              {article.subtitle && (
              <p
                className={`text-[20px] sm:text-[23px] leading-[28px] sm:leading-[32px] font-normal ${
                  darkMode ? 'text-neutral-300' : 'text-gray-800'
                }`}
              >
                {article.subtitle}
              </p>
              )}

              <div className="pt-2">
                <p className={`font-sans text-[14px] font-semibold ${darkMode ? 'text-neutral-200' : 'text-gray-900'}`}>
                  By {article.author}
                </p>
              </div>
            </div>
          </section>

          {/* WIDE IMAGE SECTION (993x442) */}
          <section className="max-w-[993px] mx-auto px-4 mb-8">
            <div
              className={`w-full max-w-[993px] h-[442px] mx-auto overflow-hidden shadow-sm ${
                darkMode ? 'bg-neutral-900' : 'bg-gray-100'
              }`}
            >
              {bio ? (
                // Biyografi: yatay kutuyu tam doldurur (yüz görünsün diye odak üst tarafta), yan şerit yok
                <BioHero src={article.img} alt={article.title} name={bio.person.name} wiki={bio.person.wiki} />
              ) : (
                <img
                  src={article.img}
                  alt={article.title}
                  width={993}
                  height={442}
                  style={focusPos(article.img)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <p className={`text-[10px] font-sans tracking-wide mt-2 ${darkMode ? 'text-neutral-400' : 'text-gray-500'}`}>
              {article.source}
            </p>

            {/* DATE & DISCUSS BAR */}
            <div
              className={`border-y py-3 mt-4 flex flex-wrap items-center justify-between text-[11px] font-sans font-medium tracking-wider ${
                darkMode ? 'border-neutral-800 text-neutral-300' : 'border-gray-200 text-gray-700'
              }`}
            >
              <div className="uppercase">
                {article.date}
              </div>

              <div className="flex items-center space-x-6 uppercase">
                <button type="button" className="hover:text-black flex items-center space-x-1 cursor-pointer">
                  <span><T k={"SHARE"} /></span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </button>
              </div>
            </div>
          </section>

          {/* ARTICLE BODY: KIRMIZI ÖZET BAŞLIĞI + TIRNAKLI 450-550 KARAKTER ÖZET + READ FULL STORY */}
          <main className="max-w-3xl mx-auto px-4 pb-12">
            {!noBrief && <div ref={summaryBlockRef} className="mb-8">
              <div className="mb-2">
                <span className="text-[18px] sm:text-[20px] font-sans font-bold tracking-[0.25em] text-red-600 uppercase">
                  <T k={"THE BRIEF"} />
                </span>
              </div>
              <blockquote
                className={`text-[19px] sm:text-[24px] leading-[30px] sm:leading-[37px] font-serif italic pl-5 border-l-[3px] ${
                  darkMode ? 'text-neutral-200 border-red-600' : 'text-gray-900 border-red-600'
                }`}
              >
                &ldquo;{article.summary}&rdquo;
              </blockquote>
            </div>}

            {!isExpanded && !noBrief && (
              <div ref={previewBlockRef} className="space-y-4">
                <div
                  onClick={() => expandStory()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      expandStory();
                    }
                  }}
                  className="cursor-pointer select-none"
                >
                  <p
                    className={`text-[18px] sm:text-[19px] leading-[30px] font-serif line-clamp-3 ${
                      darkMode ? 'text-neutral-300/55' : 'text-gray-700/50'
                    }`}
                    style={{
                      WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 15%, rgba(0,0,0,0.08) 100%)',
                      maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 15%, rgba(0,0,0,0.08) 100%)'
                    }}
                  >
                    {previewText}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => expandStory()}
                    className="bg-red-600 hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-widest py-2.5 px-5 rounded-xs transition-colors cursor-pointer"
                  >
                    <T k={"Read full story"} />
                  </button>
                </div>
              </div>
            )}

            {/* TAM HABER GÖVDESİ */}
            <div
              ref={fullStoryRef}
              className={
                isExpanded || noBrief
                  ? 'space-y-6 text-[19px] sm:text-[21px] leading-[32px] sm:leading-[34px] font-serif'
                  : 'h-0 overflow-hidden opacity-0 pointer-events-none select-none space-y-6 text-[19px] sm:text-[21px] leading-[32px] sm:leading-[34px] font-serif'
              }
              aria-hidden={!isExpanded && !noBrief}
            >
              {article.content.map((paragraph, index) => {
                if (index === 0) {
                  const firstLetter = paragraph.charAt(0);
                  const restOfParagraph = paragraph.slice(1);

                  return (
                    <p key={index} className="clearfix">
                      <span
                        className={`float-left text-[68px] leading-[54px] pt-2 pr-3 pb-1 font-serif font-bold select-none ${
                          darkMode ? 'text-white' : 'text-black'
                        }`}
                      >
                        {firstLetter}
                      </span>
                      {restOfParagraph}
                    </p>
                  );
                }

                // "THEVEXIA:" kırmızı kalın, "EXPERT ANALYSIS:" kalın
                const lead = paragraph.match(/^(THEVEXIA|EXPERT ANALYSIS):\s*/);
                if (lead) {
                  return (
                    <p key={index}>
                      <strong className={lead[1] === 'THEVEXIA' ? 'font-bold text-red-600' : 'font-bold'}>{lead[1]}:</strong>{' '}
                      {paragraph.slice(lead[0].length)}
                    </p>
                  );
                }

                return (
                  <p key={index}>
                    {paragraph}
                  </p>
                );
              })}
            </div>
            {isExpanded && live && bodyState === 'loading' && (
              <div className="mt-6 flex items-center gap-1.5" aria-label="…">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 rounded-full bg-red-600 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 rounded-full bg-red-600 animate-bounce" />
              </div>
            )}
            {isExpanded && live && bodyState === 'error' && live.sources[0] && (
              <a href={live.sources[0].url} target="_blank" rel="noopener nofollow" className={`mt-6 inline-block font-sans text-xs font-semibold underline ${darkMode ? 'text-neutral-300' : 'text-gray-700'}`}>
                {live.sources[0].name} ↗
              </a>
            )}

            {/* KAYNAKLAR (canlı haberler) */}
            {live && live.sources.length > 0 && (
              <div className={`mt-10 pt-5 border-t font-sans ${darkMode ? 'border-neutral-800' : 'border-gray-200'}`}>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-red-600 mb-3"><T k={"Sources"} /></p>
                <ul className="flex flex-wrap gap-2">
                  {live.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener nofollow"
                        className={`inline-block text-[13px] font-semibold px-3 py-1.5 rounded-full border transition-colors ${darkMode ? 'border-neutral-700 text-neutral-200 hover:border-red-600 hover:text-white' : 'border-gray-300 text-gray-800 hover:border-red-600 hover:text-red-600'}`}
                      >
                        {src.name} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Mobil: sonraki habere geçiş düğmesi (sayfayla birlikte kayar) */}
            {live && <StorySwipeInline prev={extras?.prev} next={extras?.next} />}

            {/* HABER SONU REFERANSI */}
            <div ref={articleEndRef} className="my-12" />
          </main>
        </div>

        {/* MOST POPULAR SECTION */}
        <section
          className={`max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-12 border-t font-serif ${
            darkMode ? 'border-neutral-800' : 'border-gray-300'
          }`}
        >
          <div
            className={`flex justify-between items-center pb-2 mb-6 border-b ${
              darkMode ? 'border-neutral-700' : 'border-black'
            }`}
          >
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <Link
                href={siteLinks.popular}
                className={`text-xl font-bold font-sans tracking-tight uppercase hover:text-red-600 ${
                  darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'
                }`}
              >
                <T k={"MOST POPULAR"} />
              </Link>
            </div>
            <Link
              href={siteLinks.popular}
              className={`text-xs font-mono font-bold tracking-widest uppercase hover:text-red-600 ${
                darkMode ? 'text-neutral-400' : 'text-gray-800'
              }`}
            >
              <T k={"VIEW ALL"} /> &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* SOL BLOK: 3 DİKEY ÖNE ÇIKAN KART */}
            <div
              className={`hidden sm:grid lg:col-span-6 grid-cols-1 sm:grid-cols-3 gap-4 border-b lg:border-b-0 lg:border-r pb-8 lg:pb-0 lg:pr-6 ${
                darkMode ? 'border-neutral-800' : 'border-gray-200'
              }`}
            >
              {popLeft.map((card) => (
                <Link key={card.id} href={articleHref(card.id)} className="space-y-3 group cursor-pointer block">
                  <div
                    className={`overflow-hidden rounded-lg bg-gray-900 border h-[380px] shadow-xs ${
                      darkMode ? 'border-neutral-800' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">
                      {card.tag}
                    </span>
                    <h3
                      className={`text-lg font-normal font-serif group-hover:underline leading-snug line-clamp-3 ${
                        darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'
                      }`}
                    >
                      {card.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {/* SAĞ BLOK: 6'LI IZGARA HABER LİSTESİ */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              {popRight.map((item) => (
                <Link key={item.id} className="group flex gap-4 items-stretch h-[160px]" href={articleHref(item.id)}>
                  <div
                    className={`relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs ${
                      darkMode ? 'bg-neutral-900' : 'bg-gray-100'
                    }`}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-start space-y-1.5">
                    <h4
                      className={`text-[18px] font-normal font-serif group-hover:underline leading-snug line-clamp-3 lg:line-clamp-4 ${
                        darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p className="font-mono text-[10px] text-red-600 uppercase font-bold">{item.author}</p>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* SHORTS VIDEO BÖLÜMÜ */}
        <section
          className={`max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-12 border-t space-y-6 ${
            darkMode ? 'border-neutral-800' : 'border-gray-300'
          }`}
        >
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <Link
              href={siteLinks.shorts}
              className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight hover:text-red-600 ${
                darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'
              }`}
            >
              {ui.shortsVideo}
            </Link>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scrollVideos('left')}
              className={`absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex items-center justify-center transition-all cursor-pointer ${
                darkMode
                  ? 'bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700'
                  : 'bg-white/90 hover:bg-white text-black border border-gray-200'
              }`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div
              ref={videoScrollRef}
              className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videoList.map((video, vIdx) => (
                <div
                  key={video.id}
                  onClick={() => setActiveVideoIndex(vIdx)}
                  className="flex-none w-[150px] sm:w-[240px] cursor-pointer group/card"
                >
                  <div className={`h-[240px] sm:h-[380px] relative rounded-lg overflow-hidden shadow-sm border ${ darkMode ? 'border-neutral-800' : 'border-gray-200' } ${video.bg}`}>
                  <img
                    src={video.img}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay"
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 space-y-1.5 sm:space-y-2 text-white font-sans">
                    <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  </div>
                  <p className={`mt-2 text-xs sm:text-sm font-semibold leading-snug line-clamp-2 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                    {video.title}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollVideos('right')}
              className={`absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex items-center justify-center transition-all cursor-pointer ${
                darkMode
                  ? 'bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700'
                  : 'bg-white/90 hover:bg-white text-black border border-gray-200'
              }`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* FOOTER (ANASAYFA İLE BİREBİR AYNI YAPI) */}
        <footer
          className={`w-full font-serif border-t-4 border-red-600 mt-16 pt-14 pb-10 ${
            darkMode ? 'bg-neutral-950 text-neutral-200' : 'bg-neutral-100 text-neutral-900'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 space-y-10">

            <div
              className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pb-10 border-b ${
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
                <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center md:text-left">{ui.watchListen}</h4>
                <ul className={`space-y-2.5 text-center md:text-left text-sm font-serif ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                  <li><Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">{ui.shortsVideo}</Link></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-red-600 text-center md:text-left">{ui.aboutHeading}</h4>
                <ul className={`space-y-2.5 text-center md:text-left text-sm font-serif ${darkMode ? 'text-neutral-300' : 'text-neutral-800'}`}>
                  <li><Link href={siteLinks.about} className="hover:text-red-600 transition-colors">{ui.aboutUs}</Link></li>
                  <li><Link href={siteLinks.editorial} className="hover:text-red-600 transition-colors">{ui.editorialStandards}</Link></li>
                  <li><Link href={siteLinks.contact} className="hover:text-red-600 transition-colors">{ui.contactUs}</Link></li>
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

      {/* RIGHT SIDE COMMENTS SLIDE-OVER DRAWER */}
      {isCommentsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-xs transition-opacity"
            onClick={() => setIsCommentsOpen(false)}
          ></div>

          <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between p-8 font-sans overflow-y-auto text-gray-900">
            <button
              type="button"
              onClick={() => setIsCommentsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black p-2 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-8 mt-8 text-center flex flex-col items-center">
              <div className="w-32 h-32 flex items-center justify-center">
                <svg className="w-28 h-28 text-black" viewBox="0 0 100 100" fill="currentColor">
                  <path
                    d="M50 10 C30 10 15 22 15 38 C15 48 22 56 32 61 L28 75 L42 67 C45 68 47 68 50 68 C70 68 85 56 85 38 C85 22 70 10 50 10 Z"
                    fill="none"
                    stroke="black"
                    strokeWidth="3"
                  />
                  <circle cx="35" cy="38" r="4" fill="black" />
                  <circle cx="50" cy="38" r="4" fill="black" />
                  <circle cx="65" cy="38" r="4" fill="black" />
                </svg>
              </div>

              <div className="space-y-3">
                <div className="inline-block bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  <T k={"Introducing Discussions"} />
                </div>
                <p className="text-sm text-gray-700 leading-relaxed font-serif max-w-xs mx-auto">
                  <span className="italic font-bold">The Vexia’s</span> home for conversation about our stories. See others’ perspectives, spark new ideas, and move the discussion forward.
                </p>
              </div>
            </div>

            <div className="space-y-3 w-full mt-8">
              <button
                type="button"
                className="w-full bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors cursor-pointer"
              >
                <T k={"Get started"} />
              </button>
              <button
                type="button"
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors cursor-pointer"
              >
                <T k={"Subscribe to add your voice"} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* YOUTUBE SHORTS MODAL PLAYER */}
      {activeVideoIndex !== null && (
        <SharedShortsModal
          videos={videoList}
          startIndex={activeVideoIndex}
          onClose={() => setActiveVideoIndex(null)}
        />
      )}

      {/* Sonraki / önceki habere kaydırarak geçiş (video penceresi açıkken gizli) */}
      {live && activeVideoIndex === null && <StorySwiper prev={extras?.prev} next={extras?.next} />}
    </div>
  );
}

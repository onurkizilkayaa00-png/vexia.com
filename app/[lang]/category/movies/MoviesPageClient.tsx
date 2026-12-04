'use client';
import type { Person } from '../[slug]/categoryData';

import T from '@/app/_components/T';
import React, { useRef, useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import SiteShell from '@/app/_components/SiteShell';
import LiveImg, { isLive } from '@/app/_components/LiveImg';
import { fillVideos, makeTaker } from '@/app/_lib/liveFill';
import type { LiveShort, LiveStory } from '@/app/_lib/live';
import ShortsModal from '../[slug]/ShortsModal';
import { biographyHref, biographyPeople, siteLinks, slugify } from '../[slug]/categoryData';

// app/category/movies/page.tsx
// Header + footer: app/_components/SiteShell.tsx · Shorts oynatıcı: app/category/[slug]/ShortsModal.tsx
// Haberler /article/<başlıktan-adres>, IMDb kutusu /category/imdb, Actor of the Week biyografi sayfasına gider.

const articleHref = (slug: string) => `/article/${slug}`;
const IMDB_HREF = '/category/imdb';

// Actor of the Week: biyografisi categoryData.ts içindeki biographyPeople listesinden gelir
const actorEntry = biographyPeople.find((b) => b.name === 'Timothée Chalamet');
const actorOfWeek = {
  name: 'Timothée Chalamet',
  href: actorEntry ? biographyHref(actorEntry) : '/category/biographies',
};

// Video veritabanı (Shorts videoları)
const videoExplainers = [
  {
    id: 1,
    title: "European Security Council: New idea or a repackaged hybrid toolbox?",
    duration: "02:29",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "The EU agrees on new Return Order, longer detention and return hubs",
    duration: "02:42",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "What does it mean to be an ‘associate member’ of the EU?",
    duration: "02:36",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "The 'EU Kids Act' targets addictive apps to protect children online",
    duration: "02:14",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "EU digital wallet: 24 members will miss deadline",
    duration: "02:43",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    badge: "EUXL",
    bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    title: "Quantum computing breakthrough in European research centers",
    duration: "03:10",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    badge: "TECH",
    bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

// IMDb Top Movies Data
const imdbMoviesList = [
  { id: 1, rank: 1, title: "The Shawshank Redemption", rating: "9.3", year: "1994", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "The Godfather", rating: "9.2", year: "1972", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "Dune: Part Two", rating: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" }
];

// Trending Movies Items
// Üst bölüm örnek içerik (robotun haberleri gelince sırayla yerini alır)
const topSamples = {
  hero: {"title": "Christopher Nolan and Cillian Murphy Reunite for Historic New IMAX Film", "tag": "FEATURED MOVIE COVER STORY", "img": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80", "alt": "Oppenheimer Masterpiece", "subtitle": "Hollywood's most acclaimed duo is officially heading back to IMAX cameras this autumn."},
  leftA: {"title": "Denis Villeneuve Reveals Behind-the-Scenes Secrets of Dune: Part Two", "tag": "CINEMA SCOOP", "img": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80", "alt": "Dune Messiah Scene"},
  leftB: {"title": "Cillian Murphy Discusses His Iconic Journey to Academy Award Success", "tag": "ACTOR INTERVIEWS", "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80", "alt": "Cillian Murphy"},
  rightA: {"title": "Florence Pugh Talks About Taking on Powerful Dramatic Cinema Roles", "tag": "STAR PROFILES", "img": "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80", "alt": "Florence Pugh"},
  rightB: {"title": "Zendaya & Timothée Chalamet Begin Preparation for Dune Messiah", "tag": "HOLLYWOOD STARS", "img": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80", "alt": "Interstellar Space Epic"},
};

// Haber adresi: robotun haberinde kendi adresi, örnek içerikte başlıktan üretilen adres
const hrefOf = (it: { title: string }) => articleHref((it as { articleId?: string }).articleId || slugify(it.title));

const trendingMovies = [
  { id: "tm-1", title: "The Batman Part II Begins Filming Next Month", tag: "DC STUDIOS", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" },
  { id: "tm-2", title: "Gladiator II IMAX Experience Shatters Records", tag: "BOX OFFICE", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" },
  { id: "tm-3", title: "Inside Christopher Nolan's Next Sci-Fi Epic", tag: "IMAX EXCLUSIVE", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" }
];

export default function MoviesPage({ live = [], shorts = [], person }: { live?: LiveStory[]; shorts?: LiveShort[]; person?: Person | null }) {
  // Sırayla: manşet, sol 2, sağ 2, trendler, bloklar; videolar robotun Shorts listesinden
  const t = makeTaker(live);
  const top = {
    hero: t.one(topSamples.hero),
    leftA: t.one(topSamples.leftA),
    leftB: t.one(topSamples.leftB),
    rightA: t.one(topSamples.rightA),
    rightB: t.one(topSamples.rightB),
  };
  const trends = t.fill(trendingMovies);
  const videos = fillVideos(videoExplainers, shorts);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { scrollLeft, clientWidth } = ref.current;
      const scrollAmount = clientWidth * 0.75;
      ref.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <SiteShell darkMode={darkMode} setDarkMode={setDarkMode} footerName="Movies Group">

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16 space-y-12">

        {/* TOP NEWS GRID (robotun haberleri; yetmezse örnek içerik) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            {[top.leftA, top.leftB].map((item, idx) => (
              <Link key={idx} className="block group" href={hrefOf(item)}>
                <article className={`space-y-2 cursor-pointer pb-6 ${idx === 0 ? "border-b" : "border-b sm:border-b-0"} ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                  <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                    <img src={item.img} alt={item.alt} referrerPolicy="no-referrer" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                  </div>
                  <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 line-clamp-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {item.title}
                  </h2>
                  <div className="pt-2">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                      {item.tag}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
            <Link className="block group" href={hrefOf(top.hero)}>
              <article className={`space-y-3 cursor-pointer pb-6 sm:pb-0 border-b sm:border-b-0 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img
                    src={top.hero.img}
                    alt={top.hero.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-[340px] sm:h-[400px] object-cover object-top group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {top.hero.title}
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    {top.hero.subtitle}
                  </p>
                  <div>
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-red-600">
                      {top.hero.tag}
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            {[top.rightA, top.rightB].map((item, idx) => (
              <Link key={idx} className="block group" href={hrefOf(item)}>
                <article className={`space-y-2 cursor-pointer pb-6 ${idx === 0 ? `border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}` : ""}`}>
                  <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                    <img src={item.img} alt={item.alt} referrerPolicy="no-referrer" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                  </div>
                  <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 line-clamp-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {item.title}
                  </h2>
                  <div className="pt-2">
                    <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                      {item.tag}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

        </div>

        {/* SHORTS VIDEO SECTION */}
        <section className={`pt-8 border-t space-y-6 ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              <Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">Shorts</Link>
            </h2>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scroll(scrollRef, 'left')}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div 
              ref={scrollRef}
              className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videos.map((video, vIdx) => (
                <div 
                  key={video.id} 
                  onClick={() => setActiveIndex(vIdx)}
                  className="flex-none w-[150px] sm:w-[240px] cursor-pointer group/card"
                >
                  <div className={`h-[240px] sm:h-[380px] relative overflow-hidden shadow-sm border border-gray-200 ${video.bg}`}>
                  <img 
                    src={video.img} 
                    alt={video.title} 
                    className="w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" 
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center space-x-2">
                    <span className="bg-yellow-400 text-black text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                      {video.badge}
                    </span>
                  </div>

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
              onClick={() => scroll(scrollRef, 'right')}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* TOP 3 CARDS ROW (başlıksız, büyütülmüş görseller) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-serif">
          
          {/* CARD 1: IMDb Top 5 List */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="space-y-4">
              <div className={`flex justify-between items-center border-b pb-3 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <Link href={IMDB_HREF} className="group/imdb flex items-center space-x-2">
                  <span className="bg-yellow-400 text-black text-xs font-black px-1.5 py-0.5 rounded">IMDb</span>
                  <h3 className={`text-lg font-bold font-sans group-hover/imdb:underline ${darkMode ? "text-white" : "text-gray-900"}`}><T k={"Top Movies"} /></h3>
                </Link>
                <Link href={IMDB_HREF} className="text-xs font-mono text-red-600 font-bold hover:underline whitespace-nowrap"><T k={"View All"} /> &rarr;</Link>
              </div>

              <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                {imdbMoviesList.map((item) => (
                  <Link key={item.id} href={IMDB_HREF} className="py-2.5 flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <span className={`text-base font-bold font-mono w-4 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{item.rank}</span>
                      <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded-md" />
                      <div>
                        <h4 className={`text-[18px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                        <span className={`text-xs ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>★ <strong className={darkMode ? "text-yellow-400" : "text-yellow-600"}>{item.rating}</strong> ({item.year})</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* CARD 2: Trend haberler */}
          <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="flex flex-col justify-between h-full space-y-4">
              {trends.map((item) => (
                <Link key={item.id} href={hrefOf(item)} className="group cursor-pointer flex gap-4 items-center">
                  <img src={item.img} alt={item.title} className="w-32 sm:w-44 h-24 sm:h-28 object-cover object-top flex-shrink-0 shadow-sm" />
                  <div className="space-y-1.5">
                    <h4 className={`text-[20px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                    <p className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">{item.tag}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CARD 3: Haftanın ismi (satır yüksekliğini etkilemez, diğer kartların yüksekliğine uyar) */}
          <Link
            href={person ? `/biography/${person.slug}` : actorOfWeek.href}
            aria-label={`${(person?.name || actorOfWeek.name)} biography`}
            className={`group block lg:col-span-3 relative rounded-2xl border transition-shadow hover:shadow-md ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-[#fbf8ff] border-[#efe6fb]"}`}
          >
            <div className="lg:absolute lg:inset-0 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-widest block text-[#a100ff]">
                  ★ {person ? person.label : <T k={"ACTOR OF THE WEEK"} />}
                </span>
                <img 
                  src={person?.img || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"} 
                  alt={person?.alt || "Timothée Chalamet"} 
                  className="w-full h-[190px] object-cover object-[center_35%] group-hover:opacity-90 transition-opacity" 
                />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className={`text-[24px] font-normal group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{(person?.name || actorOfWeek.name)}</h3>
                <p className="text-xs font-mono text-[#a100ff] font-semibold">{person ? person.role : <>Actor &amp; Producer</>}</p>
                <p className={`text-[13px] leading-snug line-clamp-3 pt-1 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  {person ? person.bio : <>Rising to fame with Call Me by Your Name, the star has solidified his lead status in Hollywood with Wonka and Dune: Part Two...</>}
                </p>
              </div>

              <span className="block w-full py-2.5 rounded-lg bg-[#a100ff] group-hover:bg-[#8a00dd] text-white text-center text-xs font-mono font-bold uppercase tracking-wider transition-colors">
                <T k={"Read Biography"} />
              </span>
            </div>
          </Link>

        </div>

        {/* KATEGORİ BLOKLARI: 2 dikey görsel + yanında 2 sütun x 4 küçük haber (2 satır) */}
        {[
          {
            key: "blockbuster",
            reverse: false,
            big: [
              { tag: "IMAX EXCLUSIVE", title: "Interstellar 10th Anniversary Re-Release Sets Box Office Records", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" },
              { tag: "SCI-FI", title: "Dune: Part Two Sets a New Standard for Epic Sci-Fi Filmmaking", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "MARVEL", title: "Marvel Studios Unveils Phase 6 Production Schedule Details", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
              { tag: "VISUAL EFFECTS", title: "Avatar 3 Visual Effects Break New Technical Ground", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
              { tag: "RE-RELEASE", title: "The Dark Knight Returns to Select Theaters Worldwide", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80" },
              { tag: "BOX OFFICE", title: "Opening Weekend Records Fall Across Global Markets", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" },
              { tag: "IMAX", title: "Large-Format Cameras Return to the Center of Big Productions", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" },
              { tag: "SEQUELS", title: "Long-Awaited Sequels Line Up for the Holiday Season", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
              { tag: "ACTION", title: "Practical Stunts Make a Comeback in Modern Action Films", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80" },
              { tag: "FRANCHISES", title: "Studios Rethink Franchise Calendars for the Next Decade", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80" }
            ]
          },
          {
            key: "stars",
            reverse: true,
            big: [
              { tag: "INTERVIEW", title: "Inside the Academy Awards: How Actors Prepare for Pitch-Perfect Performances", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" },
              { tag: "RED CARPET", title: "Festival Season Brings Hollywood's Brightest Names to the Spotlight", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "PRODUCTION", title: "Margot Robbie Announces Production on Original Movie Drama", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80" },
              { tag: "CASTING", title: "Leonardo DiCaprio Joins Paul Thomas Anderson Cast", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80" },
              { tag: "STAR PROFILES", title: "Zendaya Reflects on Challenging Roles and Future Ambitions", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80" },
              { tag: "DIRECTORS", title: "Directors Share the Stories Behind Their Breakout Films", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80" },
              { tag: "AWARDS", title: "Early Awards Predictions Shake Up the Best Picture Race", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
              { tag: "BEHIND THE SCENES", title: "A Day on Set With a Major Studio Production Crew", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=400&q=80" },
              { tag: "COMEDY", title: "Comedy Returns to Theaters With a Wave of Fresh Hits", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
              { tag: "INDIE FILM", title: "Independent Cinema Finds New Audiences Through Festivals", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" }
            ]
          }
        ].map((block) => ({ ...block, big: t.fill(block.big), small: t.fill(block.small) })).map((block) => (
          <div key={block.key} className={`grid grid-cols-2 lg:grid-cols-4 gap-6 font-serif pt-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
            {/* 2 dikey büyük görsel */}
            {block.big.map((item, idx) => (
              <Link key={idx} href={hrefOf(item)} className={`group block ${block.reverse ? (idx === 0 ? "lg:order-3" : "lg:order-4") : (idx === 0 ? "lg:order-1" : "lg:order-2")}`}>
                <LiveImg src={item.img} alt={item.title} live={isLive(item)} className={`w-full h-64 lg:h-[420px] object-cover object-top group-hover:opacity-90 transition-opacity ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`} />
                <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-red-600">{item.tag}</p>
                <h3 className={`mt-2 text-[24px] font-normal leading-[1.25] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
              </Link>
            ))}

            {/* 8 küçük haber: 2 sütun x 4 */}
            {[block.small.slice(0, 4), block.small.slice(4, 8)].map((col, cIdx) => (
              <div key={cIdx} className={`col-span-2 lg:col-span-1 ${block.reverse ? `lg:border-r lg:pr-6 ${cIdx === 0 ? "lg:order-1" : "lg:order-2"}` : `lg:border-l lg:pl-6 ${cIdx === 0 ? "lg:order-3" : "lg:order-4"}`} ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                {col.map((item, idx) => (
                  <Link key={idx} href={hrefOf(item)} className={`group flex gap-4 items-center py-4 first:pt-0 last:pb-0 ${idx < col.length - 1 ? `border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}` : ""}`}>
                    <img src={item.img} alt={item.title} className="w-28 h-28 object-cover object-top flex-shrink-0" />
                    <div className="space-y-1.5">
                      <h4 className={`text-[18px] font-normal leading-[1.3] group-hover:underline line-clamp-4 ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-red-600">{item.tag}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}

      </main>

      {/* YOUTUBE SHORTS OYNATICI (ana sayfadakiyle aynı) */}
      {activeIndex !== null && (
        <ShortsModal
          videos={videos}
          startIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}

    </SiteShell>
  );
}

'use client';

import T from '@/app/_components/T';
import React, { useState } from 'react';
import Link from '@/app/_components/LocaleLink';
import SiteShell from '@/app/_components/SiteShell';
import { biographyHref, biographyPeople, slugify } from '../[slug]/categoryData';

// app/category/entertainment/page.tsx
// Header + footer: app/_components/SiteShell.tsx (tüm sitede ortak)
// Haberler /article/<başlıktan-adres>, IMDb kutusu /category/imdb, Actor of the Week biyografi sayfasına gider.

const articleHref = (slug: string) => `/article/${slug}`;
const IMDB_HREF = '/category/imdb';

// Actor of the Week: biyografisi categoryData.ts içindeki biographyPeople listesinden gelir
const actorEntry = biographyPeople.find((b) => b.name === 'Timothée Chalamet');
const actorOfWeek = {
  name: 'Timothée Chalamet',
  href: actorEntry ? biographyHref(actorEntry) : '/category/biographies',
};

// IMDB Top 5 Movies & Series Data
const imdbMovies = [
  { id: 1, rank: 1, title: "Oppenheimer", rating: "8.9", year: "2023", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "Dune: Part Two", rating: "8.8", year: "2024", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "Inception", rating: "8.8", year: "2010", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Interstellar", rating: "8.7", year: "2014", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "The Dark Knight", rating: "9.0", year: "2008", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" }
];

const imdbSeries = [
  { id: 1, rank: 1, title: "Breaking Bad", rating: "9.5", year: "2008-2013", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80" },
  { id: 2, rank: 2, title: "Chernobyl", rating: "9.4", year: "2019", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80" },
  { id: 3, rank: 3, title: "The Last of Us", rating: "8.8", year: "2023-", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=200&q=80" },
  { id: 4, rank: 4, title: "Succession", rating: "8.9", year: "2018-2023", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80" },
  { id: 5, rank: 5, title: "Severance", rating: "8.7", year: "2022-", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" }
];

// Gündemdekiler (Trends) 3 featured items
const trendsFeatured = [
  { id: "tr-1", title: "The Batman Sequel Gets Exciting Script Update", tag: "CINEMA", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-2", title: "Gladiator II Trailer Drops With Epic Arena Battles", tag: "BLOCKBUSTER", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80" },
  { id: "tr-3", title: "Inside the Making of Dune: Part Two FX Secrets", tag: "BEHIND THE SCENES", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" }
];

export default function EntertainmentPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [imdbTab, setImdbTab] = useState<'movies' | 'series'>('movies');

  return (
    <SiteShell darkMode={darkMode} setDarkMode={setDarkMode} footerName="Entertainment Group">

      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16 space-y-12">

        {/* 1. TOP NEWS GRID (Gerçek Film ve Ünlü Oyuncu Görselleri + Kırmızı Kategoriler) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r ${darkMode ? "border-neutral-800" : "border-gray-200"} pr-0 lg:pr-6`}>
            <Link className="block group" href={articleHref(slugify("Denis Villeneuve Reveals Behind-the-Scenes Secrets of Dune: Part Two"))}>
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80" alt="Dune Movie Scene" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Denis Villeneuve Reveals Behind-the-Scenes Secrets of Dune: Part Two
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    CINEMA SCOOP
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href={articleHref(slugify("Cillian Murphy Discusses His Iconic Journey to Academy Award Success"))}>
              <article className={`space-y-2 cursor-pointer pb-6 border-b sm:border-b-0 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Cillian Murphy" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Cillian Murphy Discusses His Iconic Journey to Academy Award Success
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    ACTOR INTERVIEWS
                  </p>
                </div>
              </article>
            </Link>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
            <Link className="block group" href={articleHref(slugify("Christopher Nolan and Cillian Murphy Reunite for Historic New Project"))}>
              <article className={`space-y-3 cursor-pointer pb-6 sm:pb-0 border-b sm:border-b-0 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80" 
                    alt="Oppenheimer Masterpiece" 
                    className="w-full h-[340px] sm:h-[400px] object-cover object-top group-hover:opacity-95 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="text-center space-y-3 pt-2 px-2">
                  <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Christopher Nolan and Cillian Murphy Reunite for Historic New Project
                  </h1>
                  <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-200" : "text-black"}`}>
                    Hollywood's most acclaimed duo is officially heading back to IMAX cameras.
                  </p>
                  <div>
                    <p className="font-mono text-[13px] font-bold uppercase tracking-widest text-red-600">
                      FEATURED CINEMA COVER STORY
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l ${darkMode ? "border-neutral-800" : "border-gray-200"} pl-0 lg:pl-6`}>
            <Link className="block group" href={articleHref(slugify("Florence Pugh Talks About Taking on Powerful Dramatic Roles"))}>
              <article className={`space-y-2 cursor-pointer pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80" alt="Florence Pugh" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Florence Pugh Talks About Taking on Powerful Dramatic Roles
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    STAR PROFILES
                  </p>
                </div>
              </article>
            </Link>

            <Link className="block group" href={articleHref(slugify("Zendaya & Timothée Chalamet Begin Dune Messiah Prep"))}>
              <article className="space-y-2 cursor-pointer pb-6">
                <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" alt="Interstellar Space Epic" className="w-full h-44 object-cover object-top group-hover:opacity-90 transition-opacity" />
                </div>
                <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Zendaya &amp; Timothée Chalamet Begin Dune Messiah Prep
                </h2>
                <div className="pt-2">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-red-600">
                    HOLLYWOOD STARS
                  </p>
                </div>
              </article>
            </Link>
          </div>

        </div>

        {/* TOP 3 CARDS ROW (başlıksız, büyütülmüş görseller) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-serif">
          
          {/* CARD 1: IMDb Top 5 Listesi */}
          <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-white border-gray-200 shadow-xs"}`}>
            <div className="space-y-4">
              <div className={`flex justify-between items-center border-b pb-3 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <Link href={IMDB_HREF} className="group/imdb flex items-center space-x-2">
                  <span className="bg-yellow-400 text-black text-xs font-black px-1.5 py-0.5 rounded">IMDb</span>
                  <h3 className={`text-lg font-bold font-sans group-hover/imdb:underline ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {imdbTab === 'movies' ? 'Top Movies' : 'Top Series'}
                  </h3>
                </Link>
                <Link href={IMDB_HREF} className="text-xs font-mono font-bold text-red-600 hover:underline whitespace-nowrap">
                  <T k={"View All"} /> &rarr;
                </Link>
              </div>

              {/* Filmler / Diziler sekmesi */}
              <div className={`flex w-fit p-0.5 rounded-lg text-xs font-mono ${darkMode ? "bg-neutral-800" : "bg-gray-100"}`}>
                <button type="button" onClick={() => setImdbTab('movies')} className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${imdbTab === 'movies' ? 'bg-red-600 text-white' : darkMode ? 'text-neutral-400' : 'text-gray-600'}`}><T k={"Movies"} /></button>
                <button type="button" onClick={() => setImdbTab('series')} className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${imdbTab === 'series' ? 'bg-red-600 text-white' : darkMode ? 'text-neutral-400' : 'text-gray-600'}`}><T k={"Series"} /></button>
              </div>

              {/* Movie/Series List */}
              <div className={`divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                {(imdbTab === 'movies' ? imdbMovies : imdbSeries).map((item) => (
                  <Link key={item.id} href={IMDB_HREF} className="py-2.5 flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <span className={`text-base font-bold font-mono w-4 text-center ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{item.rank}</span>
                      <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded-md" />
                      <div>
                        <h4 className={`text-[20px] font-normal leading-[1.2] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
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
              {trendsFeatured.map((item) => (
                <Link key={item.id} href={articleHref(slugify(item.title))} className="group cursor-pointer flex gap-4 items-center">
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
            href={actorOfWeek.href}
            aria-label={`${actorOfWeek.name} biography`}
            className={`group block lg:col-span-3 relative rounded-2xl border transition-shadow hover:shadow-md ${darkMode ? "bg-neutral-900/60 border-neutral-800" : "bg-[#fbf8ff] border-[#efe6fb]"}`}
          >
            <div className="lg:absolute lg:inset-0 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-widest block text-[#a100ff]">
                  ★ <T k={"ACTOR OF THE WEEK"} />
                </span>
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                  alt="Timothée Chalamet" 
                  className="w-full h-[190px] object-cover object-[center_35%] group-hover:opacity-90 transition-opacity" 
                />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className={`text-[24px] font-normal group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{actorOfWeek.name}</h3>
                <p className="text-xs font-mono text-[#a100ff] font-semibold">Actor &amp; Producer</p>
                <p className={`text-[13px] leading-snug line-clamp-3 pt-1 ${darkMode ? "text-neutral-400" : "text-gray-600"}`}>
                  Rising to fame with Call Me by Your Name, the star has solidified his lead status in Hollywood with Wonka and Dune: Part Two...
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
            key: "film-tv",
            reverse: false,
            big: [
              { tag: "TV SERIES", title: "Loki Season 2: What to Expect from the Next Chapter", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" },
              { tag: "CINEMA", title: "Prestige Cinema Returns to Theaters With Limited IMAX Runs", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "TRAILER", title: "Fallout Series Gets Official Trailer for Upcoming Season", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
              { tag: "PRODUCTION", title: "The Last of Us Season 2 Major Production Updates", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
              { tag: "RELEASE DATE", title: "Squid Game Season 2 Official Release Date Set", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80" },
              { tag: "STREAMING", title: "Streaming Platforms Weigh Weekly Releases Against Binge Drops", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
              { tag: "CASTING", title: "Casting Calls Open for the Next Sci-Fi Franchise Entry", img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=400&q=80" },
              { tag: "FESTIVALS", title: "Festival Favorites Head to Wide Release This Month", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" },
              { tag: "BEHIND THE SCENES", title: "Directors Revisit Practical Effects for Big Franchise Films", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
              { tag: "MUSIC", title: "Soundtrack Composers Take Center Stage This Awards Season", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80" }
            ]
          },
          {
            key: "gaming-culture",
            reverse: true,
            big: [
              { tag: "GAMING", title: "PlayStation 5 Pro: What We Know So Far", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" },
              { tag: "ART", title: "Van Gogh's World Comes to Life in New Exhibit", img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80" }
            ],
            small: [
              { tag: "XBOX", title: "Xbox Games Showcase Major Highlights Revealed", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80" },
              { tag: "REVIEW", title: "Call of Duty: Modern Warfare III In-Depth Review", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80" },
              { tag: "UPDATE", title: "Starfield Gets Massive New Gameplay Update Patch", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80" },
              { tag: "SANAT", title: "Modern Sanatta Yepyeni Bir Dönem Başlıyor", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80" },
              { tag: "S\u0130NEMA", title: "Sinemanın 100 Yılı ve Tüm Zamanların En Etkili Filmleri", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=400&q=80" },
              { tag: "M\u00dcZE", title: "Dünya Müzelerinde Bu Ay Sizi Hangi Eserler Bekliyor?", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
              { tag: "ESPORTS", title: "Esports Finals Sell Out Arenas Across Three Continents", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
              { tag: "INDIE", title: "Indie Game Festival Spotlights Hand-Drawn Worlds", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" }
            ]
          }
        ].map((block) => (
          <div key={block.key} className={`grid grid-cols-2 lg:grid-cols-4 gap-6 font-serif pt-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
            {/* 2 dikey büyük görsel */}
            {block.big.map((item, idx) => (
              <Link key={idx} href={articleHref(slugify(item.title))} className={`group block ${block.reverse ? (idx === 0 ? "lg:order-3" : "lg:order-4") : (idx === 0 ? "lg:order-1" : "lg:order-2")}`}>
                <img src={item.img} alt={item.title} className={`w-full h-64 lg:h-[420px] object-cover object-top group-hover:opacity-90 transition-opacity ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`} />
                <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-red-600">{item.tag}</p>
                <h3 className={`mt-2 text-[24px] font-normal leading-[1.25] group-hover:underline ${darkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
              </Link>
            ))}

            {/* 8 küçük haber: 2 sütun x 4 */}
            {[block.small.slice(0, 4), block.small.slice(4, 8)].map((col, cIdx) => (
              <div key={cIdx} className={`col-span-2 lg:col-span-1 ${block.reverse ? `lg:border-r lg:pr-6 ${cIdx === 0 ? "lg:order-1" : "lg:order-2"}` : `lg:border-l lg:pl-6 ${cIdx === 0 ? "lg:order-3" : "lg:order-4"}`} ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                {col.map((item, idx) => (
                  <Link key={idx} href={articleHref(slugify(item.title))} className={`group flex gap-4 items-center py-4 first:pt-0 last:pb-0 ${idx < col.length - 1 ? `border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}` : ""}`}>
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

    </SiteShell>
  );
}

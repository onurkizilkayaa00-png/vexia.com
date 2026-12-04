'use client';

import T from '@/app/_components/T';
import React, { useRef, useState, useEffect } from 'react';
import Link from '@/app/_components/LocaleLink';
import { useT } from '@/app/_components/useT';
import { categoryLabel } from '@/app/_components/dictionary';
import LanguageSwitcher from '@/app/_components/LanguageSwitcher';
import { useDarkMode } from '@/app/_components/useDarkMode';
import { useLocaleRouter as useRouter } from '@/app/_components/LocaleLink';
import { createPortal } from 'react-dom';
import type { HomeLive, LiveStory } from '@/app/_lib/live';
import type { MarketRow } from '@/app/_lib/markets';
import { categoryHref, storyTag } from '@/app/_lib/categoryHref';
// Menü, footer, arama ve sosyal medya linkleri tüm sitede tek yerden gelir.
// Bu dosya: app/[lang]/HomeClient.tsx (veriyi app/[lang]/page.tsx sunucuda hazırlar)
import { categories, siteLinks, socialLinks } from './category/[slug]/categoryData';
// Poetry bölümündeki şiirler ve şiir detay adresleri (/poem/[slug])
import { getPoem, poemHref, POETRY_HREF, POEMS_HREF, type Poem } from '@/app/_components/poetryData';
import { HOME_POEMS_BY_LANG } from '@/app/_components/worldPoems';
import { useLocale } from '@/app/_components/LocaleLink';

// Video veritabanı (hepsi YouTube Shorts / dikey videolar)
// Shorts kartlarının renkleri. Sırayla kullanılır, 6. renkten sonra başa döner.
const SHORTS_BG = [
  "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
  "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
  "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
  "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
  "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
  "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
];

// Şimdilik örnek 6 video. YouTube robotu bağlanınca bu liste otomatik dolacak.
const shortsSeed = [
  {
    id: 1,
    date: "2026-11-19T08:45",
    title: "EU and Canada 'stronger together' - Carney speaks to EU Parliament",
    img: "https://i.ytimg.com/vi/WLdJh67rJIU/hqdefault.jpg",
    embedUrl: "https://www.youtube.com/shorts/WLdJh67rJIU"
  },
  {
    id: 2,
    date: "2026-11-19T07:20",
    title: "'Send them back' chants in EU Parliament after anti-migrant bill passes",
    img: "https://i.ytimg.com/vi/CP1SAz_OtpE/hqdefault.jpg",
    embedUrl: "https://www.youtube.com/shorts/CP1SAz_OtpE"
  },
  {
    id: 3,
    date: "2026-11-18T19:10",
    title: "European Parliament's Rima Hassan: I'm a target of 'political harassment'",
    img: "https://i.ytimg.com/vi/vFjWqlqLsiI/hqdefault.jpg",
    embedUrl: "https://www.youtube.com/shorts/vFjWqlqLsiI"
  },
  {
    id: 4,
    date: "2026-11-18T15:35",
    title: "YouTuber Elected to EU Parliament: The Future of Politics?",
    img: "https://i.ytimg.com/vi/YBN9CHrkkWE/hqdefault.jpg",
    embedUrl: "https://www.youtube.com/shorts/YBN9CHrkkWE"
  },
  {
    id: 5,
    date: "2026-11-18T11:00",
    title: "Is it true? The European Parliament on disinformation",
    img: "https://i.ytimg.com/vi/FhVvlVC6kjU/hqdefault.jpg",
    embedUrl: "https://www.youtube.com/shorts/FhVvlVC6kjU"
  },
  {
    id: 6,
    date: "2026-11-17T22:15",
    title: "Euronews Albania: Lajmet kryesore",
    img: "https://i.ytimg.com/vi/zlel6omRx5M/hqdefault.jpg",
    embedUrl: "https://www.youtube.com/shorts/zlel6omRx5M"
  }
];

// Ana sayfada gösterilecek Shorts sayısı
const SHORTS_COUNT = 50;

// 50 kart: örnek videolar sırayla tekrar eder, renkler 6'lık döngüyle gelir.
const videoExplainers = Array.from({ length: SHORTS_COUNT }, (_, i) => {
  const v = shortsSeed[i % shortsSeed.length];
  return { ...v, id: i + 1, bg: SHORTS_BG[i % SHORTS_BG.length] };
});

// Premier League puan durumu
const standings = [
  { pos: 1, name: "Man City", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg", p: 10, gd: "+15", pts: 23 },
  { pos: 2, name: "Arsenal", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg", p: 10, gd: "+12", pts: 22 },
  { pos: 3, name: "Liverpool", logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg", p: 10, gd: "+10", pts: 21 },
  { pos: 4, name: "Aston Villa", logo: "https://upload.wikimedia.org/wikipedia/tr/5/57/Aston_Villa.png?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original", p: 10, gd: "+8", pts: 20 },
  { pos: 5, name: "Tottenham", logo: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg", p: 10, gd: "+5", pts: 17 },
  { pos: 6, name: "Man United", logo: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg", p: 10, gd: "+4", pts: 17 },
  { pos: 7, name: "Chelsea", logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg", p: 10, gd: "+3", pts: 16 },
  { pos: 8, name: "Newcastle", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg", p: 10, gd: "+1", pts: 15 },
  { pos: 9, name: "Brighton", logo: "https://upload.wikimedia.org/wikipedia/tr/e/e3/Brighton%26Hove.png?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original", p: 10, gd: "+2", pts: 14 },
  { pos: 10, name: "Brentford", logo: "https://upload.wikimedia.org/wikipedia/en/2/2a/Brentford_FC_crest.svg", p: 10, gd: "0", pts: 13 }
];

// Canlı skor kartları
const liveMatches = [
  {
    id: 1, league: "PREMIER LEAGUE", score: "2 - 1",
    home: { name: "Arsenal", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
    away: { name: "Liverpool", logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" }
  },
  {
    id: 2, league: "SÜPER LİG", score: "7 - 0",
    home: { name: "GS", logo: "https://upload.wikimedia.org/wikipedia/commons/4/49/Galatasaray_SK_football_logo.png?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" },
    away: { name: "FB", logo: "https://upload.wikimedia.org/wikipedia/tr/archive/8/86/20210127193236%21Fenerbah%C3%A7e_SK.png" }
  },
  {
    id: 3, league: "LA LIGA", score: "3 - 2",
    home: { name: "Barça", logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
    away: { name: "Real", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" }
  },
  {
    id: 4, league: "PREMIER LEAGUE", score: "3 - 1",
    home: { name: "Man City", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" },
    away: { name: "Chelsea", logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg" }
  },
  {
    id: 5, league: "PREMIER LEAGUE", score: "1 - 1",
    home: { name: "Spurs", logo: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg" },
    away: { name: "Man Utd", logo: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg" }
  },
  {
    id: 6, league: "PREMIER LEAGUE", score: "2 - 0",
    home: { name: "Newcastle", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg" },
    away: { name: "Villa", logo: "https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282016%29.svg" }
  }
];

// Entertainment verileri
const entertainmentVerticals = [
  { id: 1, articleId: "ent-dune-part-two", date: "2026-11-19T13:10", title: "Have You Seen Dune: Part Two? Don't Miss This Epic", badge: "MUST WATCH", img: "https://upload.wikimedia.org/wikipedia/tr/8/8e/Dune_%282021_film%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" },
  { id: 2, articleId: "ent-the-last-of-us", date: "2026-11-18T20:00", title: "Have You Watched The Last of Us? Don't Miss It", badge: "BINGE-WORTHY", img: "https://upload.wikimedia.org/wikipedia/tr/c/c5/The-last-of-us-cover.png?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" },
  { id: 3, articleId: "ent-cyberpunk-2077", date: "2026-11-17T16:45", title: "Have You Played Cyberpunk 2077? Don't Miss Out", badge: "MUST PLAY", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80" }
];

// Lifestyle sağ sütunlar
const lifestyleColA = [
  { id: "style-1", articleId: "nordic-culinary-trends-shaping-fine-dining", date: "2026-11-19T10:40", title: "Nordic Culinary Trends Shaping Fine Dining", tag: "GASTRONOMY", alt: "Gastronomy", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80" },
  { id: "style-2", articleId: "hidden-coastal-retreats-of-southern-europe", date: "2026-11-18T18:25", title: "Hidden Coastal Retreats of Southern Europe", tag: "TRAVEL", alt: "Travel", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" },
  { id: "style-3", articleId: "minimalist-tech-innovations-in-2026", date: "2026-11-18T12:10", title: "Minimalist Tech Innovations in 2026", tag: "TECH", alt: "Tech Gadgets", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80" },
  { id: "style-4", articleId: "living-spaces-and-interior-art-trends", date: "2026-11-17T20:35", title: "Living Spaces & Interior Art Trends", tag: "CULTURE", alt: "Art & Living", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80" }
];

const lifestyleColB = [
  { id: "high-1", articleId: "modern-workspace-culture-evolving-globally", date: "2026-11-19T09:05", title: "Modern Workspace Culture Evolving Globally", tag: "LIFESTYLE", alt: "Workspace", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" },
  { id: "high-2", articleId: "urban-architecture-redefining-skylines", date: "2026-11-18T16:50", title: "Urban Architecture Redefining Skylines", tag: "ARCHITECTURE", alt: "Architecture", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
  { id: "high-3", articleId: "sustainable-homes-and-green-architecture", date: "2026-11-17T13:30", title: "Sustainable Homes and Green Architecture", tag: "DESIGN", alt: "Eco Living", img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80" },
  { id: "high-4", articleId: "electric-luxury-vehicles-redefining-roads", date: "2026-11-16T19:20", title: "Electric Luxury Vehicles Redefining Roads", tag: "AUTOMOTIVE", alt: "Automotive Culture", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80" }
];

// Ana sayfadaki SPORTS bölümü geçici olarak kapalı. Geri açmak için true yap.
const SHOW_SPORTS = false;

// Sports haberleri
const sportsNews = [
  { id: "sports-haaland", date: "2026-11-19T07:55", tag: "MANCHESTER CITY", title: "Haaland Continues Historical Goal-Scoring Run in Premier League", img: "/haaland.png", alt: "Erling Haaland" },
  { id: "sports-messi", date: "2026-11-18T23:10", tag: "ARGENTINA", title: "Lionel Messi Leads Argentina with Inspiring Performance on International Duty", img: "/messi.png", alt: "Lionel Messi" },
  { id: "sports-yamal", date: "2026-11-18T21:15", tag: "FC BARCELONA", title: "Lamine Yamal Shines as Barcelona Secure Masterclass Victory", img: "/yamal.png", alt: "Lamine Yamal" },
  { id: "sports-osimhen", date: "2026-11-18T22:45", tag: "GALATASARAY", title: "Osimhen Double Fires Galatasaray Past Fenerbahçe in Derby", img: "/osimhen.png", alt: "Osimhen" }
];

// THE FEED sol blok
const feedItems = [
  { id: 1, articleId: "feed-cottagecore-2", date: "2026-11-19T11:25", title: "The Rise of Cottagecore 2.0 Aesthetic", tag: "INTERNET CULTURE", alt: "Cottagecore", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { id: 2, articleId: "feed-mascot-branding", date: "2026-11-19T06:50", title: "Why Are We Obsessed With Unhinged Mascot Branding?", tag: "TRENDS", alt: "Mascot Branding", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
  { id: 3, articleId: "feed-viral-memes", date: "2026-11-18T22:30", title: "The Viral Meme Formats Defining Modern Satire", tag: "VIRAL", alt: "Memes", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" },
  { id: 4, articleId: "feed-remote-hubs", date: "2026-11-18T14:05", title: "Top Emerging Global Hubs for Remote Workers", tag: "LIFESTYLE", alt: "Digital Nomad", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" },
  { id: 5, articleId: "feed-specialty-coffee", date: "2026-11-17T18:40", title: "Specialty Coffee Spots Taking Over European Metropolises", tag: "GASTRONOMY", alt: "Coffee Culture", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" },
  { id: 6, articleId: "feed-compact-cameras", date: "2026-11-17T09:15", title: "The Unexpected Resurgence of Early 2000s Compact Cameras", tag: "TECH NOSTALGIA", alt: "Vintage Tech", img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=400&q=80" }
];

// THE FEED sağ blok
const feedPosters = [
  { id: "feed-poster-1", articleId: "the-viral-challenge-taking-over-feeds-worldwide", date: "2026-11-19T12:30", tag: "GOING VIRAL", title: "The Viral Challenge Taking Over Feeds Worldwide", alt: "Viral Challenge", img: "https://upload.wikimedia.org/wikipedia/commons/2/23/Leonardo_DiCaprio_-_BFI_Southbank.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original" },
  { id: "feed-poster-2", articleId: "inside-the-algorithms-quietly-shaping-what-we-watch", date: "2026-11-18T17:55", tag: "DIGITAL LIFE", title: "Inside the Algorithms Quietly Shaping What We Watch", alt: "Algorithms", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500&q=80" },
  { id: "feed-poster-3", articleId: "why-short-escapes-are-the-new-travel-status-symbol", date: "2026-11-17T11:45", tag: "WEEKEND READ", title: "Why Short Escapes Are the New Travel Status Symbol", alt: "Weekend Escape", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80" }
];

// Human Stories
const humanStories = [
  { id: 1, articleId: "human-oleshky", date: "2026-11-19T06:30", title: "What You Are About to See From Oleshky Is a Lie", badge: "JOURNEY", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80", bg: videoExplainers[0].bg },
  { id: 2, articleId: "human-millennial-mom-pants", date: "2026-11-18T13:20", title: "The Pants That Define the Cool Millennial Mom", badge: "ESSAY", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80", bg: videoExplainers[1].bg },
  { id: 3, articleId: "human-book-adaptation", date: "2026-11-17T17:05", title: "The Best Kind of Book Adaptation", badge: "CULTURE", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80", bg: videoExplainers[2].bg },
  { id: 4, articleId: "human-american-girl-doll", date: "2026-11-16T15:40", title: "How American Girl Doll Lost Its Way", badge: "MEMOIR", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80", bg: videoExplainers[3].bg },
  { id: 5, articleId: "human-ice-maga-supporter", date: "2026-11-16T10:25", title: "When ICE Comes for a MAGA Supporter", badge: "POLITICS", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80", bg: videoExplainers[4].bg }
];

// Most Read 10 Haber Listesi
const latestMostRead = [
  { id: 1, articleId: "america-is-now-an-ally-of-russia", date: "2026-11-19T12:05", title: "America Is Now an Ally of Russia", tag: "WORLD AFFAIRS" },
  { id: 2, articleId: "geo-collapse-of-cuba", date: "2026-11-19T09:50", title: "The Collapse of Cuba", tag: "GEOPOLITICS" },
  { id: 3, articleId: "politics-big-truck-vote", date: "2026-11-18T23:30", title: "Losing the ‘Big-Ass Truck’ Vote", tag: "POLITICS" },
  { id: 4, articleId: "sports-osimhen", date: "2026-11-18T22:45", title: "Osimhen Double Fires Galatasaray Past Fenerbahçe", tag: "SPORTS" },
  { id: 5, articleId: "culture-halloween-myth", date: "2026-11-18T08:20", title: "A Halloween Myth That Can Finally Die", tag: "CULTURE" },
  { id: 6, articleId: "minimalist-tech-innovations-in-2026", date: "2026-11-18T12:10", title: "Minimalist Tech Innovations in 2026", tag: "TECH" },
  { id: 7, articleId: "eco-central-banks-coordinate", date: "2026-11-18T07:45", title: "Global Central Banks Coordinate Monetary Policies", tag: "ECONOMY" },
  { id: 8, articleId: "security-european-defense-framework", date: "2026-11-17T22:00", title: "European Defense Framework Enters New Phase", tag: "SECURITY" },
  { id: 9, articleId: "feed-cottagecore-2", date: "2026-11-19T11:25", title: "The Rise of Cottagecore 2.0 Aesthetic", tag: "INTERNET CULTURE" },
  { id: 10, articleId: "ent-nolan-imax-epic", date: "2026-11-19T11:50", title: "Christopher Nolan Announces Next IMAX Epic", tag: "FILM INSIDER" }
];

// Haber listeleri (Entertainment & Economy sağ blok)
const entertainmentList = [
  { articleId: "ent-nolan-imax-epic", date: "2026-11-19T11:50", title: "Christopher Nolan Announces Next IMAX Epic Project", tag: "FILM INSIDER", alt: "Cinema", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&q=80" },
  { articleId: "ent-pedro-pascal-season-2", date: "2026-11-18T19:35", title: "Pedro Pascal Shares Behind-the-Scenes Secrets of Season 2", tag: "ACTOR SPOTLIGHT", alt: "Actor", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { articleId: "ent-next-gen-consoles", date: "2026-11-18T10:15", title: "Next-Gen Console Upgrades Setting New Visual Benchmarks", tag: "GAMING TECH", alt: "Console", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" },
  { articleId: "ent-fantasy-television", date: "2026-11-17T21:00", title: "Why High-Budget Fantasy Television is Evolving Rapidly", tag: "SERIES CRITIQUE", alt: "Theater", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80" },
  { articleId: "ent-box-office-records", date: "2026-11-17T14:25", title: "Box Office Breaks Historic Records in Late Autumn Surge", tag: "HOLLYWOOD", alt: "Box Office", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" },
  { articleId: "ent-red-carpet-fashion", date: "2026-11-16T18:10", title: "Red Carpet Fashion Highlights From International Festival", tag: "RED CARPET", alt: "Fashion", img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=400&q=80" }
];

const economyList = [
  { articleId: "eco-fed-rate-decision", date: "2026-11-19T13:45", title: "How the Fed Interest Rate Decision Affects Markets", tag: "MARKETS", alt: "Fed", img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80" },
  { articleId: "eco-gold-prices-rise", date: "2026-11-19T10:00", title: "Gold Prices Continue to Rise", tag: "COMMODITIES", alt: "Gold", img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80" },
  { articleId: "eco-bitcoin-record-highs", date: "2026-11-18T20:40", title: "Bitcoin Reaches New Record Highs", tag: "CRYPTO", alt: "Bitcoin", img: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=400&q=80" },
  { articleId: "eco-oil-prices-rising", date: "2026-11-18T15:15", title: "Oil Prices Are Rising Again", tag: "ENERGY", alt: "Oil", img: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=400&q=80" },
  { articleId: "eco-dollar-index-threshold", date: "2026-11-17T19:30", title: "The Dollar Index Crosses a Critical Threshold", tag: "CURRENCIES", alt: "Dollar", img: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=400&q=80" },
  { articleId: "eco-risk-appetite-global", date: "2026-11-17T12:05", title: "Risk Appetite Increases Across Global Markets", tag: "ECONOMY", alt: "Global", img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&q=80" }
];

// Ana sayfadaki Poetry kutuları (poetryData.ts içindeki şiirler). Değiştirmek için slug'ı değiştir.
const homePoems: { label: string; poem: Poem }[] = [
  { label: "POEM OF THE MONTH", slug: "the-wild-swans-at-coole" },
  { label: "FEATURED SELECTION", slug: "hope-is-the-thing-with-feathers" },
  { label: "CLASSIC VERSE", slug: "the-road-not-taken" },
]
  .map((h) => ({ label: h.label, poem: getPoem(h.slug) as Poem }))
  .filter((h) => h.poem);

// Haber detay sayfası: app/article/[id]
const articleHref = (id: string) => `/article/${id}`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-11-19T14:30" -> "19 Nov 2026 · 14:30" (string parse: SSR/CSR uyumsuzluğu olmaz)
function formatNewsDate(iso: string) {
  const [d, t = ''] = iso.split('T');
  const [y, m, day] = d.split('-').map(Number);
  if (!y || !m || !day) return '';
  return `${day} ${MONTHS[m - 1]} ${y}${t ? ` · ${t.slice(0, 5)}` : ''}`;
}

function NewsDate({
  iso,
  darkMode = false,
  onDark = false,
  className = '',
}: {
  iso: string;
  darkMode?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  const tone = onDark ? 'text-white/80' : darkMode ? 'text-neutral-400' : 'text-gray-500';
  return (
    <time dateTime={iso} className={`block font-sans text-[11px] leading-none tabular-nums ${tone} ${className}`}>
      {formatNewsDate(iso)}
    </time>
  );
}

type CompactItem = { articleId: string; date: string; title: string; tag: string; alt: string; img: string };

function CompactCard({ item, darkMode }: { item: CompactItem; darkMode: boolean }) {
  return (
    <Link className="group flex gap-4 items-stretch h-[160px]" href={articleHref(item.articleId)}>
      <div className={`relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
        <img src={item.img} alt={item.alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="flex-1 flex flex-col justify-start space-y-1.5">
        <h4 className={`text-[18px] font-normal font-serif group-hover:underline leading-snug line-clamp-3 lg:line-clamp-4 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
          {item.title}
        </h4>
        <span className="font-mono text-[10px] text-red-600 uppercase font-bold">{item.tag}</span>
        <NewsDate iso={item.date} darkMode={darkMode} />
      </div>
    </Link>
  );
}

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

// ---------------------------------------------------------------- Robotun yazdığı haberler
// Görselin önemli noktası (odak) her kutu oranında ortada kalsın
const focusStyle = (s: LiveStory): React.CSSProperties => ({ objectPosition: `${Math.round(s.focusX * 100)}% ${Math.round(s.focusY * 100)}%` });
const firstSentence = (text: string) => {
  const m = text.match(/^.{40,220}?[.!?…؟。](?=\s|$)/);
  return m ? m[0] : text.length > 200 ? `${text.slice(0, 197).replace(/\s+\S*$/, '')}…` : text;
};
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

function LiveSideCard({ story, darkMode, last }: { story: LiveStory; darkMode: boolean; last?: boolean }) {
  return (
    <article className={`relative group space-y-2 pb-6 ${last ? '' : `border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}`}>
      <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
        <img src={story.image || FALLBACK_IMG} alt={story.title} style={focusStyle(story)} referrerPolicy="no-referrer" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
      </div>
      {story.imageCredit && (
        <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{story.imageCredit}</p>
      )}
      <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 line-clamp-4 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
        <Link href={articleHref(story.slug)} className="after:content-[''] after:absolute after:inset-0">
          {story.title}
        </Link>
      </h2>
      <div className="pt-2 space-y-2">
        <Link href={categoryHref(story.category)} className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-wider hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
          {storyTag(story)}
        </Link>
        <NewsDate iso={story.publishedAt} darkMode={darkMode} />
      </div>
    </article>
  );
}

function LiveTopGrid({ live, darkMode }: { live: HomeLive; darkMode: boolean }) {
  const hero = live.hero as LiveStory;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* SOL: dünyadan 2 flaş haber */}
      <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r pr-0 lg:pr-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
        {live.left.map((s, i) => <LiveSideCard key={s.id} story={s} darkMode={darkMode} last={i === live.left.length - 1} />)}
        <div className={`block lg:hidden border-b pb-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}></div>
      </div>

      {/* ORTA: ziyaretçinin ülkesinin flaş haberi */}
      <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
        <article className="relative group space-y-3">
          <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
            <img
              src={hero.image || FALLBACK_IMG}
              alt={hero.title}
              style={focusStyle(hero)}
              referrerPolicy="no-referrer"
              className="w-full h-[340px] sm:h-[400px] object-cover group-hover:opacity-95 transition-opacity"
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          {hero.imageCredit && (
            <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{hero.imageCredit}</p>
          )}
          <div className="text-center space-y-3 pt-2 px-2">
            <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
              <Link href={articleHref(hero.slug)} className="after:content-[''] after:absolute after:inset-0">
                {hero.title}
              </Link>
            </h1>
            <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-300" : "text-black"}`}>
              {firstSentence(hero.summary)}
            </p>
            <div className="space-y-2">
              <Link href={categoryHref(hero.category)} className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-widest hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                {storyTag(hero)}
              </Link>
              <NewsDate iso={hero.publishedAt} darkMode={darkMode} className="text-center" />
            </div>
          </div>
        </article>
        <div className={`block lg:hidden border-b pb-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}></div>
      </div>

      {/* SAĞ: dünyadan 2 flaş magazin haberi */}
      <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l pl-0 lg:pl-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
        {live.right.map((s, i) => <LiveSideCard key={s.id} story={s} darkMode={darkMode} last={i === live.right.length - 1} />)}
      </div>
    </div>
  );
}

// Robotun haberi bir kutuya yerleşir; yeterli haber yoksa kalan kutularda örnek içerik kalır
const liveItem = (s: LiveStory) => ({
  id: s.id,
  articleId: s.slug,
  date: s.publishedAt,
  title: s.title,
  tag: storyTag(s),
  badge: storyTag(s),
  alt: s.title,
  img: s.image || FALLBACK_IMG,
  live: true,
});

// Dikey kutu: yatay haber fotoğrafı kesilmesin diye tamamı ortada, arkası aynı fotoğrafın bulanık hali
function PosterImg({ src, alt }: { src: string; alt: string; live?: boolean }) {
  // Görsel kutuyu tam doldurur; yüzler genelde üstte olduğu için odak biraz yukarıda
  return <img src={src} alt={alt} referrerPolicy="no-referrer" className="w-full h-full object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500" />;
}
function fill<T extends object>(live: LiveStory[] | undefined, samples: T[]): T[] {
  const l = (live || []).slice(0, samples.length);
  return samples.map((sample, i) => (l[i] ? ({ ...sample, ...liveItem(l[i]) } as T) : sample));
}

// Piyasa satırı: canlı veri varsa onu, yoksa eski değeri gösterir
function mkt(row: MarketRow | null | undefined, price: string, change: string, path: string) {
  if (!row) return { price, up: !change.startsWith('-'), change, path };
  const up = row.change >= 0;
  return { price: row.price, up, change: `${up ? '+' : ''}${row.change.toFixed(2)}%`, path: row.path || path };
}

export default function Home({ live, markets }: { live?: HomeLive; markets?: (MarketRow | null)[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const entScrollRef = useRef<HTMLDivElement>(null);
  const feedScrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);
  const [darkMode, setDarkMode] = useDarkMode(); // koyu mod tüm sayfalarda ortak
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimerRef = useRef<any>(null);
  const router = useRouter();
  const ui = useT();
  // Robotun topladığı Shorts videoları (yoksa örnek liste)
  const shortsList = live?.shorts.length
    ? live.shorts.map((v, i) => ({
        id: i + 1,
        date: v.date,
        title: v.title,
        img: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/shorts/${v.id}`,
        bg: SHORTS_BG[i % SHORTS_BG.length],
      }))
    : videoExplainers;
  const mk = [
    mkt(markets?.[0], '$67,432.12', '+2.36%', 'M0 25 L15 18 L30 22 L45 10 L60 15 L75 8 L90 12 L100 5'),
    mkt(markets?.[1], '$3,245.18', '+1.82%', 'M0 20 L15 22 L30 15 L45 18 L60 10 L75 14 L90 7 L100 9'),
    mkt(markets?.[2], '1.0824', '+0.21%', 'M0 22 L15 20 L30 25 L45 15 L60 19 L75 12 L90 16 L100 10'),
    mkt(markets?.[3], '2,345.60', '-0.48%', 'M0 10 L15 15 L30 12 L45 20 L60 16 L75 22 L90 18 L100 25'),
    mkt(markets?.[4], '82.31', '+0.73%', 'M0 24 L15 19 L30 21 L45 13 L60 17 L75 10 L90 14 L100 8'),
  ];
  // Poetry: her dilde o dilin klasik şiirleri
  const pageLang = useLocale();
  const poemSlugs = HOME_POEMS_BY_LANG[pageLang];
  const poemsForLang = poemSlugs
    ? homePoems.map((h, i) => ({ label: h.label, poem: (getPoem(poemSlugs[i]) as Poem) || h.poem }))
    : homePoems;
  const latestList = fill(live?.latest, latestMostRead).map((n, i) => ({ ...n, id: i + 1 }));
  // Alt bölümler: büyük kartlar önce dolar
  const sec = live?.sections;
  const entVerticals = fill(sec?.entertainment.slice(0, 3), entertainmentVerticals);
  const entList = fill(sec?.entertainment.slice(3), entertainmentList);
  const feedPosterList = fill(sec?.feed.slice(0, 3), feedPosters);
  const feedList = fill(sec?.feed.slice(3), feedItems);
  const lifeA = fill(sec?.lifestyle.slice(0, 4), lifestyleColA);
  const lifeB = fill(sec?.lifestyle.slice(4), lifestyleColB);
  const ecoList = fill(sec?.economy, economyList);
  const humanList = fill(sec?.human, humanStories);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (window.innerWidth < 640 || y < 30) {
        setScrollStage(0);
      } else if (y >= 30 && y < 100) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <div className={`min-h-screen font-sans selection:bg-red-600 selection:text-white transition-colors duration-300 ${darkMode ? "bg-[#0a0a0b] text-[#f3f1ee]" : "bg-white text-gray-900"}`}>
      
      {/* 1. ÜST SİYAH ŞERİT */}
      <div className={`w-full h-[3px] fixed top-0 left-0 z-50 ${darkMode ? "bg-[#0a0a0b]" : "bg-white"}`}></div>

      {/* 2. HEADER (world_page ile birebir aynı yerleşim, Games yok) */}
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
      {scrollStage === 2 ? <div className="h-[60px]" /> : <div className="h-px sm:h-6" />}

      <main className="max-w-7xl mx-auto px-4 pt-0 sm:pt-20 pb-16 space-y-12">

        {/* TOP NEWS GRID (robotun haberleri varsa onlar, yoksa örnek içerik) */}
        {live?.hero ? <LiveTopGrid live={live} darkMode={darkMode} /> : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <div className={`order-2 sm:order-1 lg:order-1 lg:col-span-3 space-y-6 lg:border-r pr-0 lg:pr-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
            <article className={`relative group space-y-2 pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
              <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80" alt="Parliament" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>Andrew Harnik / Getty</p>
              <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <Link href={articleHref("siding-with-putin-is-a-huge-mistake")} className="after:content-[''] after:absolute after:inset-0">
                  Siding With Putin Is a Huge Mistake
                </Link>
              </h2>
              <div className="pt-2 space-y-2">
                <Link href="/category/politics" className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-wider hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                  GEOPOLITICS
                </Link>
                <NewsDate iso="2026-11-19T10:15" darkMode={darkMode} />
              </div>
            </article>

            <article className={`relative group space-y-2 pb-6`}>
              <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Centrist" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <Link href={articleHref("mamdani-is-the-centrist-we-have-been-waiting-for")} className="after:content-[''] after:absolute after:inset-0">
                  Mamdani Is the Centrist We Have Been Waiting For
                </Link>
              </h2>
              <div className="pt-2 space-y-2">
                <Link href="/category/politics" className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-wider hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                  POLITICS ESSAY
                </Link>
                <NewsDate iso="2026-11-18T21:40" darkMode={darkMode} />
              </div>
            </article>

            <div className={`block lg:hidden border-b pb-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}></div>
          </div>

          {/* CENTER MAIN ARTICLE */}
          <div className="order-1 sm:order-2 lg:order-2 lg:col-span-6 space-y-6 lg:px-4 mt-0">
            <article className="relative group space-y-3">
              <div className={`overflow-hidden rounded-xs relative ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/17/Donald_Trump_%2853951823882%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original"
                  alt="Donald Trump and Vladimir Putin summit"
                  className="w-full h-[340px] sm:h-[400px] object-cover group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
              <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                Mikhail Metzel / Sputnik / Kremlin via Reuters
              </p>
              <div className="text-center space-y-3 pt-2 px-2">
                <h1 className={`text-[38px] font-normal leading-[1.12] group-hover:underline decoration-1 underline-offset-4 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                  <Link href={articleHref("america-is-now-an-ally-of-russia")} className="after:content-[''] after:absolute after:inset-0">
                    America Is Now an Ally of Russia
                  </Link>
                </h1>
                <p className={`text-[24px] leading-[32px] mx-auto max-w-[665px] font-normal not-italic text-center ${darkMode ? "text-neutral-300" : "text-black"}`}>
                  Donald Trump has abandoned the Western order.
                </p>
                <div className="space-y-2">
                  <Link href="/category/world" className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-widest hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                    WORLD AFFAIRS COVER STORY
                  </Link>
                  <NewsDate iso="2026-11-19T12:05" darkMode={darkMode} className="text-center" />
                </div>
              </div>
            </article>
            <div className={`block lg:hidden border-b pb-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}></div>
          </div>

          {/* RIGHT COLUMN */}
          <div className={`order-3 sm:order-3 lg:order-3 lg:col-span-3 space-y-6 lg:border-l pl-0 lg:pl-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
            <article className={`relative group space-y-2 pb-6 border-b ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
              <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Stephanie Hayes" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <p className={`text-[10px] font-sans tracking-wide ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>The Vexia Staff</p>
              <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <Link href={articleHref("like-yesteryear-but-better")} className="after:content-[''] after:absolute after:inset-0">
                  Like <span className="italic font-normal">Yesteryear</span>, but Better
                </Link>
              </h2>
              <div className="pt-2 space-y-2">
                <Link href="/category/art-culture" className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-wider hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                  CULTURE ESSAY
                </Link>
                <NewsDate iso="2026-11-19T09:30" darkMode={darkMode} />
              </div>
            </article>

            <article className={`relative group space-y-2 pb-6`}>
              <div className={`mb-2.5 overflow-hidden rounded-xs ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Philippe Lagasse" className="w-full h-44 object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <h2 className={`text-[24px] font-normal leading-[1.2] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <Link href={articleHref("decoupling-from-the-us-is-awkward")} className="after:content-[''] after:absolute after:inset-0">
                  Decoupling From the US Is Awkward
                </Link>
              </h2>
              <div className="pt-2 space-y-2">
                <Link href="/category/economy" className={`relative z-10 inline-block font-mono text-[13px] font-bold uppercase tracking-wider hover:text-red-600 ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>
                  GLOBAL ECONOMY
                </Link>
                <NewsDate iso="2026-11-18T17:20" darkMode={darkMode} />
              </div>
            </article>
          </div>

        </div>
        )}

        {/* SHORTS VIDEO SECTION */}
        <section className={`pt-8 border-t space-y-6 ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className="flex items-center space-x-2">
            <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
            <Link href={siteLinks.shorts} className={`text-2xl sm:text-3xl font-extrabold font-sans tracking-tight hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
              {ui.shortsVideo}
            </Link>
          </div>

          <div className="relative group">
            <button
              type="button"
              onClick={() => scroll(scrollRef, 'left')}
              className={`absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex items-center justify-center transition-all cursor-pointer ${darkMode ? "bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700" : "bg-white/90 hover:bg-white text-black border border-gray-200"}`}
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
              {shortsList.map((video, vIdx) => (
                <div 
                  key={video.id} 
                  onClick={() => setActiveIndex(vIdx)}
                  className={`flex-none w-[150px] h-[240px] sm:w-[240px] sm:h-[380px] relative rounded-lg overflow-hidden group/card cursor-pointer shadow-sm border ${darkMode ? "border-neutral-800" : "border-gray-200"} ${video.bg}`}
                >
                  <img 
                    src={video.img} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" 
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 space-y-1.5 sm:space-y-2 text-white font-sans">
                    <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-3">
                      {video.title}
                    </p>
                    <NewsDate iso={video.date} onDark />
                    <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/30 backdrop-blur-xs rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scroll(scrollRef, 'right')}
              className={`absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex items-center justify-center transition-all cursor-pointer ${darkMode ? "bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700" : "bg-white/90 hover:bg-white text-black border border-gray-200"}`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* ENTERTAINMENT SECTION */}
        <section className={`pt-10 pb-8 border-t font-serif ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className={`flex justify-between items-center pb-2 mb-6 border-b ${darkMode ? "border-neutral-700" : "border-black"}`}>
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <Link href="/category/entertainment" className={`text-xl font-bold font-sans tracking-tight uppercase hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <T k={"ENTERTAINMENT"} />
              </Link>
            </div>
            <Link href="/category/entertainment" className={`text-xs font-mono font-bold tracking-widest uppercase hover:text-red-600 ${darkMode ? "text-neutral-400" : "text-gray-800"}`}>
              <T k={"VIEW ALL"} /> &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className={`lg:col-span-6 border-b lg:border-b-0 lg:border-r pb-8 lg:pb-0 lg:pr-6 relative ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
              <div 
                ref={entScrollRef}
                className="flex lg:grid lg:grid-cols-3 space-x-3 lg:space-x-0 lg:gap-4 overflow-x-auto lg:overflow-visible scrollbar-none scroll-smooth pb-2 lg:pb-0"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {entVerticals.map((item) => (
                  <Link key={item.id} href={articleHref(item.articleId)} className="flex-none w-[150px] lg:w-auto space-y-3 group cursor-pointer block">
                    <div className={`overflow-hidden rounded-lg bg-neutral-900 border h-[240px] lg:h-[380px] shadow-xs ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                      <PosterImg src={item.img} alt={item.title} live={'live' in item} />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{item.badge}</span>
                      <h3 className={`text-xs lg:text-lg font-normal font-serif group-hover:underline leading-snug line-clamp-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                        {item.title}
                      </h3>
                      <NewsDate iso={item.date} darkMode={darkMode} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              {entList.map((item) => (
                <CompactCard key={item.articleId} item={item} darkMode={darkMode} />
              ))}
            </div>

          </div>
        </section>

        {/* THE FEED SECTION */}
        <section className={`pt-10 pb-8 border-t font-serif ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className={`flex justify-between items-center pb-2 mb-6 border-b ${darkMode ? "border-neutral-700" : "border-black"}`}>
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <Link href="/category/the-feed" className={`text-xl font-bold font-sans tracking-tight uppercase hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <T k={"THE FEED"} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              {feedList.map((item) => (
                <CompactCard key={item.id} item={item} darkMode={darkMode} />
              ))}
            </div>

            <div className={`lg:col-span-6 border-t lg:border-t-0 lg:border-l pt-8 lg:pt-0 lg:pl-6 relative ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
              <div 
                ref={feedScrollRef}
                className="flex lg:grid lg:grid-cols-3 space-x-3 lg:space-x-0 lg:gap-4 overflow-x-auto lg:overflow-visible scrollbar-none scroll-smooth pb-2 lg:pb-0"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {feedPosterList.map((item) => (
                  <Link key={item.id} className="flex-none w-[150px] lg:w-auto space-y-3 group cursor-pointer block" href={articleHref(item.articleId)}>
                    <div className={`overflow-hidden rounded-lg bg-neutral-900 border h-[240px] lg:h-[380px] shadow-xs ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                      <PosterImg src={item.img} alt={item.alt} live={'live' in item} />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{item.tag}</span>
                      <h3 className={`text-xs lg:text-lg font-normal font-serif group-hover:underline leading-snug line-clamp-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                        {item.title}
                      </h3>
                      <NewsDate iso={item.date} darkMode={darkMode} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* SPORTS SECTION (geçici olarak kapalı: geri açmak için dosyanın başındaki SHOW_SPORTS değerini true yap) */}
        {SHOW_SPORTS && (
        <section className={`pt-10 pb-8 border-t-2 font-serif ${darkMode ? "border-neutral-700" : "border-black"}`}>
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <a href="https://vexiasports.com" target="_blank" rel="noopener noreferrer" className={`text-2xl font-bold tracking-tight uppercase font-serif hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                SPORTS
              </a>
            </div>
            <a href="https://vexiasports.com" target="_blank" rel="noopener noreferrer" className={`text-xs font-mono font-bold uppercase tracking-widest hover:underline flex items-center space-x-1 ${darkMode ? "text-neutral-300" : "text-gray-900"}`}>
              <span>ALL SPORTS</span>
              <span>&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-8 items-stretch">
            
            <div className="flex flex-col space-y-4">
              
              <div className={`border rounded-none p-3 shadow-2xs ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-gray-300"}`}>
                <style>{`
                  @keyframes liveMarquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                  }
                  .live-marquee-track {
                    display: flex;
                    width: max-content;
                    animation: liveMarquee 30s linear infinite;
                  }
                  .live-marquee-wrap:hover .live-marquee-track {
                    animation-play-state: paused;
                  }
                  @media (prefers-reduced-motion: reduce) {
                    .live-marquee-track { animation: none; }
                  }
                `}</style>

                <div className={`flex items-center justify-between border-b pb-2 mb-3 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full inline-block animate-pulse"></span>
                    <span className={`text-[11px] font-bold uppercase tracking-wider font-mono ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>LIVE SCORES</span>
                  </div>
                  <a href="https://vexiasports.com" target="_blank" rel="noopener noreferrer" className={`text-[10px] font-mono font-bold ${darkMode ? "text-neutral-400 hover:text-white" : "text-gray-600 hover:text-black"}`}>All Matches &rarr;</a>
                </div>

                <div className="live-marquee-wrap overflow-hidden pb-1">
                  <div className="live-marquee-track">
                    {[...liveMatches, ...liveMatches].map((match, idx) => (
                      <div
                        key={`${match.id}-${idx}`}
                        aria-hidden={idx >= liveMatches.length}
                        className={`flex-none w-44 mr-3 border p-2 text-center rounded-xs ${darkMode ? "border-neutral-800 bg-neutral-950/50" : "border-gray-200 bg-gray-50/50"}`}
                      >
                        <p className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-1">{match.league}</p>
                        <div className="flex items-center justify-between px-1">
                          <div className="flex flex-col items-center space-y-1">
                            <img
                              src={match.home.logo}
                              alt={match.home.name}
                              className="w-5 h-5 object-contain"
                              onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                            />
                            <span className={`font-bold text-[8px] ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>{match.home.name}</span>
                          </div>
                          <span className={`px-2 py-0.5 border font-mono text-xs font-bold ${darkMode ? "bg-neutral-900 border-neutral-700 text-white" : "bg-white border-gray-300 text-gray-900"}`}>{match.score}</span>
                          <div className="flex flex-col items-center space-y-1">
                            <img
                              src={match.away.logo}
                              alt={match.away.name}
                              className="w-5 h-5 object-contain"
                              onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                            />
                            <span className={`font-bold text-[8px] ${darkMode ? "text-neutral-200" : "text-gray-900"}`}>{match.away.name}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-none border shadow-2xs flex-1 flex flex-col ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-gray-300"}`}>
                <div className={`flex items-center justify-between border-b pb-2 mb-2 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                  <div className="flex items-center space-x-2">
                    <img src="https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg" alt="Premier League" className="w-6 h-6 object-contain" />
                    <h3 className={`text-lg font-bold font-serif ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>Premier League</h3>
                  </div>
                  <a href="https://vexiasports.com" target="_blank" rel="noopener noreferrer" className={`text-[10px] font-mono font-bold uppercase ${darkMode ? "text-neutral-300 hover:text-white" : "text-gray-800 hover:text-black"}`}>FULL TABLE &rarr;</a>
                </div>

                <div className={`grid grid-cols-[28px_1fr_36px_48px_44px] items-center px-1 py-1 border-b text-[10px] uppercase font-mono ${darkMode ? "border-neutral-800 text-neutral-400" : "border-gray-300 text-gray-400"}`}>
                  <span>#</span>
                  <span>TEAM</span>
                  <span className="text-center">P</span>
                  <span className="text-center">GD</span>
                  <span className="text-right">PTS</span>
                </div>

                <div className={`flex-1 flex flex-col divide-y font-sans ${darkMode ? "divide-neutral-800" : "divide-gray-100"}`}>
                  {standings.map((team) => (
                    <div
                      key={team.pos}
                      className={`flex-1 min-h-[38px] grid grid-cols-[28px_1fr_36px_48px_44px] items-center px-1 ${darkMode ? "hover:bg-neutral-800/50" : "hover:bg-gray-50"}`}
                    >
                      <span className={`font-mono text-sm ${team.pos === 1 ? (darkMode ? "font-bold text-white" : "font-bold text-gray-900") : (darkMode ? "text-neutral-300" : "text-gray-900")}`}>{team.pos}</span>
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <img
                          src={team.logo}
                          alt={team.name}
                          className="w-6 h-6 object-contain flex-shrink-0"
                          onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                        />
                        <span className={`text-[15px] truncate ${team.pos === 1 ? (darkMode ? "font-bold text-white" : "font-bold text-gray-900") : (darkMode ? "text-neutral-200" : "text-gray-800")}`}>{team.name}</span>
                      </div>
                      <span className={`text-center font-mono text-sm ${darkMode ? "text-neutral-400" : "text-gray-700"}`}>{team.p}</span>
                      <span className={`text-center font-mono text-sm ${darkMode ? "text-neutral-400" : "text-gray-700"}`}>{team.gd}</span>
                      <span className={`text-right font-mono text-sm font-black ${darkMode ? "text-white" : "text-gray-900"}`}>{team.pts}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 font-sans content-between">
              {sportsNews.map((item) => (
                <a key={item.id} className="group block" href="https://vexiasports.com" target="_blank" rel="noopener noreferrer">
                  <div className="space-y-2.5">
                    <div className={`overflow-hidden rounded-none aspect-[16/9] ${darkMode ? "bg-neutral-900" : "bg-gray-100"}`}>
                      <img
                        src={item.img}
                        alt={item.alt}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">{item.tag}</span>
                      <h2 className={`text-[24px] font-normal leading-[1.18] group-hover:underline decoration-1 underline-offset-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                        {item.title}
                      </h2>
                      <NewsDate iso={item.date} darkMode={darkMode} className="pt-1" />
                    </div>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </section>
        )}

        {/* LIFESTYLE SECTION */}
        <section className={`pt-8 pb-8 border-t ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <Link href="/category/lifestyle" className={`text-xl font-bold font-sans tracking-tight uppercase hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <T k={"LIFESTYLE"} />
              </Link>
            </div>
            <Link href="/category/lifestyle" className={`text-xs font-mono font-bold tracking-widest uppercase hover:text-red-600 ${darkMode ? "text-neutral-400" : "text-gray-800"}`}>
              <T k={"EXPLORE LIFESTYLE"} /> &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-6">
              <Link href={articleHref("womens-outfit-autumn-tailoring")} className="space-y-2 sm:space-y-3 group cursor-pointer block">
                <div className={`overflow-hidden rounded-xs border h-[280px] sm:h-[420px] ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80" 
                    alt="Kadın Model Kombini" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  WOMEN&apos;S OUTFIT
                </span>
                <h3 className={`text-xs sm:text-2xl font-normal font-serif group-hover:underline leading-snug ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                  Autumn Tailoring and Oversized Outerwear Combinations
                </h3>
                <NewsDate iso="2026-11-19T08:10" darkMode={darkMode} />
              </Link>

              <Link href={articleHref("mens-outfit-modern-streetwear")} className="space-y-2 sm:space-y-3 group cursor-pointer block">
                <div className={`overflow-hidden rounded-xs border h-[280px] sm:h-[420px] ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                  <img 
                    src="https://images.splitshire.com/full/image_966ef3.jpg" 
                    alt="Siyahi Renkli Streetwear Kombin" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                  MEN&apos;S OUTFIT
                </span>
                <h3 className={`text-xs sm:text-2xl font-normal font-serif group-hover:underline leading-snug ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                  The Rise of Modern Streetwear Silhouettes in Urban Culture
                </h3>
                <NewsDate iso="2026-11-18T09:40" darkMode={darkMode} />
              </Link>
            </div>

            <div className={`lg:col-span-3 lg:border-l lg:border-r px-0 lg:px-4 flex flex-col justify-between divide-y ${darkMode ? "border-neutral-800 divide-neutral-800" : "border-gray-200 divide-gray-200"}`}>
              {lifeA.map((item) => (
                <Link key={item.id} className="group flex-1 flex items-center gap-4 py-3 first:pt-0 last:pb-0" href={articleHref(item.articleId)}>
                  <div className={`w-[45%] flex-shrink-0 overflow-hidden rounded-xs border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                    <img src={item.img} alt={item.alt} className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <h4 className={`text-[17px] font-normal font-serif group-hover:underline leading-snug line-clamp-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                    <span className="font-mono text-[10px] text-red-600 uppercase font-bold block">{item.tag}</span>
                    <NewsDate iso={item.date} darkMode={darkMode} />
                  </div>
                </Link>
              ))}
            </div>

            <div className={`lg:col-span-3 flex flex-col justify-between divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-200"}`}>
              {lifeB.map((item) => (
                <Link key={item.id} className="group flex-1 flex items-center gap-4 py-3 first:pt-0 last:pb-0" href={articleHref(item.articleId)}>
                  <div className={`w-[45%] flex-shrink-0 overflow-hidden rounded-xs border ${darkMode ? "bg-neutral-900 border-neutral-800" : "bg-gray-100 border-gray-200"}`}>
                    <img src={item.img} alt={item.alt} className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <h4 className={`text-[17px] font-normal font-serif group-hover:underline leading-snug line-clamp-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                      {item.title}
                    </h4>
                    <span className="font-mono text-[10px] text-red-600 uppercase font-bold block">{item.tag}</span>
                    <NewsDate iso={item.date} darkMode={darkMode} />
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* ECONOMY & MARKETS WIDGET */}
        <section className={`pt-10 pb-8 border-t font-serif ${darkMode ? "border-neutral-800" : "border-gray-300"}`}>
          <div className={`flex justify-between items-center pb-2 mb-6 border-b ${darkMode ? "border-neutral-700" : "border-black"}`}>
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <Link href="/category/economy" className={`text-xl font-bold font-sans tracking-tight uppercase hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                <T k={"ECONOMY & MARKETS"} />
              </Link>
            </div>
            <Link href="/category/economy" className={`text-xs font-mono font-bold tracking-widest uppercase hover:text-red-600 ${darkMode ? "text-neutral-400" : "text-gray-800"}`}>
              <T k={"All Markets"} /> &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className={`lg:col-span-6 border p-5 rounded-xs shadow-2xs space-y-4 ${darkMode ? "bg-neutral-900 border-neutral-800 text-[#f3f1ee]" : "bg-white border-gray-200 text-gray-900"}`}>
              <div className={`flex items-center justify-between border-b pb-3 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
                <div className={`flex items-center space-x-2 font-sans font-bold text-sm ${darkMode ? "text-white" : "text-gray-900"}`}>
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span><T k={"Markets"} /></span>
                </div>
                <div className={`flex space-x-3 font-mono text-[11px] font-semibold ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>
                  <span className={`border-b-2 border-red-600 pb-0.5 cursor-pointer ${darkMode ? "text-white" : "text-black"}`}><T k={"Currencies"} /></span>
                  <span className={`hover:opacity-100 cursor-pointer ${darkMode ? "hover:text-white" : "hover:text-black"}`}><T k={"Crypto"} /></span>
                  <span className={`hover:opacity-100 cursor-pointer ${darkMode ? "hover:text-white" : "hover:text-black"}`}><T k={"Forex"} /></span>
                  <span className={`hover:opacity-100 cursor-pointer ${darkMode ? "hover:text-white" : "hover:text-black"}`}><T k={"Commodities"} /></span>
                </div>
              </div>

              <div className="space-y-4 font-sans">
                <div className={`flex items-center justify-between py-2 border-b px-2 rounded-xs ${darkMode ? "border-neutral-800 hover:bg-neutral-800/50" : "border-gray-100 hover:bg-gray-50"}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xs font-mono">₿</div>
                    <div>
                      <h4 className={`font-bold text-sm leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>BTC</h4>
                      <p className={`text-[11px] ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>Bitcoin</p>
                    </div>
                  </div>
                  <div className={`text-right font-mono text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{mk[0].price}</div>
                  <div className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${mk[0].up ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"}`}>{mk[0].change}</div>
                  <div className="w-20 text-right">
                    <svg className={`w-20 h-6 inline-block ${mk[0].up ? "text-emerald-500" : "text-red-500"}`} fill="none" stroke="currentColor" viewBox="0 0 100 30">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mk[0].path} />
                    </svg>
                  </div>
                </div>

                <div className={`flex items-center justify-between py-2 border-b px-2 rounded-xs ${darkMode ? "border-neutral-800 hover:bg-neutral-800/50" : "border-gray-100 hover:bg-gray-50"}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold text-xs font-mono">Ξ</div>
                    <div>
                      <h4 className={`font-bold text-sm leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>ETH</h4>
                      <p className={`text-[11px] ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>Ethereum</p>
                    </div>
                  </div>
                  <div className={`text-right font-mono text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{mk[1].price}</div>
                  <div className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${mk[1].up ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"}`}>{mk[1].change}</div>
                  <div className="w-20 text-right">
                    <svg className={`w-20 h-6 inline-block ${mk[1].up ? "text-emerald-500" : "text-red-500"}`} fill="none" stroke="currentColor" viewBox="0 0 100 30">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mk[1].path} />
                    </svg>
                  </div>
                </div>

                <div className={`flex items-center justify-between py-2 border-b px-2 rounded-xs ${darkMode ? "border-neutral-800 hover:bg-neutral-800/50" : "border-gray-100 hover:bg-gray-50"}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-red-500/10 text-red-600 flex items-center justify-center font-bold text-xs font-mono">€</div>
                    <div>
                      <h4 className={`font-bold text-sm leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>EUR/USD</h4>
                      <p className={`text-[11px] ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>Euro / Dolar</p>
                    </div>
                  </div>
                  <div className={`text-right font-mono text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{mk[2].price}</div>
                  <div className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${mk[2].up ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"}`}>{mk[2].change}</div>
                  <div className="w-20 text-right">
                    <svg className={`w-20 h-6 inline-block ${mk[2].up ? "text-emerald-500" : "text-red-500"}`} fill="none" stroke="currentColor" viewBox="0 0 100 30">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mk[2].path} />
                    </svg>
                  </div>
                </div>

                <div className={`flex items-center justify-between py-2 border-b px-2 rounded-xs ${darkMode ? "border-neutral-800 hover:bg-neutral-800/50" : "border-gray-100 hover:bg-gray-50"}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-yellow-500/10 text-yellow-600 flex items-center justify-center font-bold text-xs font-mono">Au</div>
                    <div>
                      <h4 className={`font-bold text-sm leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>XAU/USD</h4>
                      <p className={`text-[11px] ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>GOLD / Dolar</p>
                    </div>
                  </div>
                  <div className={`text-right font-mono text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{mk[3].price}</div>
                  <div className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${mk[3].up ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"}`}>{mk[3].change}</div>
                  <div className="w-20 text-right">
                    <svg className={`w-20 h-6 inline-block ${mk[3].up ? "text-emerald-500" : "text-red-500"}`} fill="none" stroke="currentColor" viewBox="0 0 100 30">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mk[3].path} />
                    </svg>
                  </div>
                </div>

                <div className={`flex items-center justify-between py-2 px-2 rounded-xs ${darkMode ? "hover:bg-neutral-800/50" : "hover:bg-gray-50"}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs font-mono">OIL</div>
                    <div>
                      <h4 className={`font-bold text-sm leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>Brent Oil</h4>
                      <p className={`text-[11px] ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>Brent Oil</p>
                    </div>
                  </div>
                  <div className={`text-right font-mono text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{mk[4].price}</div>
                  <div className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${mk[4].up ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"}`}>{mk[4].change}</div>
                  <div className="w-20 text-right">
                    <svg className={`w-20 h-6 inline-block ${mk[4].up ? "text-emerald-500" : "text-red-500"}`} fill="none" stroke="currentColor" viewBox="0 0 100 30">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mk[4].path} />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              {ecoList.map((item) => (
                <CompactCard key={item.articleId} item={item} darkMode={darkMode} />
              ))}
            </div>

          </div>
        </section>

        {/* POETRY & HUMAN STORIES & 10'LÜ LATEST (MOST READ) SECTION */}
        <section className={`pt-10 pb-8 border-t-2 font-serif ${darkMode ? "border-neutral-700" : "border-black"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            <div className={`lg:col-span-3 space-y-6 border-b lg:border-b-0 lg:border-r pb-8 lg:pb-0 lg:pr-6 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
              <div className={`flex justify-between items-baseline border-b pb-2 ${darkMode ? "border-neutral-700" : "border-black"}`}>
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                  <Link href={POETRY_HREF} className={`text-2xl font-bold font-serif uppercase tracking-tight hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                    <T k={"POETRY"} />
                  </Link>
                </div>
                <Link href={POEMS_HREF} className={`text-[11px] font-mono font-bold uppercase tracking-wider hover:underline ${darkMode ? "text-neutral-400" : "text-gray-800"}`}>
                  <T k={"ALL POEMS"} />
                </Link>
              </div>

              <div className="space-y-4">
                {poemsForLang.map(({ label, poem }) => (
                  <Link
                    key={poem.slug}
                    href={poemHref(poem.slug)}
                    className={`group block p-5 border rounded-none space-y-3 transition-colors ${darkMode ? "bg-neutral-900 border-neutral-800 text-[#f3f1ee] hover:border-neutral-600" : "bg-[#f7f7f7] border-gray-200 text-gray-900 hover:border-gray-400"}`}
                  >
                    <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">
                      <T k={label} />
                    </span>
                    <h3 className={`text-xl font-serif italic font-normal leading-snug group-hover:text-red-600 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
                      &ldquo;{poem.title}&rdquo;
                    </h3>
                    <p className={`text-sm font-serif leading-relaxed italic border-l-2 pl-3 py-1 whitespace-pre-line line-clamp-4 ${darkMode ? "text-neutral-300 border-neutral-600" : "text-gray-800 border-gray-400"}`}>
                      {poem.lines}
                    </p>
                    <p className={`font-mono text-[10px] font-bold uppercase pt-1 ${darkMode ? "text-neutral-400" : "text-gray-900"}`}>
                      <T k={"BY"} /> {poem.poet}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className={`lg:col-span-6 space-y-6 border-b lg:border-b-0 lg:border-r pb-8 lg:pb-0 lg:px-4 ${darkMode ? "border-neutral-800" : "border-gray-200"}`}>
              <div className={`flex justify-between items-baseline border-b pb-2 ${darkMode ? "border-neutral-700" : "border-black"}`}>
                <div className="flex items-center space-x-2">
                  <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                  <Link href="/category/human-stories" className={`text-2xl font-bold font-serif uppercase tracking-tight hover:text-red-600 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                    <T k={"HUMAN STORIES"} />
                  </Link>
                </div>
                <Link href="/category/human-stories" className={`text-[11px] font-mono font-bold uppercase tracking-wider hover:underline ${darkMode ? "text-neutral-400" : "text-gray-800"}`}>
                  <T k={"See All"} />
                </Link>
              </div>

              <div className={`space-y-5 divide-y ${darkMode ? "divide-neutral-800" : "divide-gray-200"}`}>
                {humanList.map((story, idx) => (
                  <Link key={story.id} className={`block group ${idx === 0 ? "pt-0" : "pt-4"}`} href={articleHref(story.articleId)}>
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className={`col-span-5 overflow-hidden rounded-lg aspect-[16/10] relative shadow-sm border ${darkMode ? "border-neutral-800" : "border-gray-200"} ${story.bg}`}>
                        <img
                          src={story.img}
                          alt={story.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay"
                        />
                        <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
                        <span className="absolute top-2 left-2 bg-yellow-400 text-black text-[9px] font-black px-1.5 py-0.5 rounded-xs uppercase">
                          {story.badge}
                        </span>
                      </div>
                      <div className="col-span-7 space-y-1">
                        <h4 className={`text-lg font-normal font-serif group-hover:underline leading-snug line-clamp-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                          {story.title}
                        </h4>
                        <p className="font-mono text-[10px] uppercase font-bold pt-1 text-red-600">{story.badge}</p>
                        <NewsDate iso={story.date} darkMode={darkMode} className="pt-1" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* SAĞ SÜTUN: 10'lu LATEST (Most Read) */}
            <div className="lg:col-span-3 space-y-6 lg:pl-2">
              <div className="space-y-4">
                <div className={`flex justify-between items-baseline border-b pb-2 ${darkMode ? "border-neutral-700" : "border-black"}`}>
                  <div className="flex items-center space-x-2">
                    <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
                    <h2 className={`text-2xl font-bold font-serif uppercase tracking-tight ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>
                      <Link href={siteLinks.latest} className="hover:text-red-600 transition-colors">{ui.latest}</Link>
                    </h2>
                  </div>
                  <Link href={siteLinks.latest} className={`text-[11px] font-mono font-bold uppercase tracking-wider hover:underline ${darkMode ? "text-neutral-400" : "text-gray-800"}`}>
                    <T k={"Rankings"} />
                  </Link>
                </div>

                <div className={`space-y-4 divide-y font-serif ${darkMode ? "divide-neutral-800" : "divide-gray-200"}`}>
                  {latestList.map((news) => (
                    <Link
                      key={news.id}
                      href={articleHref(news.articleId)}
                      className={`group flex space-x-3 ${news.id === 1 ? "pt-0" : "pt-3"}`}
                    >
                      <span className="text-red-600 font-serif italic font-normal text-2xl">{news.id}</span>
                      <div>
                        <h4 className={`text-base font-normal group-hover:underline leading-tight line-clamp-3 ${darkMode ? "text-[#f3f1ee]" : "text-gray-900"}`}>{news.title}</h4>
                        <p className={`font-mono text-[9px] font-bold uppercase mt-0.5 ${darkMode ? "text-neutral-400" : "text-gray-500"}`}>{news.tag}</p>
                        <NewsDate iso={news.date} darkMode={darkMode} className="mt-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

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
          videos={shortsList}
          startIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}

    </div>
  );
}

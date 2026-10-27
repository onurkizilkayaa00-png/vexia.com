'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Video veritabanı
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

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; embedUrl: string } | null>(null);

  const [isHeaderCompact, setIsHeaderCompact] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsHeaderCompact(window.scrollY >= 100);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* HEADER: scroll ile küçülen sabit üst menü */}
      <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-black" />

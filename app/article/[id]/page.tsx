'use client';

import React, { useState, useEffect } from 'react';

// Haber Veritabanı
const articlesData: Record<string, {
  category: string;
  title: string;
  subtitle: string;
  author: string;
  authorBio: string;
  authorImg: string;
  date: string;
  source: string;
  img: string;
  content: string[];
}> = {
  "1": {
    category: "CULTURE",
    title: "How the Rabbit Revolution Went Too Far",
    subtitle: "The golden age of vibrators is not what it seems.",
    author: "SARAH NEPOLA",
    authorBio: "Sarah Nepola is a staff writer at The Vexia covering culture and modern society.",
    authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by Adam Maida / The Vexia",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1600&q=80",
    content: [
      "The landscape of modern wellness and intimate technology has shifted dramatically over the past decade. What began as niche innovation quickly blossomed into a multi-billion-dollar cultural phenomenon.",
      "As market saturation increased, so did the complexity of consumer expectations. Engineers and designers found themselves pushing boundaries not just in functionality, but in aesthetic and psychological integration.",
      "Yet, every revolution carries unintended consequences. When a product category moves from taboo to mainstream overnight, the regulatory frameworks and cultural norms often struggle to keep pace.",
      "Looking forward, the industry faces a reckoning. The challenge is no longer about disruption for its own sake, but about sustainable, ethical growth that respects consumer well-being above rapid commercial expansion."
    ]
  },
  "2": {
    category: "POLITICS",
    title: "America Has a Police Shortage",
    subtitle: "Many Americans have decided that their country has too many police officers.",
    author: "MALCOLM GLADWELL",
    authorBio: "Malcolm Gladwell is a contributing writer at The Vexia and author of several bestselling books.",
    authorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 22, 2026, 11 AM ET",
    source: "Bloomberg / Getty",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    content: [
      "For generations, the debate surrounding law enforcement recruitment and retention focused primarily on funding, training hours, and community outreach programs.",
      "Today, however, a more profound philosophical question looms over municipal governments nationwide: Are we deploying public safety resources effectively, or has the footprint of policing grown too large?",
      "In cities across the country, recruitment numbers continue to plunge, prompting departments to rethink patrol strategies and administrative duties.",
      "This shortage, while viewed by some as a crisis in civic order, is seen by others as a unique historic opportunity to restructure civil governance from the ground up."
    ]
  }
};

export default function ArticleDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);

  // Scroll stage hook
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 30) {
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

  // Varsayılan Makale
  const article = articlesData[id] || {
    category: "NATIONAL SECURITY",
    title: "The Man in the Middle of Trump's Deeply Conflicted Ukraine Policy",
    subtitle: "CIA Director John Ratcliffe leads an agency that is at war with Russia, even as Trump makes nice with Putin.",
    author: "Shane Harris",
    authorBio: "Shane Harris is a staff writer at The Vexia covering national security and intelligence. He can be reached on Signal at shaneharris.64.",
    authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    date: "OCTOBER 23, 2026, 7 AM ET",
    source: "Illustration by The Vexia*",
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1600&q=80",
    content: [
      "DONALD TRUMP AND VOLODYMYR ZELENSKY have never enjoyed a warm relationship, or even a stable one. But last week, it hit a new low. Trump called on the Ukrainian people to elect a new president, describing Zelensky as \"more difficult to deal with\" than Vladimir Putin. He accused Zelensky of prolonging Ukraine's war with Russia. \"He says he wants to settle, but he doesn't,\" Trump told Newsmax, without mentioning that it was Putin who started the war nearly five years ago. \"Zelensky is not a good guy for us to deal with.\"",
      "Behind the scenes, intelligence officials and national security advisors are attempting to navigate an unprecedented policy divide. While official posture remains committed to NATO frameworks, executive directives frequently challenge established intelligence assessments.",
      "The result is a national security apparatus operating on dual tracks: routine defense cooperation continues uninterrupted on paper, while high-level diplomatic channels signal potential retreats from long-standing European commitments.",
      "As military analysts evaluate the winter readiness of frontline forces, political observers in Washington and European capitals remain glued to every shift in administration rhetoric, wondering whether the foundation of post-WWII security can survive another season of turbulence."
    ]
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased relative overflow-x-hidden">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      {/* ÜST SİYAH ŞER

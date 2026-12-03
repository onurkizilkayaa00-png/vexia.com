// Haber verileri + adres/bölüm yardımcıları.
// Hem sunucu (app/article/[id]/page.tsx: Google başlığı, açıklama, şema) hem de tasarım (ArticleDetail.tsx) bunu kullanır.
// Bu dosya: app/_components/articleData.ts
// Yeni haber eklemek için articlesData'ya kayıt, yayın tarihi ve bölümü için ARTICLE_META'ya satır ekle.

import { categories } from '@/app/[lang]/category/[slug]/categoryData';

export type ArticleRecord = {
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  author: string;
  authorBio: string;
  authorImg: string;
  date: string;
  source: string;
  img: string;
  content: string[];
};

export const articlesData: Record<string, ArticleRecord> = {
  "1": {
    category: "CULTURE",
    title: "How the Rabbit Revolution Went Too Far",
    subtitle: "The golden age of vibrators is not what it seems.",
    summary:
      "Rapid commercialization and viral marketing reshaped intimate wellness while raising urgent questions around product design, data privacy, and regulatory oversight as mainstream brands expanded aggressively into everyday retail and digital advertising.",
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
    summary:
      "Declining recruitment numbers and shifting public attitudes are forcing municipal leaders to re-examine patrol priorities, public safety budgets, and the everyday role of policing across major cities facing persistent staffing gaps.",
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
  },
  "america-is-now-an-ally-of-russia": {
    category: "WORLD AFFAIRS COVER STORY",
    title: "America Is Now an Ally of Russia",
    subtitle: "Donald Trump has abandoned the Western order.",
    summary:
      "Shifting diplomatic tone and sharp public exchanges over Ukraine mark a consequential break from decades of transatlantic security alignment, raising urgent questions for European allies and intelligence officials navigating mixed signals from Washington.",
    author: "Shane Harris",
    authorBio: "Shane Harris is a staff writer at The Vexia covering national security and intelligence.",
    authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    date: "NOVEMBER 19, 2026, 12:05 PM ET",
    source: "Mikhail Metzel / Sputnik / Kremlin via Reuters",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/17/Donald_Trump_%2853951823882%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original",
    content: [
      "DONALD TRUMP AND VOLODYMYR ZELENSKY have never enjoyed a warm relationship, or even a stable one. But last week, it hit a new low. Trump called on the Ukrainian people to elect a new president, describing Zelensky as “more difficult to deal with” than Vladimir Putin. He accused Zelensky of prolonging Ukraine’s war with Russia. “He says he wants to settle, but he doesn’t,” Trump told Newsmax, without mentioning that it was Putin who started the war nearly five years ago. “Zelensky is not a good guy for us to deal with.”",
      "Finally, at a press conference this afternoon, he broke character. The exchange drew immediate scrutiny from allies across Europe who have long treated postwar security commitments as a shared baseline rather than a transactional negotiation.",
      "Behind the scenes, intelligence officials and national security advisors are attempting to navigate an unprecedented policy divide. While official posture remains committed to NATO frameworks, executive directives frequently challenge established intelligence assessments.",
      "The result is a national security apparatus operating on dual tracks: routine defense cooperation continues uninterrupted on paper, while high-level diplomatic channels signal potential retreats from long-standing European commitments."
    ]
  }
};

export const fallbackArticle: ArticleRecord = {
  category: "NATIONAL SECURITY",
  title: "The Man in the Middle of Trump’s Deeply Conflicted Ukraine Policy",
  subtitle: "CIA Director John Ratcliffe leads an agency that’s at war with Russia, even as Trump makes nice with Putin.",
  summary:
    "Intelligence priorities and public diplomatic posture pull in opposite directions as negotiations over European security intensify, leaving senior officials to reconcile conflicting signals between Washington, Kyiv, Moscow, and allied capitals.",
  author: "Shane Harris",
  authorBio: "Shane Harris is a staff writer at The Vexia covering national security and intelligence.",
  authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  date: "OCTOBER 23, 2026, 7 AM ET",
  source: "Illustration by The Vexia*",
  img: "https://upload.wikimedia.org/wikipedia/commons/1/17/Donald_Trump_%2853951823882%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=imageinfo&utm_content=original",
  content: [
    "DONALD TRUMP AND VOLODYMYR ZELENSKY have never enjoyed a warm relationship, or even a stable one. But last week, it hit a new low. Trump called on the Ukrainian people to elect a new president, describing Zelensky as “more difficult to deal with” than Vladimir Putin. He accused Zelensky of prolonging Ukraine’s war with Russia. “He says he wants to settle, but he doesn’t,” Trump told Newsmax, without mentioning that it was Putin who started the war nearly five years ago. “Zelensky is not a good guy for us to deal with.”",
    "Finally, at a press conference this afternoon, he broke character. Asked directly about policy contradictions, officials faced sharp questions over how public diplomacy aligns with ongoing security commitments.",
    "Behind the scenes, intelligence officials and national security advisors are attempting to navigate an unprecedented policy divide. While official posture remains committed to NATO frameworks, executive directives frequently challenge established intelligence assessments.",
    "As military analysts evaluate the winter readiness of frontline forces, political observers in Washington and European capitals remain glued to every shift in administration rhetoric, wondering whether the foundation of post-WWII security can survive another season of turbulence."
  ]
};

// Yayın tarihi (ISO) ve bölüm (kategori adresi) — Google için
export const ARTICLE_META: Record<string, { published?: string; section?: string }> = {
  '1': { published: '2026-10-23T07:00:00-04:00', section: 'art-culture' },
  '2': { published: '2026-10-22T11:00:00-04:00', section: 'politics' },
  'america-is-now-an-ally-of-russia': { published: '2026-11-19T12:05:00-05:00', section: 'world' },
};

// "siding-with-putin-is-a-huge-mistake" -> "Siding With Putin Is A Huge Mistake"
export function titleFromSlug(id: string) {
  return id
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

// Adrese karşılık gelen haber. known=false ise henüz içeriği girilmemiş, yedek metin gösterilir.
export function resolveArticle(id: string): { article: ArticleRecord; known: boolean } {
  const rec = articlesData[id];
  if (rec) return { article: rec, known: true };
  return {
    article: {
      ...fallbackArticle,
      ...(id && id !== 'america-is-now-an-ally-of-russia' ? { title: titleFromSlug(id) || fallbackArticle.title } : {}),
    },
    known: false,
  };
}

// Haber adresinin başındaki kısaltmalar -> kategori (ör. "eco-..." -> Economy)
const PREFIX_TO_SLUG: Record<string, string> = {
  eco: 'economy',
  ent: 'entertainment',
  human: 'human-stories',
  feed: 'the-feed',
  culture: 'art-culture',
  media: 'art-culture',
  geo: 'world',
  security: 'world',
  society: 'human-stories',
  style: 'lifestyle',
};

const INTERNAL_CATEGORIES = categories.filter((c) => c.href.startsWith('/'));

// Breadcrumb için haberin bölümü: { label: "World", href: "/category/world" }
export function sectionFor(id: string): { label: string; href: string } {
  const bySlug = (slug?: string) => INTERNAL_CATEGORIES.find((c) => c.href.split('/').pop() === slug);
  const meta = ARTICLE_META[id]?.section;
  const fromMeta = bySlug(meta);
  if (fromMeta) return { label: fromMeta.label, href: fromMeta.href };
  // "tech-...", "art-culture-..." gibi kategori adıyla başlayan adresler
  const direct = INTERNAL_CATEGORIES
    .map((c) => ({ c, slug: c.href.split('/').pop() || '' }))
    .sort((x, y) => y.slug.length - x.slug.length)
    .find(({ slug }) => slug && id.startsWith(slug + '-'));
  if (direct) return { label: direct.c.label, href: direct.c.href };
  const prefix = id.split('-')[0];
  const fromPrefix = bySlug(PREFIX_TO_SLUG[prefix]);
  if (fromPrefix) return { label: fromPrefix.label, href: fromPrefix.href };
  return { label: 'Latest', href: '/category/latest' };
}

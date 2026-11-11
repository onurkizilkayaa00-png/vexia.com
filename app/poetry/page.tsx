import React from "react";
import Link from "next/link";
import { Feather, BookOpen, Quote, Sparkles, Compass } from "lucide-react";

const POETRY_DATA = {
  featured: {
    id: "p1",
    slug: "the-wild-swans-at-coole",
    title: "The Wild Swans at Coole",
    poet: "W. B. Yeats",
    era: "20th Century",
    stanza: "The trees are in their autumn beauty,\nThe woodland paths are dry,\nUnder the October twilight the water\nMirrors a still sky...",
    readTime: "3 min read",
  },
  gridPoems: [
    {
      id: "p2",
      slug: "tonight-i-can-write",
      title: "Tonight I Can Write the Saddest Lines",
      poet: "Pablo Neruda",
      theme: "Melancholy",
      variant: "classic", // Tipografik klasik kart
      lines: "Tonight I can write the saddest lines.\nWrite, for example: 'The night is starry\nand the blue wind shakes the window...'",
    },
    {
      id: "p3",
      slug: "wild-geese",
      title: "Wild Geese",
      poet: "Mary Oliver",
      theme: "Nature & Self",
      variant: "quote", // Büyük alıntı odaklı kart
      lines: "You do not have to be good.\nYou do not have to walk on your knees\nfor a hundred miles through the desert...",
    },
    {
      id: "p4",
      slug: "hope-is-the-thing-with-feathers",
      title: "Hope is the thing with feathers",
      poet: "Emily Dickinson",
      theme: "Hope & Soul",
      variant: "minimal", // Koyu/minimal çizgi kartı
      lines: "Hope is the thing with feathers\nThat perches in the soul,\nAnd sings the tune without the words...",
    },
  ],
  sidebarList: [
    { title: "Do Not Go Gentle Into That Good Night", poet: "Dylan Thomas", year: "1951" },
    { title: "The Love Song of J. Alfred Prufrock", poet: "T. S. Eliot", year: "1915" },
    { title: "Ozymandias", poet: "Percy Bysshe Shelley", year: "1818" },
    { title: "Phenomenal Woman", poet: "Maya Angelou", year: "1978" },
  ]
};

export const metadata = {
  title: "Poetry & Verse | The Vexia",
  description: "Words that stay. A curated collection of classic and contemporary poetry.",
};

export default function PoetryCategoryPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-serif pb-20">
      
      {/* Şiir Kategori Header - Tipografik Minimalist */}
      <header className="border-b border-neutral-800 bg-neutral-950 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-sans tracking-widest uppercase text-red-500 mb-3">
            <Feather className="w-4 h-4" />
            <span>Words That Stay</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-light tracking-tight text-neutral-50 leading-tight">
            Poetry for a <span className="italic font-normal text-neutral-300">kinder world.</span>
          </h1>
          <p className="mt-4 text-neutral-400 font-sans text-sm sm:text-base max-w-xl font-light">
            Read. Reflect. Feel. A text-first sanctuary for timeless verses, contemporary voices, and lyrical thoughts.
          </p>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* SECTION 1: Featured Poem (Tam Genişlik / Asimetrik Widget) */}
        <section className="mb-14">
          <div className="bg-neutral-900/40 border-l-4 border-red-600 border-y border-r border-neutral-800 p-8 sm:p-10 rounded-r-2xl hover:border-neutral-700 transition-all">
            <div className="flex items-center justify-between font-sans text-xs text-neutral-500 uppercase tracking-wider mb-4">
              <span className="text-red-500 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Poem of the Month
              </span>
              <span>{POETRY_DATA.featured.poet}</span>
            </div>

            <Link href={`/poetry/${POETRY_DATA.featured.slug}`}>
              <h2 className="text-3xl sm:text-4xl font-normal text-neutral-100 hover:text-red-400 transition-colors mb-6 italic">
                “{POETRY_DATA.featured.title}”
              </h2>
            </Link>

            <blockquote className="text-neutral-300 text-lg sm:text-xl font-light italic leading-relaxed whitespace-pre-line border-l border-neutral-700 pl-6 my-6">
              {POETRY_DATA.featured.stanza}
            </blockquote>

            <div className="flex items-center justify-between font-sans text-xs text-neutral-400 pt-4 border-t border-neutral-800/60 mt-6">
              <span>By <strong className="text-neutral-200 font-medium">{POETRY_DATA.featured.poet}</strong></span>
              <span>{POETRY_DATA.featured.readTime}</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: 3-Column Varyasyonlu Grid Layout */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-neutral-800 font-sans">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-red-500" /> Featured Verses
            </h3>
            <span className="text-xs text-neutral-500">Showing 3 Column Grid</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* WIDGET 1: Klasik Kart Formatı */}
            <article className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-6 flex flex-col justify-between hover:border-neutral-700 transition-all">
              <div>
                <div className="font-sans text-[11px] uppercase tracking-widest text-neutral-500 mb-3">
                  {POETRY_DATA.gridPoems[0].poet}
                </div>
                <Link href={`/poetry/${POETRY_DATA.gridPoems[0].slug}`}>
                  <h4 className="text-2xl font-normal text-white hover:text-red-400 transition-colors italic leading-snug mb-4">
                    “{POETRY_DATA.gridPoems[0].title}”
                  </h4>
                </Link>
                <div className="text-neutral-400 text-sm italic font-light leading-relaxed border-l-2 border-red-900/60 pl-4 py-1 whitespace-pre-line">
                  {POETRY_DATA.gridPoems[0].lines}
                </div>
              </div>
              <div className="font-sans text-xs text-neutral-500 uppercase tracking-wider pt-6 mt-6 border-t border-neutral-800/50">
                BY {POETRY_DATA.gridPoems[0].poet}
              </div>
            </article>

            {/* WIDGET 2: İkonlu & Tipografik Odak Kartı */}
            <article className="bg-neutral-900/80 border border-neutral-700/60 rounded-xl p-6 flex flex-col justify-between shadow-lg relative overflow-hidden">
              <Quote className="absolute -top-2 -right-2 w-24 h-24 text-neutral-800/40 pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-block font-sans text-[10px] uppercase font-bold tracking-widest text-red-400 bg-red-950/40 px-2 py-0.5 rounded border border-red-900/50 mb-3">
                  {POETRY_DATA.gridPoems[1].theme}
                </span>
                <Link href={`/poetry/${POETRY_DATA.gridPoems[1].slug}`}>
                  <h4 className="text-2xl font-normal text-neutral-100 hover:text-red-300 transition-colors leading-snug mb-4">
                    “{POETRY_DATA.gridPoems[1].title}”
                  </h4>
                </Link>
                <p className="text-neutral-300 text-base italic leading-relaxed whitespace-pre-line font-normal">
                  {POETRY_DATA.gridPoems[1].lines}
                </p>
              </div>
              <div className="font-sans text-xs text-neutral-400 pt-6 mt-6 border-t border-neutral-800 relative z-10">
                BY <strong className="text-neutral-200">{POETRY_DATA.gridPoems[1].poet}</strong>
              </div>
            </article>

            {/* WIDGET 3: Minimal Çizgili & Şeffaf Kart */}
            <article className="bg-transparent border border-dashed border-neutral-800 rounded-xl p-6 flex flex-col justify-between hover:border-neutral-600 transition-all">
              <div>
                <div className="font-sans text-[11px] uppercase tracking-widest text-neutral-500 mb-3">
                  {POETRY_DATA.gridPoems[2].theme}
                </div>
                <Link href={`/poetry/${POETRY_DATA.gridPoems[2].slug}`}>
                  <h4 className="text-2xl font-normal text-neutral-200 hover:text-red-400 transition-colors italic leading-snug mb-4">
                    “{POETRY_DATA.gridPoems[2].title}”
                  </h4>
                </Link>
                <p className="text-neutral-400 text-sm italic font-light leading-relaxed whitespace-pre-line">
                  {POETRY_DATA.gridPoems[2].lines}
                </p>
              </div>
              <div className="font-sans text-xs text-neutral-500 uppercase tracking-wider pt-6 mt-6 border-t border-neutral-800">
                BY {POETRY_DATA.gridPoems[2].poet}
              </div>
            </article>

          </div>
        </section>

        {/* SECTION 3: Şair Odaklı Liste Widget'ı (Alternatif Yapı) */}
        <section className="bg-neutral-900/20 border border-neutral-800 rounded-2xl p-8">
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-neutral-400 mb-6">
            <Compass className="w-4 h-4 text-red-500" />
            <span>Essential Reading Archive</span>
          </div>

          <div className="divide-y divide-neutral-800/80">
            {POETRY_DATA.sidebarList.map((item, index) => (
              <div key={index} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group cursor-pointer">
                <h5 className="text-lg text-neutral-200 group-hover:text-red-400 transition-colors italic">
                  {item.title}
                </h5>
                <div className="font-sans text-xs text-neutral-500 flex items-center gap-4">
                  <span>{item.poet}</span>
                  <span>•</span>
                  <span>{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

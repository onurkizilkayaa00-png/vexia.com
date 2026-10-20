import React from 'react';

const bottomArticles = [
  {
    id: 1,
    bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80",
    alt: "Rabbit",
    source: "Illustration by Adam Maida / The Atlantic",
    title: "How the Rabbit Revolution Went Too Far",
    desc: "The golden age of vibrators is not what it seems.",
    borderClass: ""
  },
  {
    id: 2,
    bg: "bg-gradient-to-b from-red-800/80 via-rose-900/70 to-red-950/85 hover:from-red-900/90 hover:to-rose-950/90",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    alt: "People working",
    source: "Bloomberg / Getty Images",
    title: "America Has a Police Shortage",
    desc: "Many Americans have decided that their country has too many police officers.",
    borderClass: ""
  },
  {
    id: 3,
    bg: "bg-gradient-to-b from-orange-500/80 via-orange-600/70 to-red-600/80 hover:from-orange-600/90 hover:to-red-700/90",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    alt: "Discussion",
    source: "The New York Times",
    title: "Are We Too Political?",
    desc: "Long careers spent covering politicians have taught David Brooks the importance.",
    borderClass: ""
  },
  {
    id: 4,
    bg: "bg-gradient-to-b from-amber-400/80 via-yellow-500/70 to-amber-600/80 hover:from-amber-500/90 hover:to-yellow-600/90",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    alt: "Retro computer",
    source: "Reuters / TechCrunch",
    title: "Theranos-Style Fraud Has Become the Norm",
    desc: "Elizabeth Holmes was ahead of her time.",
    borderClass: ""
  },
  {
    id: 5,
    bg: "bg-gradient-to-b from-blue-600/80 via-indigo-700/70 to-slate-800/80 hover:from-blue-700/90 hover:to-indigo-900/90",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    alt: "Architecture",
    source: "Architectural Digest",
    title: "The New Urban Architecture Wave",
    desc: "How modern skyscrapers are reshaping cityscapes around the globe.",
    borderClass: ""
  },
  {
    id: 6,
    bg: "bg-gradient-to-b from-fuchsia-500/80 via-purple-500/70 to-pink-600/80 hover:from-fuchsia-600/90 hover:to-purple-600/90",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    alt: "Global network",
    source: "Wired Magazine",
    title: "Quantum Computing Shifts Ahead",
    desc: "Researchers achieve unexpected breakthroughs in qubit stability.",
    borderClass: ""
  },
  {
    id: 7,
    bg: "bg-gradient-to-b from-yellow-500/80 via-amber-500/70 to-orange-500/80 hover:from-yellow-600/90 hover:to-orange-600/90",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    alt: "Developer working",
    source: "MIT Technology Review",
    title: "The Quiet Rise of Open Source AI",
    desc: "Community-driven models are challenging tech monopolies.",
    borderClass: ""
  },
  {
    id: 8,
    bg: "bg-gradient-to-b from-emerald-600/80 via-teal-600/70 to-green-700/80 hover:from-emerald-700/90 hover:to-green-800/90",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    alt: "Corporate executive",
    source: "Financial Times",
    title: "Rethinking Corporate Leadership",
    desc: "Why empathy is becoming the most valued trait in modern boardrooms.",
    borderClass: ""
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased">
      <header className="w-full bg-white pt-6 pb-8">
        <div className="w-full px-4 sm:px-8 relative">
          {/* Header soluk kırmızı/bordo ince çizgiler ve ortada minik V logosu */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none flex items-center">
            <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-red-600/80 to-red-600"></div>
            <div className="px-3 flex items-center justify-center bg-white">
              <span className="text-red-600 font-bold text-xs">V</span>
            </div>
            <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-red-600/80 to-red-600"></div>
          </div>

          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            <div className="flex items-center justify-start">
              <nav className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors">Crypto</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors">Economy</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors">Sport</a>
              </nav>
            </div>
            <div className="flex justify-center">
              <div className="bg-white px-8 py-2">
                <a href="/" className="block">
                  <span className="font-sans font-black text-4xl sm:text-5xl tracking-tighter text-gray-900">THE VEXIA</span>
                </a>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <nav className="flex items-center space-x-6 bg-white pl-6 py-2 font-sans -translate-y-12">
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors">Gaming</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors">Lifestyle</a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-2 pb-16 space-y-12">
        {/* Üst Üçlü Bölüm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sol Kolon */}
          <div className="lg:col-span-3 space-y-4 border-r border-gray-200 pr-0 lg:pr-6">
            <article className="space-y-2">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Reuters / Getty Images</p>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Siding With Putin Is a Huge Mistake</h2>
            </article>
          </div>

          {/* Orta Ana Görsel ve Manşet */}
          <div className="lg:col-span-6 space-y-6">
            <article className="space-y-4">
              <div className="relative w-full h-[400px] overflow-hidden bg-gray-900 rounded-sm">
                <img 
                  src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80" 
                  alt="Trump and Putin" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.6)] pointer-events-none"></div>
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Mikhail Metzel / Sputnik / Kremlin via Reuters</p>
              <h1 className="text-[38px] font-bold leading-tight text-gray-900 font-serif">
                America Is Now an Ally of Russia
              </h1>
              <p className="text-gray-600 text-sm font-sans">
                Donald Trump has abandoned the Western order.
              </p>
            </article>

            {/* Orta Haber ile Alt Yatay Haber Arasındaki Çizgi ve V Logosu */}
            <div className="relative py-4">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center">
                <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-red-600/80 to-red-600"></div>
                <div className="px-3 flex items-center justify-center bg-white">
                  <span className="text-red-600 font-bold text-xs">V</span>
                </div>
                <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-red-600/80 to-red-600"></div>
              </div>
            </div>

            {/* Orta Görselin Altına Eklenen Yatay Haber */}
            <article className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <div className="sm:col-span-5 h-40 overflow-hidden relative bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80" 
                  alt="Cargo Ship" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="sm:col-span-7 space-y-2">
                <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-widest">ECONOMY</p>
                <h3 className="text-[20px] font-bold text-gray-900 group-hover:underline leading-snug">
                  Global Trade Faces New Uncertainty as Tariffs Return
                </h3>
                <p className="text-[13px] text-gray-600 leading-normal">
                  Rising trade tensions are once again shaking markets worldwide.
                </p>
                <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Bloomberg / Financial Times</p>
              </div>
            </article>
          </div>

          {/* Sağ Kolon */}
          <div className="lg:col-span-3 space-y-8 border-l border-gray-200 pl-0 lg:pl-6">
            <article className="space-y-2 pb-6 border-b border-gray-200">
              <div className="h-44 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Hayes" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">The Atlantic Staff</p>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Like Yesteryear, but Better</h2>
            </article>

            <article className="space-y-2">
              <div className="h-44 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Decoupling" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Reuters / Associated Press</p>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Decoupling From the US Is Awkward</h2>
            </article>
          </div>
        </div>

        {/* Alttaki 8'li Kart Grid Bölümü */}
        <section className="pt-8 border-t border-gray-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomArticles.map((item) => (
              <article key={item.id} className="space-y-3 cursor-pointer group">
                <div className={`relative h-44 overflow-hidden ${item.bg} transition-all duration-300 rounded-xs`}>
                  <img 
                    src={item.img} 
                    alt={item.alt} 
                    className="w-full h-full object-cover opacity-60 mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)] pointer-events-none"></div>
                </div>
                <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">{item.source}</p>
                <h3 className="text-[18px] font-bold text-gray-900 group-hover:underline leading-snug">{item.title}</h3>
                <p className="text-[14px] text-gray-600 leading-normal">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

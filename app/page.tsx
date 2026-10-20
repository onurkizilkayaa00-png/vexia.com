import React from 'react';

const bottomArticles = [
  {
    id: 1,
    gradient: "bg-gradient-to-b from-purple-600/70 via-pink-500/60 to-rose-500/70 hover:from-purple-700/80 hover:to-rose-600/80",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80",
    alt: "Rabbit",
    title: "How the Rabbit Revolution Went Too Far",
    desc: "The golden age of vibrators is not what it seems.",
    author: "SARAH NEPOLA"
  },
  {
    id: 2,
    gradient: "bg-gradient-to-b from-teal-700/70 via-emerald-600/60 to-green-600/70 hover:from-teal-800/80 hover:to-green-700/80",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    alt: "People working",
    title: "America Has a Police Shortage",
    desc: "Many Americans have decided that their country has too many police officers.",
    author: "MALCOLM GLADWELL"
  },
  {
    id: 3,
    gradient: "bg-gradient-to-b from-indigo-700/70 via-purple-600/60 to-pink-600/70 hover:from-indigo-800/80 hover:to-pink-700/80",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    alt: "Discussion",
    title: "Are We Too Political?",
    desc: "Long careers spent covering politicians have taught David Brooks the importance.",
    author: "DAVID BROOKS"
  },
  {
    id: 4,
    gradient: "bg-gradient-to-b from-amber-500/70 via-amber-600/60 to-orange-600/70 hover:from-amber-600/80 hover:to-orange-700/80",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    alt: "Retro computer",
    title: "Theranos-Style Fraud Has Become the Norm",
    desc: "Elizabeth Holmes was ahead of her time.",
    author: "IDREES KAHLOON"
  },
  {
    id: 5,
    gradient: "bg-gradient-to-b from-orange-500/70 via-rose-500/60 to-red-600/70 hover:from-orange-600/80 hover:to-red-700/80",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    alt: "Architecture",
    title: "The New Urban Architecture Wave",
    desc: "How modern skyscrapers are reshaping cityscapes around the globe.",
    author: "ELENA ROSTOVA"
  },
  {
    id: 6,
    gradient: "bg-gradient-to-b from-blue-600/70 via-indigo-600/60 to-slate-700/70 hover:from-blue-700/80 hover:to-slate-800/80",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    alt: "Global network",
    title: "Quantum Computing Shifts Ahead",
    desc: "Researchers achieve unexpected breakthroughs in qubit stability.",
    author: "ARTHUR PENDLETON"
  },
  {
    id: 7,
    gradient: "bg-gradient-to-b from-fuchsia-700/70 via-purple-600/60 to-rose-700/70 hover:from-fuchsia-800/80 hover:to-rose-800/80",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    alt: "Developer working",
    title: "The Quiet Rise of Open Source AI",
    desc: "Community-driven models are challenging tech monopolies.",
    author: "MARCUS VANCE"
  },
  {
    id: 8,
    gradient: "bg-gradient-to-b from-teal-600/70 via-cyan-600/60 to-blue-700/70 hover:from-teal-700/80 hover:to-blue-800/80",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    alt: "Corporate executive",
    title: "Rethinking Corporate Leadership",
    desc: "Why empathy is becoming the most valued trait in modern boardrooms.",
    author: "CLARA MONTGOMERY"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased">
      <header className="w-full bg-white pt-6 pb-8">
        <div className="w-full px-4 sm:px-8 relative">
          {/* Header soluk kırmızı/bordo ince çizgiler ve ortada minik kırmızı V logosu */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none flex items-center">
            <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-red-600/80 to-red-600"></div>
            <div className="px-3 flex items-center justify-center bg-white">
              <svg className="w-4 h-4 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2zm0 4l7.5 15h-15L12 6z"/>
              </svg>
            </div>
            <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-red-600/80 to-red-600"></div>
          </div>

          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            {/* Sol Kısım: Kategoriler */}
            <div className="flex items-center justify-start">
              <nav className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors uppercase">Crypto</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors uppercase">Economy</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors uppercase">Sport</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors uppercase">Gaming</a>
                <a href="#" className="text-[13px] font-normal tracking-wide text-gray-900 hover:text-red-600 transition-colors uppercase">Lifestyle</a>
              </nav>
            </div>
            {/* Orta Kısım: Logo */}
            <div className="flex justify-center">
              <div className="bg-white px-8 py-2 text-center">
                <a href="/" className="inline-block">
                  <div className="flex justify-center mb-1">
                    <svg className="w-8 h-8 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 22h20L12 2zm0 4l7.5 15h-15L12 6z"/>
                    </svg>
                  </div>
                  <span className="font-sans font-black text-4xl sm:text-5xl tracking-tighter text-gray-900 block">THE VEXIA</span>
                </a>
              </div>
            </div>
            {/* Sağ Kısım: Sign In ve Subscribe */}
            <div className="flex items-center justify-end space-x-4">
              <span className="text-xs font-sans uppercase font-semibold text-gray-700 cursor-pointer hover:underline -translate-y-12">Sign In</span>
              <a href="#" className="bg-red-600 text-white text-xs font-sans font-bold px-4 py-2 uppercase tracking-wider -translate-y-12">
                Subscribe
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-2 pb-16 space-y-12">
        {/* Üst Üçlü Bölüm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sol Kolon (İki Haber) */}
          <div className="lg:col-span-3 space-y-8 border-r border-gray-200 pr-0 lg:pr-6">
            <article className="space-y-2 pb-6 border-b border-gray-200">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Reuters / Getty Images</p>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Siding With Putin Is a Huge Mistake</h2>
              <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-wider pt-1">POLITICS</p>
            </article>

            <article className="space-y-2">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80" alt="Tech" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Bloomberg Technology</p>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">The Silicon Valley Shift That Changed Everything</h2>
              <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-wider pt-1">TECH</p>
            </article>
          </div>

          {/* Orta Ana Görsel ve Manşet (Trump & Putin) */}
          <div className="lg:col-span-6 space-y-6">
            <article className="space-y-4">
              <div className="relative w-full h-[280px] overflow-hidden bg-gray-900 rounded-sm">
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
              <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-wider pt-1">DIPLOMACY</p>
            </article>

            {/* Orta Haber ile Alt Yatay Haber Arasındaki Gri Çizgi */}
            <div className="border-t border-gray-200 my-6"></div>

            {/* Orta Görselin Altına Eklenen Yatay Haber (Çerçevesiz) */}
            <article className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center cursor-pointer group">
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
              <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-wider pt-1">TECH</p>
            </article>

            <article className="space-y-2">
              <div className="h-44 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Decoupling" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wide">Reuters / Associated Press</p>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Decoupling From the US Is Awkward</h2>
              <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-wider pt-1">POLITICS</p>
            </article>
          </div>
        </div>

        {/* Alttaki 8'li Kart Grid Bölümü */}
        <section className="pt-8 border-t border-gray-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomArticles.map((item) => (
              <article key={item.id} className="space-y-3 cursor-pointer group">
                <div className={`relative h-44 overflow-hidden ${item.gradient} transition-all duration-300 rounded-xs`}>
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
                <p className="text-[11px] font-sans font-bold text-red-600 uppercase tracking-wider pt-1">{item.author}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

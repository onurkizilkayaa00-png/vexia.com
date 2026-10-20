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
      <header className="w-full bg-white pt-6 pb-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6 font-sans text-xs uppercase tracking-wider font-semibold">
            <span className="cursor-pointer hover:underline">Popular</span>
            <span className="cursor-pointer hover:underline">Latest</span>
          </div>
          <div>
            <a href="/" className="block text-center font-bold text-3xl font-sans tracking-tight">
              THE VEXIA
            </a>
          </div>
          <div>
            <a href="#" className="bg-red-600 text-white text-xs font-sans font-bold px-4 py-2 uppercase tracking-wider">
              Subscribe
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Üst Üçlü Blok */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sol Kolon */}
          <div className="lg:col-span-3 space-y-4 border-r border-gray-200 pr-0 lg:pr-6">
            <article className="space-y-2">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Siding With Putin Is a Huge Mistake</h2>
              <p className="text-xs text-gray-500 font-sans uppercase">David J. Kramer</p>
            </article>
          </div>

          {/* Orta Ana Görsel - Trump & Putin */}
          <div className="lg:col-span-6 space-y-4">
            <article className="space-y-4 text-center">
              <div className="relative w-full h-[380px] overflow-hidden bg-gray-900 rounded-sm">
                <img 
                  src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80" 
                  alt="Trump and Putin" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.6)] pointer-events-none"></div>
              </div>
              <h1 className="text-[36px] font-bold leading-tight text-gray-900 font-serif">
                America Is Now an Ally of Russia
              </h1>
              <p className="text-gray-600 text-sm font-sans max-w-lg mx-auto">
                Donald Trump has abandoned the Western order and redefined global diplomacy.
              </p>
            </article>
          </div>

          {/* Sağ Kolon */}
          <div className="lg:col-span-3 space-y-4 border-l border-gray-200 pl-0 lg:pl-6">
            <article className="space-y-2">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Hayes" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-[20px] font-bold text-gray-900 leading-snug">Like Yesteryear, but Better</h2>
              <p className="text-xs text-gray-500 font-sans uppercase">Stephanie Hayes</p>
            </article>
          </div>
        </div>

        {/* Alttaki 8'li Kutular */}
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
                <h3 className="text-[18px] font-bold text-gray-900 group-hover:underline leading-snug">{item.title}</h3>
                <p className="text-[14px] text-gray-600 leading-normal">{item.desc}</p>
                <p className="text-[11px] font-sans font-bold text-gray-400 uppercase tracking-wider">{item.author}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

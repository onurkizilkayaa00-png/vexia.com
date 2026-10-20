import React from 'react';

const bottomArticles = [
  {
    id: 1,
    gradient: "bg-gradient-to-b from-purple-700/70 via-pink-600/60 to-rose-600/50 hover:from-purple-800/60 hover:to-rose-700/50",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80",
    alt: "Rabbit",
    source: "Illustration by Adam Maida / The Atlantic",
    title: "How the Rabbit Revolution Went Too Far",
    desc: "The golden age of vibrators is not what it seems.",
    author: "SARAH NEPOLA"
  },
  {
    id: 2,
    gradient: "bg-gradient-to-b from-teal-800/80 via-emerald-700/70 to-green-700/80 hover:from-teal-900/90 hover:to-green-800/90",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    alt: "People working",
    source: "Bloomberg / Getty",
    title: "America Has a Police Shortage",
    desc: "Many Americans have decided that their country has too many police officers.",
    author: "MALCOLM GLADWELL"
  },
  {
    id: 3,
    gradient: "bg-gradient-to-b from-indigo-800/80 via-purple-700/70 to-pink-700/80 hover:from-indigo-900/90 hover:to-pink-800/90",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    alt: "Discussion",
    source: "The Atlantic",
    title: "Are We Too Political?",
    desc: "Long careers spent covering politicians have taught David Brooks the importance.",
    author: "DAVID BROOKS"
  },
  {
    id: 4,
    gradient: "bg-gradient-to-b from-amber-500/80 via-amber-600/70 to-orange-600/80 hover:from-amber-600/90 hover:to-orange-700/90",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    alt: "Retro computer",
    source: "Illustration by Adam Maida",
    title: "Theranos-Style Fraud Has Become the Norm",
    desc: "Elizabeth Holmes was ahead of her time.",
    author: "IDREES KAHLOON"
  },
  {
    id: 5,
    gradient: "bg-gradient-to-b from-orange-600/80 via-rose-600/70 to-red-700/80 hover:from-orange-700/90 hover:to-red-800/90",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    alt: "Architecture",
    source: "Getty Images / Editorial",
    title: "The New Urban Architecture Wave",
    desc: "How modern skyscrapers are reshaping cityscapes around the globe.",
    author: "ELENA ROSTOVA"
  },
  {
    id: 6,
    gradient: "bg-gradient-to-b from-blue-700/80 via-indigo-700/70 to-slate-800/80 hover:from-blue-800/90 hover:to-slate-900/90",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    alt: "Global network",
    source: "Science Photo Library",
    title: "Quantum Computing Shifts Ahead",
    desc: "Researchers achieve unexpected breakthroughs in qubit stability.",
    author: "ARTHUR PENDLETON"
  },
  {
    id: 7,
    gradient: "bg-gradient-to-b from-fuchsia-800/80 via-purple-700/70 to-rose-800/80 hover:from-fuchsia-900/90 hover:to-rose-900/90",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    alt: "Developer working",
    source: "Tech Insider / Graphic",
    title: "The Quiet Rise of Open Source AI",
    desc: "Community-driven models are challenging tech monopolies.",
    author: "MARCUS VANCE"
  },
  {
    id: 8,
    gradient: "bg-gradient-to-b from-teal-700/80 via-cyan-700/70 to-blue-800/80 hover:from-teal-800/90 hover:to-blue-900/90",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    alt: "Corporate executive",
    source: "Financial Times / Reuters",
    title: "Rethinking Corporate Leadership",
    desc: "Why empathy is becoming the most valued trait in modern boardrooms.",
    author: "CLARA MONTGOMERY"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif antialiased">
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      <header className="w-full bg-white pt-6 pb-12">
        <div className="w-full px-4 sm:px-8 relative">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-300"></div>
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer">Popular</span>
                <span className="text-[13px] font-normal tracking-wide text-gray-900 cursor-pointer">Latest</span>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white px-8 py-2">
                <a href="/" className="block">
                  <img src="/logo.png" alt="The Vexia Logo" className="h-28 md:h-36 w-auto object-contain" />
                </a>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <div className="flex items-center space-x-5 bg-white pl-6 py-2 font-sans -translate-y-12">
                <a href="#" className="bg-red-600 text-white text-xs font-medium px-4 py-2">Subscribe</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-2 pb-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 space-y-6 border-r border-gray-200 pr-0 lg:pr-6">
            <article className="space-y-2 pb-6 border-b border-gray-200">
              <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" alt="Parliament" className="w-full h-44 object-cover" />
              <h2 className="text-[24px] text-gray-900">Siding With Putin Is a Huge Mistake</h2>
            </article>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:px-4">
            <article className="space-y-3">
              <div className="relative w-full h-[400px] overflow-hidden bg-gray-900">
                <img 
                  src="https://images.unsplash.com/photo-1580130715292-97535b410424?auto=format&fit=crop&w=1200&q=80" 
                  alt="Trump and Putin" 
                  className="w-full h-full object-cover opacity-85 mix-blend-overlay hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] pointer-events-none"></div>
              </div>
              <h1 className="text-[38px] text-gray-900 text-center font-serif">America Is Now an Ally of Russia</h1>
              <p className="text-center text-gray-600 text-sm font-sans">Donald Trump has abandoned the Western order.</p>
            </article>
          </div>

          <div className="lg:col-span-3 space-y-6 border-l border-gray-200 pl-0 lg:pl-6">
            <article className="space-y-2 pb-6">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" alt="Hayes" className="w-full h-44 object-cover" />
              <h2 className="text-[24px] text-gray-900">Like Yesteryear, but Better</h2>
            </article>
          </div>
        </div>

        <section className="pt-8 border-t border-gray-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomArticles.map((item) => (
              <article key={item.id} className="space-y-3 pb-6 cursor-pointer group">
                <div className={`relative h-44 overflow-hidden ${item.gradient} transition-all duration-300 shadow-md`}>
                  <img 
                    src={item.img} 
                    alt={item.alt} 
                    className="w-full h-full object-cover opacity-50 mix-blend-overlay group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.4)] pointer-events-none"></div>
                </div>
                <h3 className="text-[20px] font-bold text-gray-900 group-hover:underline">{item.title}</h3>
                <p className="text-[18px] text-gray-700">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

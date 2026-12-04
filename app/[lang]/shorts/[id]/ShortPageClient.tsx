'use client';

import { useState } from 'react';
import SiteShell from '@/app/_components/SiteShell';
import Link from '@/app/_components/LocaleLink';
import T from '@/app/_components/T';
import type { LiveShort } from '@/app/_lib/live';

// Tek Shorts videosunun sayfası: solda dikey oynatıcı, yanında başlık ve diğer videolar
export default function ShortPageClient({ short, more }: { short: LiveShort; more: LiveShort[] }) {
  const [darkMode, setDarkMode] = useState(false);
  const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return (
    <SiteShell darkMode={darkMode} setDarkMode={setDarkMode} footerName="Shorts">
      <main className="max-w-7xl mx-auto px-4 pt-2 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[380px] aspect-[9/16] rounded-xl overflow-hidden bg-black shadow-lg">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${short.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                title={short.title}
                className="w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold text-red-600 uppercase tracking-widest">Shorts · {short.channel}</span>
              <h1 className={`text-[28px] sm:text-[34px] leading-tight font-normal ${darkMode ? 'text-[#f3f1ee]' : 'text-gray-900'}`}>{short.title}</h1>
            </div>
            <div className={`border-t pt-6 ${darkMode ? 'border-neutral-800' : 'border-gray-200'}`}>
              <h2 className={`text-sm font-bold uppercase tracking-widest mb-4 ${darkMode ? 'text-neutral-200' : 'text-gray-900'}`}>
                <T k={"More"} /> Shorts
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                {more.map((v) => (
                  <Link key={v.id} href={`/shorts/${v.id}`} className="group block">
                    <div className="aspect-[9/16] rounded-lg overflow-hidden bg-neutral-900">
                      <img src={thumb(v.id)} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <p className={`mt-1.5 text-[12px] leading-snug line-clamp-2 ${darkMode ? 'text-neutral-300' : 'text-gray-800'}`}>{v.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

'use client';

// Üst menüdeki kırmızı "Son Dakika" düğmesi: tıklanınca en yeni 6 haberi küçük bir panelde gösterir.
import { useEffect, useRef, useState } from 'react';
import Link, { useLocale } from './LocaleLink';
import T from './T';

type Item = { title: string; slug: string; publishedAt: string; tag: string };

function ago(iso: string, lang: string) {
  const min = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto', style: 'short' });
  if (min < 60) return rtf.format(-min, 'minute');
  return rtf.format(-Math.round(min / 60), 'hour');
}

export default function BreakingButton({ darkMode }: { darkMode: boolean }) {
  const lang = useLocale();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Item[] | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    // Her açılışta tazele (en fazla dakikada bir değişir)
    fetch(`/api/breaking?lang=${lang}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d: Item[]) => setItems(Array.isArray(d) ? d : []))
      .catch(() => setItems([]));
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open, lang]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xs cursor-pointer inline-flex items-center gap-2"
      >
        <span className="relative flex w-2 h-2">
          <span className="absolute inline-flex w-full h-full rounded-full bg-white opacity-75 animate-ping" />
          <span className="relative inline-flex w-2 h-2 rounded-full bg-white" />
        </span>
        <T k={'Breaking'} />
      </button>
      {open && (
        <div
          className={`absolute right-0 top-full mt-2 z-50 w-[300px] sm:w-[360px] border shadow-2xl rounded-md font-sans ${
            darkMode ? 'bg-[#0a0a0b] border-neutral-800 text-white' : 'bg-white border-gray-200 text-gray-900'
          }`}
        >
          <div className={`px-4 py-2.5 border-b text-[11px] font-bold uppercase tracking-widest text-red-600 ${darkMode ? 'border-neutral-800' : 'border-gray-100'}`}>
            <T k={'Breaking'} />
          </div>
          <ul className="max-h-[60vh] overflow-y-auto">
            {items === null && <li className="px-4 py-4 text-xs text-gray-400">…</li>}
            {items?.map((it) => (
              <li key={it.slug}>
                <Link
                  href={`/article/${it.slug}`}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 border-b last:border-b-0 group ${darkMode ? 'border-neutral-900 hover:bg-neutral-900' : 'border-gray-100 hover:bg-gray-50'}`}
                >
                  <span className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider">
                    <span className="text-red-600">{ago(it.publishedAt, lang)}</span>
                    <span className={darkMode ? 'text-neutral-500' : 'text-gray-400'}>{it.tag}</span>
                  </span>
                  <span className="block mt-1 text-[14px] leading-snug line-clamp-2 group-hover:underline">{it.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/category/latest"
            onClick={() => setOpen(false)}
            className={`block px-4 py-2.5 text-xs font-semibold border-t hover:text-red-600 ${darkMode ? 'border-neutral-800' : 'border-gray-100'}`}
          >
            <T k={'All latest news'} /> →
          </Link>
        </div>
      )}
    </div>
  );
}

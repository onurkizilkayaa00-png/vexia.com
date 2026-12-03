'use client';

// Çerez tercih merkezi. Seçimler tarayıcıda (localStorage) "vexia-cookie-preferences" anahtarıyla saklanır.
// Analitik veya YouTube gibi script'leri yüklemeden önce bu değere bakabilirsin:
//   const prefs = JSON.parse(localStorage.getItem('vexia-cookie-preferences') || 'null');
//   if (prefs?.analytics) { ...analitik script'ini yükle... }
// Seçim değiştiğinde ayrıca "vexia:cookie-preferences" adlı bir window olayı yayınlanır.

import React, { useEffect, useState } from 'react';
import { useLocale } from '@/app/_components/LocaleLink';
import { COOKIE_BOX } from '@/app/_components/legal/cookies';

const STORAGE_KEY = 'vexia-cookie-preferences';

type Prefs = { necessary: true; preferences: boolean; analytics: boolean; media: boolean };

const DEFAULTS: Prefs = { necessary: true, preferences: false, analytics: false, media: false };

// Kategori sırası; yazılar app/_components/legal/cookies.ts içindeki COOKIE_BOX'tan gelir
const CATEGORIES: { key: keyof Prefs; locked?: boolean }[] = [
  { key: 'necessary', locked: true },
  { key: 'preferences' },
  { key: 'analytics' },
  { key: 'media' },
];

function Switch({ checked, disabled, onChange, label }: { checked: boolean; disabled?: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 ${
        checked ? 'bg-red-600' : 'bg-current/25'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  );
}

export default function CookiePreferences() {
  const lang = useLocale();
  const tx = COOKIE_BOX[lang] || COOKIE_BOX.en;
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [saved, setSaved] = useState<string | null>(null);
  const [hasChoice, setHasChoice] = useState(false);

  // Daha önce kaydedilmiş tercihi yükle
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setPrefs({
          necessary: true,
          preferences: !!parsed.preferences,
          analytics: !!parsed.analytics,
          media: !!parsed.media,
        });
        setHasChoice(true);
      }
    } catch {
      /* tarayıcı depolamayı engelliyorsa varsayılanlarla devam */
    }
  }, []);

  const persist = (next: Prefs, message: string) => {
    setPrefs(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, savedAt: new Date().toISOString() }));
      window.dispatchEvent(new CustomEvent('vexia:cookie-preferences', { detail: next }));
      setHasChoice(true);
      setSaved(message);
    } catch {
      setSaved(tx.msgBlocked);
    }
  };

  const btnBase = 'text-xs font-mono font-bold uppercase tracking-wider px-4 py-2.5 rounded-xs cursor-pointer transition-colors';

  return (
    <div className="mb-12 border border-current/15 rounded-md">
      <div className="px-5 sm:px-6 py-4 border-b border-current/15 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-xl font-bold">{tx.heading}</h2>
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-60">
          {hasChoice ? tx.saved : tx.notSet}
        </span>
      </div>

      <ul>
        {CATEGORIES.map((c, i) => (
          <li key={c.key} className={`flex items-start gap-4 px-5 sm:px-6 py-5 ${i < CATEGORIES.length - 1 ? 'border-b border-current/15' : ''}`}>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-base">
                {tx.categories[c.key][0]}
                {c.locked && <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-red-600">{tx.alwaysOn}</span>}
              </p>
              <p className="mt-1 text-sm leading-6 opacity-75">{tx.categories[c.key][1]}</p>
            </div>
            <Switch
              label={tx.categories[c.key][0]}
              checked={prefs[c.key]}
              disabled={c.locked}
              onChange={(v) => setPrefs((p) => ({ ...p, [c.key]: v }))}
            />
          </li>
        ))}
      </ul>

      <div className="px-5 sm:px-6 py-4 border-t border-current/15 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => persist({ necessary: true, preferences: true, analytics: true, media: true }, tx.msgAccepted)}
          className={`${btnBase} bg-red-600 hover:bg-red-700 text-white`}
        >
          {tx.acceptAll}
        </button>
        <button
          type="button"
          onClick={() => persist(DEFAULTS, tx.msgRejected)}
          className={`${btnBase} border border-current/30 hover:border-red-600 hover:text-red-600`}
        >
          {tx.rejectAll}
        </button>
        <button
          type="button"
          onClick={() => persist(prefs, tx.msgSaved)}
          className={`${btnBase} border border-current/30 hover:border-red-600 hover:text-red-600`}
        >
          {tx.save}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-red-600 min-h-[1.25rem]">{saved}</p>
      </div>
    </div>
  );
}

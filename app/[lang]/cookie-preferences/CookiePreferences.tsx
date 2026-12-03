'use client';

// Çerez tercih merkezi. Seçimler tarayıcıda (localStorage) "vexia-cookie-preferences" anahtarıyla saklanır.
// Analitik veya YouTube gibi script'leri yüklemeden önce bu değere bakabilirsin:
//   const prefs = JSON.parse(localStorage.getItem('vexia-cookie-preferences') || 'null');
//   if (prefs?.analytics) { ...analitik script'ini yükle... }
// Seçim değiştiğinde ayrıca "vexia:cookie-preferences" adlı bir window olayı yayınlanır.

import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'vexia-cookie-preferences';

type Prefs = { necessary: true; preferences: boolean; analytics: boolean; media: boolean };

const DEFAULTS: Prefs = { necessary: true, preferences: false, analytics: false, media: false };

const CATEGORIES: { key: keyof Prefs; title: string; text: string; locked?: boolean }[] = [
  {
    key: 'necessary',
    title: 'Strictly necessary',
    text: 'Needed for the site to work, stay secure and remember your cookie choice. These are always on and cannot be switched off.',
    locked: true,
  },
  {
    key: 'preferences',
    title: 'Preferences',
    text: 'Remember settings you choose, such as light or dark mode, so that you do not have to set them again on your next visit.',
  },
  {
    key: 'analytics',
    title: 'Analytics',
    text: 'Help us understand which stories and features are used, how fast pages load and where errors occur. This data is used in aggregate to improve the site.',
  },
  {
    key: 'media',
    title: 'Embedded media',
    text: 'Allow content from third parties, such as YouTube videos in our Shorts player. These providers may set their own cookies.',
  },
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
      setSaved('We could not save your choice because your browser blocks site storage. Please check your browser settings.');
    }
  };

  const btnBase = 'text-xs font-mono font-bold uppercase tracking-wider px-4 py-2.5 rounded-xs cursor-pointer transition-colors';

  return (
    <div className="mb-12 border border-current/15 rounded-md">
      <div className="px-5 sm:px-6 py-4 border-b border-current/15 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-xl font-bold">Your cookie choices</h2>
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-60">
          {hasChoice ? 'Saved on this device' : 'Not set yet'}
        </span>
      </div>

      <ul>
        {CATEGORIES.map((c, i) => (
          <li key={c.key} className={`flex items-start gap-4 px-5 sm:px-6 py-5 ${i < CATEGORIES.length - 1 ? 'border-b border-current/15' : ''}`}>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-base">
                {c.title}
                {c.locked && <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-red-600">Always on</span>}
              </p>
              <p className="mt-1 text-sm leading-6 opacity-75">{c.text}</p>
            </div>
            <Switch
              label={c.title}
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
          onClick={() => persist({ necessary: true, preferences: true, analytics: true, media: true }, 'All cookies accepted. Your choice has been saved.')}
          className={`${btnBase} bg-red-600 hover:bg-red-700 text-white`}
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => persist(DEFAULTS, 'Non-essential cookies rejected. Your choice has been saved.')}
          className={`${btnBase} border border-current/30 hover:border-red-600 hover:text-red-600`}
        >
          Reject non-essential
        </button>
        <button
          type="button"
          onClick={() => persist(prefs, 'Your preferences have been saved.')}
          className={`${btnBase} border border-current/30 hover:border-red-600 hover:text-red-600`}
        >
          Save my choices
        </button>
        <p role="status" aria-live="polite" className="text-sm text-red-600 min-h-[1.25rem]">{saved}</p>
      </div>
    </div>
  );
}

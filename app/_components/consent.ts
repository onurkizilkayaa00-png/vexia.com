// Çerez tercihlerinin ortak okunup yazıldığı yer.
// Cookie Preferences sayfası, çerez bandı ve Google Analytics aynı kaydı kullanır.
// Bu dosya: app/_components/consent.ts

export const CONSENT_KEY = 'vexia-cookie-preferences';
export const CONSENT_EVENT = 'vexia:cookie-preferences';

export type ConsentPrefs = { necessary: true; preferences: boolean; analytics: boolean; media: boolean };

export function readConsent(): ConsentPrefs | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return { necessary: true, preferences: !!p.preferences, analytics: !!p.analytics, media: !!p.media };
  } catch {
    return null;
  }
}

export function saveConsent(next: ConsentPrefs): boolean {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...next, savedAt: new Date().toISOString() }));
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: next }));
    return true;
  } catch {
    return false;
  }
}

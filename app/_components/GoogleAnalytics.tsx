'use client';

// Google Analytics 4: tüm ziyaretçilerde çalışır (onay beklemez).
// - Reklam ve kişiselleştirme sinyalleri kapalıdır; sadece ölçüm yapılır.
// - Ziyaretçi Cookie Preferences sayfasında Analytics'i kendisi kapatırsa veri toplama durur
//   ve Analytics çerezleri silinir.
// - Ölçüm kimliği (G-XXXXXXX) Vercel > Settings > Environment Variables bölümüne
//   NEXT_PUBLIC_GA_ID adıyla eklenir. Eklenmezse bu bileşen hiçbir şey yapmaz.
// Bu dosya: app/_components/GoogleAnalytics.tsx

import { useEffect } from 'react';
import { CONSENT_EVENT, readConsent, type ConsentPrefs } from './consent';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let loaded = false;

function loadGa(id: string) {
  if (loaded) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag, argümanları "arguments" nesnesi olarak bekler
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  // Reklam kişiselleştirmesi kapalı. Cinsiyet/yaş raporları için GA panelinde Google Signals açılmalı.
  window.gtag('config', id, { allow_ad_personalization_signals: false });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function stopGa(id: string) {
  if (!loaded) return;
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  // Google Analytics çerezlerini sil (_ga, _ga_XXXX)
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid') {
      [`; domain=.${host}`, `; domain=${window.location.hostname}`, ''].forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
      });
    }
  });
  (window as unknown as Record<string, boolean>)[`ga-disable-${id}`] = true;
}

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const apply = (prefs: ConsentPrefs | null) => {
      // Sadece ziyaretçi Analytics'i açıkça kapattıysa çalışmaz
      if (prefs?.analytics !== false) {
        (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = false;
        loadGa(GA_ID);
      } else {
        stopGa(GA_ID);
      }
    };
    apply(readConsent());
    const onChange = () => apply(readConsent());
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return null;
}

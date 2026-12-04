'use client';

// Shorts oynatıcısı açıkken adres çubuğu o videonun sayfasını gösterir: /shorts/<video-id> (dile göre /tr/shorts/...).
// Google Analytics adres değişikliğini sayfa görüntülemesi olarak sayar; böylece her video ayrı ölçülür.
// Geri tuşu oynatıcıyı kapatır; kapanınca adres eski haline döner.

import { useEffect, useRef } from 'react';
import { isLocale, localizeHref } from './i18n';

export function shortIdFrom(embedUrl: string): string | null {
  const m = embedUrl.match(/(?:shorts\/|embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export function useShortsUrl(embedUrl: string | undefined, title: string | undefined, onClose: () => void) {
  const original = useRef<{ url: string; title: string } | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Açılışta eski adresi hatırla; geri tuşu oynatıcıyı kapatsın; kapanınca adresi geri getir
  useEffect(() => {
    original.current = { url: window.location.pathname + window.location.search + window.location.hash, title: document.title };
    const onPop = () => closeRef.current();
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      const o = original.current;
      if (o && window.location.pathname.includes('/shorts/')) {
        window.history.replaceState(window.history.state, '', o.url);
      }
      if (o) document.title = o.title;
    };
  }, []);

  // Her yeni video: yeni adres (sayfa görüntülemesi)
  const id = embedUrl ? shortIdFrom(embedUrl) : null;
  useEffect(() => {
    if (!id) return;
    const first = window.location.pathname.split('/')[1];
    const path = localizeHref(`/shorts/${id}`, isLocale(first) ? first : 'en');
    if (window.location.pathname === path) return;
    if (title) document.title = `${title} | Shorts | The Vexia`;
    window.history.pushState(window.history.state, '', path);
  }, [id, title]);
}

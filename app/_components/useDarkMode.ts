'use client';

import { useEffect, useState } from 'react';

// Koyu mod tercihi tüm sitede ortak: bir sayfada açılınca diğer sayfalarda da açık kalır.
// Tercih tarayıcıda saklanır (localStorage, "vx-theme").
// Bu dosya: app/_components/useDarkMode.ts
//
// Kullanım (sayfalarda):  const [darkMode, setDarkMode] = useDarkMode();

const KEY = 'vx-theme';

export function readDarkPref(): boolean {
  try {
    return window.localStorage.getItem(KEY) === 'dark';
  } catch {
    return false;
  }
}

export function saveDarkPref(dark: boolean) {
  try {
    window.localStorage.setItem(KEY, dark ? 'dark' : 'light');
  } catch {}
}

export function useDarkMode(): [boolean, (v: boolean) => void] {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (readDarkPref()) setDark(true);
  }, []);
  const set = (v: boolean) => {
    setDark(v);
    saveDarkPref(v);
  };
  return [dark, set];
}

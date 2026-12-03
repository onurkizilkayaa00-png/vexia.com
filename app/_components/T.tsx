'use client';

// Sayfadaki sabit bir yazıyı sayfanın diline çevirir:  <T k="VIEW ALL" />
// Çeviriler app/_components/phrases.ts içinde.

import { useLocale } from './LocaleLink';
import { PHRASES } from './phrases';

export function translatePhrase(text: string, locale: string): string {
  const entry = PHRASES[text];
  if (!entry) return text;
  return entry[locale as keyof typeof entry] ?? entry.en ?? text;
}

export default function T({ k }: { k: string }) {
  const locale = useLocale();
  return <>{translatePhrase(k, locale)}</>;
}

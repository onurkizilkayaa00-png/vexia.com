'use client';

// İstemci bileşenlerinde sayfanın dilindeki sabit yazıları verir:
//   const ui = useT();   ...   <span>{ui.signIn}</span>

import { useLocale } from './LocaleLink';
import { getDictionary, type UIStrings } from './dictionary';

export function useT(): UIStrings {
  return getDictionary(useLocale());
}

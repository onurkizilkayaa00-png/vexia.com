// Ziyaretçinin ülkesine göre bölge seçimi (tüm sitede kullanılabilir).
// Bu dosya: app/_components/regionData.ts
//
// Ülke bilgisi Vercel'in her istekte gönderdiği "x-vercel-ip-country" başlığından gelir (ör. "TR", "US", "DE").
// Test için adrese ?region=TR, ?region=US, ?region=GB, ?region=DE, ?region=JP veya ?region=XX (global) eklenebilir.

export type RegionKey = 'TR' | 'US' | 'GB' | 'EU' | 'JP' | 'GLOBAL';

// Ülke kodu -> bölge. Listede olmayan ülkeler global sürümü görür.
export const COUNTRY_TO_REGION: Record<string, RegionKey> = {
  TR: 'TR',
  US: 'US',
  GB: 'GB',
  JP: 'JP',
  // Euro bölgesi
  DE: 'EU', FR: 'EU', IT: 'EU', ES: 'EU', NL: 'EU', BE: 'EU', AT: 'EU', IE: 'EU',
  PT: 'EU', FI: 'EU', GR: 'EU', SK: 'EU', SI: 'EU', LT: 'EU', LV: 'EU', EE: 'EU',
  LU: 'EU', MT: 'EU', CY: 'EU', HR: 'EU',
};

export function regionFor(country?: string | null): RegionKey {
  const c = (country || '').trim().toUpperCase();
  if (c === 'EU') return 'EU';
  return COUNTRY_TO_REGION[c] || 'GLOBAL';
}

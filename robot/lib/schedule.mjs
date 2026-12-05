// Yayın saatleri: her ülke kendi yerel saatine göre gece 01:00–07:00 arası güncellenmez.
// 7 dilde birden yazılan içerik (dünya, eğlence, alt bölümler, insan hikâyeleri, Shorts, biyografiler)
// Türkiye saatine göre durur. Piyasa verileri robotla ilgili değildir; site onları her zaman günceller.

export const TZ = {
  tr: 'Europe/Istanbul',
  de: 'Europe/Berlin',
  fr: 'Europe/Paris',
  es: 'Europe/Madrid',
  pt: 'America/Sao_Paulo',
  ar: 'Asia/Riyadh',
  gb: 'Europe/London',
  us: 'America/New_York',
};

export function localHour(tz, d = new Date()) {
  return Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: tz }).format(d)) % 24;
}

// Gece arası: 01:00 (dahil) – 07:00 (hariç)
export const isNight = (tz, d = new Date()) => {
  const h = localHour(tz, d);
  return h >= 1 && h < 7;
};

export const trHour = (d = new Date()) => localHour(TZ.tr, d);
export const globalNight = (d = new Date()) => isNight(TZ.tr, d);

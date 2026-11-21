'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import SiteShell from '../_components/SiteShell';
import { regionFor, type RegionKey } from '../_components/regionData';

// app/markets/MarketsClient.tsx  ->  /markets sayfasının tasarımı
// Header + footer: app/_components/SiteShell.tsx · Bölge: app/_components/regionData.ts
// Yeni varlık eklemek için aşağıdaki ASSETS listesine bir satır eklemen yeterli.

/* ------------------------------------------------------------------ */
/* VERİ                                                                 */
/* ------------------------------------------------------------------ */

type Cat = 'indices' | 'commodities' | 'currencies' | 'crypto' | 'bonds';

type RawAsset = {
  id: string;
  sym: string;          // kısa kod (tabloda kalın)
  name: string;         // açıklama (tabloda gri)
  cat: Cat;
  price: number;
  d1: number;           // 24 saatlik değişim (%), tahvillerde baz puan
  d7: number;           // 7 günlük değişim
  d30: number;          // 30 günlük değişim
  dec: number;          // ondalık basamak
  pre?: string;         // fiyat öneki ($)
  vol?: number;         // 24 saatlik işlem hacmi (USD)
  cap?: number;         // piyasa değeri (USD)
  color: string;        // ikon rengi
  regions?: RegionKey[];// hangi bölgede "yerel piyasa" olarak öne çıkar
  img?: string;         // logo (kripto paralarda CoinGecko'dan gelir)
  spark?: number[];     // son 7 günün fiyatları (CoinGecko)
  rank?: number;        // piyasa değeri sıralaması
  high?: number;        // 24 saatlik en yüksek
  low?: number;         // 24 saatlik en düşük
};

// CoinGecko'dan gelen kripto verisi (app/markets/page.tsx sunucuda çeker ve buraya iletir)
export type LiveCoin = RawAsset;

const ASSETS: RawAsset[] = [
  // Endeksler
  { id: 'spx', sym: 'SPX', name: 'S&P 500', cat: 'indices', price: 7502.4, d1: 0.42, d7: 1.3, d30: 2.8, dec: 2, vol: 412e9, color: '#1d4ed8', regions: ['US'] },
  { id: 'ndx', sym: 'NDX', name: 'Nasdaq 100', cat: 'indices', price: 28230.1, d1: 0.68, d7: 2.1, d30: 4.1, dec: 2, vol: 298e9, color: '#0ea5e9', regions: ['US'] },
  { id: 'dji', sym: 'DJI', name: 'Dow Jones', cat: 'indices', price: 47815.6, d1: 0.21, d7: 0.6, d30: 1.9, dec: 2, vol: 96e9, color: '#1e3a8a', regions: ['US'] },
  { id: 'rut', sym: 'RUT', name: 'Russell 2000', cat: 'indices', price: 2486.3, d1: -0.35, d7: -0.8, d30: 1.2, dec: 2, vol: 41e9, color: '#475569', regions: ['US'] },
  { id: 'ftse', sym: 'UKX', name: 'FTSE 100', cat: 'indices', price: 9712.2, d1: 0.31, d7: 0.9, d30: 1.6, dec: 2, vol: 7.4e9, color: '#9f1239', regions: ['GB'] },
  { id: 'dax', sym: 'DAX', name: 'DAX 40', cat: 'indices', price: 24130.5, d1: 0.52, d7: 1.4, d30: 2.2, dec: 2, vol: 6.8e9, color: '#111827', regions: ['EU'] },
  { id: 'cac', sym: 'CAC', name: 'CAC 40', cat: 'indices', price: 8142.7, d1: 0.27, d7: 0.4, d30: 0.9, dec: 2, vol: 4.1e9, color: '#2563eb', regions: ['EU'] },
  { id: 'sx5e', sym: 'SX5E', name: 'Euro Stoxx 50', cat: 'indices', price: 5688.9, d1: 0.38, d7: 1.0, d30: 1.8, dec: 2, vol: 9.2e9, color: '#1e40af', regions: ['EU'] },
  { id: 'nikkei', sym: 'N225', name: 'Nikkei 225', cat: 'indices', price: 50215.4, d1: 1.08, d7: 2.9, d30: 6.4, dec: 2, vol: 28e9, color: '#dc2626', regions: ['JP'] },
  { id: 'hsi', sym: 'HSI', name: 'Hang Seng', cat: 'indices', price: 26412.8, d1: -0.62, d7: -1.7, d30: 3.1, dec: 2, vol: 19e9, color: '#b91c1c' },
  { id: 'shcomp', sym: 'SHCOMP', name: 'Shanghai Composite', cat: 'indices', price: 3986.2, d1: -0.18, d7: 0.3, d30: 1.4, dec: 2, vol: 88e9, color: '#991b1b' },
  { id: 'bist', sym: 'XU100', name: 'BIST 100', cat: 'indices', price: 10852.3, d1: 0.84, d7: 2.6, d30: 5.2, dec: 2, vol: 3.6e9, color: '#e11d48', regions: ['TR'] },
  { id: 'sensex', sym: 'SENSEX', name: 'BSE Sensex', cat: 'indices', price: 84320.5, d1: 0.15, d7: 0.7, d30: 2.4, dec: 2, vol: 12e9, color: '#ea580c' },

  // Emtialar
  { id: 'xau', sym: 'XAU', name: 'Gold', cat: 'commodities', price: 4910.4, d1: 0.91, d7: 2.4, d30: 3.3, dec: 2, pre: '$', vol: 182e9, color: '#d4a017' },
  { id: 'xag', sym: 'XAG', name: 'Silver', cat: 'commodities', price: 58.42, d1: 1.64, d7: 4.1, d30: 7.8, dec: 2, pre: '$', vol: 34e9, color: '#9ca3af' },
  { id: 'brent', sym: 'BRENT', name: 'Brent crude', cat: 'commodities', price: 55.04, d1: -1.12, d7: -3.2, d30: -4.6, dec: 2, pre: '$', vol: 62e9, color: '#0f172a' },
  { id: 'wti', sym: 'WTI', name: 'WTI crude', cat: 'commodities', price: 51.38, d1: -1.25, d7: -3.5, d30: -5.1, dec: 2, pre: '$', vol: 71e9, color: '#334155' },
  { id: 'ng', sym: 'NG', name: 'Natural gas', cat: 'commodities', price: 3.912, d1: 2.35, d7: 5.8, d30: 11.2, dec: 3, pre: '$', vol: 14e9, color: '#0284c7' },
  { id: 'hg', sym: 'HG', name: 'Copper', cat: 'commodities', price: 5.214, d1: 0.48, d7: 1.1, d30: 3.9, dec: 3, pre: '$', vol: 11e9, color: '#c2410c' },
  { id: 'xpt', sym: 'XPT', name: 'Platinum', cat: 'commodities', price: 1582.6, d1: -0.44, d7: 1.8, d30: 6.0, dec: 2, pre: '$', vol: 3.1e9, color: '#64748b' },
  { id: 'zw', sym: 'ZW', name: 'Wheat', cat: 'commodities', price: 5.426, d1: -0.71, d7: -2.0, d30: -3.4, dec: 3, pre: '$', vol: 2.2e9, color: '#ca8a04' },

  // Döviz
  { id: 'dxy', sym: 'DXY', name: 'US dollar index', cat: 'currencies', price: 99.21, d1: -0.12, d7: -0.5, d30: -1.1, dec: 2, color: '#15803d', regions: ['US'] },
  { id: 'eurusd', sym: 'EUR/USD', name: 'Euro / US dollar', cat: 'currencies', price: 1.1584, d1: 0.08, d7: 0.4, d30: 0.9, dec: 4, color: '#1d4ed8', regions: ['EU'] },
  { id: 'gbpusd', sym: 'GBP/USD', name: 'Pound / US dollar', cat: 'currencies', price: 1.3124, d1: 0.11, d7: 0.3, d30: 0.6, dec: 4, color: '#7c3aed', regions: ['GB'] },
  { id: 'usdjpy', sym: 'USD/JPY', name: 'US dollar / Yen', cat: 'currencies', price: 153.42, d1: 0.21, d7: 0.9, d30: 1.7, dec: 2, color: '#be123c', regions: ['JP'] },
  { id: 'usdtry', sym: 'USD/TRY', name: 'US dollar / Lira', cat: 'currencies', price: 48.92, d1: 0.06, d7: 0.4, d30: 1.6, dec: 4, color: '#e11d48', regions: ['TR'] },
  { id: 'eurtry', sym: 'EUR/TRY', name: 'Euro / Lira', cat: 'currencies', price: 56.67, d1: 0.14, d7: 0.8, d30: 2.5, dec: 4, color: '#f43f5e', regions: ['TR'] },
  { id: 'usdchf', sym: 'USD/CHF', name: 'US dollar / Franc', cat: 'currencies', price: 0.7962, d1: -0.09, d7: -0.3, d30: -0.8, dec: 4, color: '#dc2626' },
  { id: 'audusd', sym: 'AUD/USD', name: 'Aussie / US dollar', cat: 'currencies', price: 0.6648, d1: 0.18, d7: 0.6, d30: 1.0, dec: 4, color: '#0d9488' },
  { id: 'usdcny', sym: 'USD/CNY', name: 'US dollar / Yuan', cat: 'currencies', price: 7.1215, d1: -0.04, d7: -0.2, d30: -0.5, dec: 4, color: '#b91c1c' },

  // Kripto
  { id: 'btc', sym: 'BTC', name: 'Bitcoin', cat: 'crypto', price: 98440, d1: 2.31, d7: 4.8, d30: 6.2, dec: 2, pre: '$', vol: 41.8e9, cap: 1.96e12, color: '#f7931a' },
  { id: 'eth', sym: 'ETH', name: 'Ethereum', cat: 'crypto', price: 3612.4, d1: 1.62, d7: -0.9, d30: 3.4, dec: 2, pre: '$', vol: 18.2e9, cap: 436e9, color: '#627eea' },
  { id: 'usdt', sym: 'USDT', name: 'Tether', cat: 'crypto', price: 1.0, d1: 0.01, d7: 0.0, d30: 0.02, dec: 4, pre: '$', vol: 72e9, cap: 175e9, color: '#26a17b' },
  { id: 'bnb', sym: 'BNB', name: 'BNB', cat: 'crypto', price: 962.1, d1: 0.38, d7: 2.0, d30: 5.6, dec: 2, pre: '$', vol: 2.1e9, cap: 133e9, color: '#f3ba2f' },
  { id: 'sol', sym: 'SOL', name: 'Solana', cat: 'crypto', price: 171.85, d1: 3.1, d7: 8.2, d30: 12.4, dec: 2, pre: '$', vol: 4.5e9, cap: 93e9, color: '#9945ff' },
  { id: 'xrp', sym: 'XRP', name: 'XRP', cat: 'crypto', price: 2.41, d1: -0.74, d7: 1.1, d30: -2.3, dec: 4, pre: '$', vol: 3.5e9, cap: 144e9, color: '#23292f' },
  { id: 'usdc', sym: 'USDC', name: 'USD Coin', cat: 'crypto', price: 1.0, d1: 0.0, d7: 0.01, d30: 0.0, dec: 4, pre: '$', vol: 26e9, cap: 68e9, color: '#2775ca' },
  { id: 'doge', sym: 'DOGE', name: 'Dogecoin', cat: 'crypto', price: 0.172, d1: -1.9, d7: -3.4, d30: -8.1, dec: 4, pre: '$', vol: 0.96e9, cap: 26e9, color: '#c2a633' },
  { id: 'ada', sym: 'ADA', name: 'Cardano', cat: 'crypto', price: 0.684, d1: 1.22, d7: 3.6, d30: -1.4, dec: 4, pre: '$', vol: 0.71e9, cap: 24e9, color: '#0033ad' },
  { id: 'trx', sym: 'TRX', name: 'TRON', cat: 'crypto', price: 0.3056, d1: 1.36, d7: 2.2, d30: 4.0, dec: 4, pre: '$', vol: 0.63e9, cap: 29e9, color: '#ef0027' },

  // Tahviller (fiyat = getiri %, değişim = baz puan)
  { id: 'us2', sym: 'US2Y', name: 'US 2-year Treasury', cat: 'bonds', price: 3.52, d1: -2, d7: -6, d30: -14, dec: 2, color: '#1d4ed8', regions: ['US'] },
  { id: 'us10', sym: 'US10Y', name: 'US 10-year Treasury', cat: 'bonds', price: 4.08, d1: -3, d7: -8, d30: -12, dec: 2, color: '#1e3a8a', regions: ['US'] },
  { id: 'us30', sym: 'US30Y', name: 'US 30-year Treasury', cat: 'bonds', price: 4.7, d1: -2, d7: -5, d30: -10, dec: 2, color: '#172554', regions: ['US'] },
  { id: 'de10', sym: 'DE10Y', name: 'German 10-year Bund', cat: 'bonds', price: 2.61, d1: 1, d7: -3, d30: -7, dec: 2, color: '#111827', regions: ['EU'] },
  { id: 'uk10', sym: 'GB10Y', name: 'UK 10-year gilt', cat: 'bonds', price: 4.42, d1: -1, d7: -4, d30: -9, dec: 2, color: '#9f1239', regions: ['GB'] },
  { id: 'jp10', sym: 'JP10Y', name: 'Japan 10-year JGB', cat: 'bonds', price: 1.72, d1: 2, d7: 5, d30: 11, dec: 2, color: '#dc2626', regions: ['JP'] },
  { id: 'tr10', sym: 'TR10Y', name: 'Turkey 10-year bond', cat: 'bonds', price: 30.85, d1: -12, d7: -35, d30: -88, dec: 2, color: '#e11d48', regions: ['TR'] },
];

const CATS: { key: 'all' | 'favorites' | 'local' | Cat; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'local', label: 'Local' },
  { key: 'indices', label: 'Indices' },
  { key: 'commodities', label: 'Commodities' },
  { key: 'currencies', label: 'Currencies' },
  { key: 'crypto', label: 'Crypto' },
  { key: 'bonds', label: 'Bonds' },
  { key: 'favorites', label: '★ Favorites' },
];

const REGION_LABEL: Record<RegionKey, string> = { TR: 'Turkey', US: 'United States', GB: 'Britain', EU: 'Euro area', JP: 'Japan', GLOBAL: '' };

type Period = 'd1' | 'd7' | 'd30';
const PERIODS: { key: Period; label: string }[] = [
  { key: 'd1', label: '24h' },
  { key: 'd7', label: '7d' },
  { key: 'd30', label: '30d' },
];

type SortKey = 'name' | 'price' | 'chg' | 'vol' | 'cap';

/* ------------------------------------------------------------------ */
/* YARDIMCILAR                                                          */
/* ------------------------------------------------------------------ */

const isBond = (a: RawAsset) => a.cat === 'bonds';

function fmtPrice(a: RawAsset) {
  const n = a.price.toLocaleString('en-US', { minimumFractionDigits: a.dec, maximumFractionDigits: a.dec });
  return isBond(a) ? `${n}%` : `${a.pre || ''}${n}`;
}

function fmtChg(a: RawAsset, v: number) {
  if (isBond(a)) return `${v > 0 ? '+' : ''}${v} bp`;
  return `${v > 0 ? '+' : ''}${v.toFixed(2)}%`;
}

function fmtBig(v?: number) {
  if (v == null) return '—';
  if (v >= 1e12) return `$${(v / 1e12).toFixed(2)}T`;
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
  return `$${v.toLocaleString('en-US')}`;
}

// Basit, her seferinde aynı sonucu veren rastgele sayı üreticisi (grafikler için)
function seeded(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Son 7 güne ait çizgi: başlangıçtan bugünkü değere doğru dalgalı bir yol
function series(a: RawAsset, n = 28) {
  if (a.spark && a.spark.length > 1) {
    const step = Math.max(1, Math.floor(a.spark.length / 42));
    return a.spark.filter((_, i) => i % step === 0 || i === a.spark!.length - 1);
  }
  const r = seeded(a.id);
  const pct = isBond(a) ? a.d7 / 100 / a.price : a.d7 / 100;
  const start = a.price / (1 + pct || 1);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const base = start + (a.price - start) * t;
    out.push(base * (1 + (r() - 0.5) * 0.012 * (1 - t * 0.6)));
  }
  out[n - 1] = a.price;
  return out;
}

function Spark({ data, up, w = 120, h = 36 }: { data: number[]; up: boolean; w?: number; h?: number }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / span) * (h - 6)}`).join(' ');
  const color = up ? '#16a34a' : '#dc2626';
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block" aria-hidden="true">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function Icon({ a }: { a: RawAsset }) {
  if (a.img) {
    return <img src={a.img} alt="" width={28} height={28} loading="lazy" className="flex-none w-7 h-7 rounded-full bg-white object-contain" />;
  }
  const txt = a.sym.replace(/[^A-Z0-9]/g, '').slice(0, a.cat === 'currencies' ? 3 : 2);
  return (
    <span
      className="flex-none w-7 h-7 rounded-full flex items-center justify-center text-white font-sans font-bold text-[9px] tracking-tight"
      style={{ background: a.color }}
      aria-hidden="true"
    >
      {txt}
    </span>
  );
}

// Günün en düşük / en yüksek aralığında fiyatın yeri
function dayRange(a: RawAsset) {
  if (a.high && a.low && a.high > a.low) {
    return { low: a.low, high: a.high, pos: Math.min(1, Math.max(0, (a.price - a.low) / (a.high - a.low))) };
  }
  const r = seeded(a.id + 'r');
  const move = Math.abs(isBond(a) ? a.d1 / 100 / a.price : a.d1 / 100);
  const low = a.price * (1 - move * (0.6 + r() * 0.6) - 0.002);
  const high = a.price * (1 + move * (0.3 + r() * 0.5) + 0.002);
  return { low, high, pos: Math.min(1, Math.max(0, (a.price - low) / (high - low))) };
}

/* ------------------------------------------------------------------ */
/* SAYFA                                                                */
/* ------------------------------------------------------------------ */

const PAGE_SIZE = 50;
const isStable = (a: RawAsset) => a.cat === 'crypto' && a.price > 0.97 && a.price < 1.03 && Math.abs(a.d7) < 1;

export default function MarketsClient({ country, crypto }: { country: string; crypto?: LiveCoin[] | null }) {
  // Kripto: CoinGecko'dan ilk 200 coin geldiyse onlar, gelmediyse yedek liste kullanılır
  const live = !!(crypto && crypto.length);
  const assets = useMemo(() => (live ? [...ASSETS.filter((a) => a.cat !== 'crypto'), ...crypto!] : ASSETS), [live, crypto]);
  const [page, setPage] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const region = regionFor(country);
  const regionLabel = REGION_LABEL[region];
  const isLocal = (a: RawAsset) => !!a.regions?.includes(region);

  const [cat, setCat] = useState<(typeof CATS)[number]['key']>('all');
  const [period, setPeriod] = useState<Period>('d1');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);
  const [favs, setFavs] = useState<string[]>([]);

  // Favoriler tarayıcıda saklanır
  useEffect(() => {
    try {
      const v = JSON.parse(window.localStorage.getItem('vx-market-favs') || '[]');
      if (Array.isArray(v)) setFavs(v);
    } catch {}
  }, []);
  const toggleFav = (id: string) => {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { window.localStorage.setItem('vx-market-favs', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const cats = CATS.filter((c) => c.key !== 'local' || regionLabel);
  const chgOf = (a: RawAsset) => a[period];
  // Tahvillerde baz puanı yüzdeye yaklaşık çevir (sıralama ve kazanan/kaybedenler için)
  const chgPct = (a: RawAsset) => (isBond(a) ? -(a[period] / 100 / a.price) * 100 : a[period]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = assets.filter((a) => {
      if (cat === 'favorites' && !favs.includes(a.id)) return false;
      if (cat === 'local' && !isLocal(a)) return false;
      if (cat !== 'all' && cat !== 'favorites' && cat !== 'local' && a.cat !== cat) return false;
      if (q && !(`${a.sym} ${a.name}`.toLowerCase().includes(q))) return false;
      // "All" sekmesinde sadece ilk 10 kripto; tamamı Crypto sekmesinde
      if (cat === 'all' && !q && a.cat === 'crypto' && (a.rank ?? 0) > 10) return false;
      return true;
    });
    if (sort) {
      const val = (a: RawAsset): number | string =>
        sort.key === 'name' ? a.name : sort.key === 'price' ? a.price : sort.key === 'chg' ? chgOf(a) : sort.key === 'vol' ? a.vol ?? -1 : a.cap ?? -1;
      list = [...list].sort((x, y) => {
        const a = val(x), b = val(y);
        return (typeof a === 'string' ? a.localeCompare(b as string) : (a as number) - (b as number)) * sort.dir;
      });
    } else if (cat === 'all' && regionLabel) {
      // Varsayılan: yerel piyasalar en üstte
      list = [...list.filter(isLocal), ...list.filter((a) => !isLocal(a))];
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, query, sort, favs, period, region, assets]);

  // Liste değişince ilk sayfaya dön
  useEffect(() => { setPage(0); }, [cat, query, sort]);
  const pageCount = Math.ceil(rows.length / PAGE_SIZE);
  const pageRows = rows.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const showsCrypto = rows.some((a) => a.cat === 'crypto');

  const toggleSort = (key: SortKey) =>
    setSort((s) => (!s || s.key !== key ? { key, dir: -1 } : s.dir === -1 ? { key, dir: 1 } : null));

  // Üst özet kartları
  // Kazanan / kaybedenler: tahviller, sabit coinler ve ilk 100 dışındaki küçük coinler hariç
  const tradable = assets.filter((a) => a.cat !== 'bonds' && !isStable(a) && (a.rank ?? 0) <= 100);
  const btc = assets.find((a) => a.cat === 'crypto' && a.sym === 'BTC')!;
  const topList = regionLabel ? [...assets.filter(isLocal).slice(0, 2), btc] : [assets.find((a) => a.id === 'spx')!, assets.find((a) => a.id === 'xau')!, btc];
  const gainers = [...tradable].sort((a, b) => chgPct(b) - chgPct(a)).slice(0, 3);
  const losers = [...tradable].sort((a, b) => chgPct(a) - chgPct(b)).slice(0, 3);
  const active = [...assets].filter((a) => a.vol).sort((a, b) => (b.vol || 0) - (a.vol || 0)).slice(0, 3);

  const indicesHeat = ASSETS.filter((a) => a.cat === 'indices');

  const line = darkMode ? 'border-neutral-800' : 'border-gray-200';
  const muted = darkMode ? 'text-neutral-400' : 'text-gray-500';
  const strong = darkMode ? 'text-[#f3f1ee]' : 'text-gray-900';
  const card = darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white border-gray-200';
  const up = 'text-green-600';
  const down = 'text-red-600';

  const SummaryCard = ({ title, list, href }: { title: string; list: RawAsset[]; href?: string }) => (
    <div className={`rounded-xl border p-4 ${card}`}>
      <div className="flex items-center justify-between mb-3">
        <h2 className={`font-sans text-[13px] font-semibold ${strong}`}>{title}</h2>
        {href && <a href={href} className={`font-sans text-[11px] ${muted} hover:text-red-600`}>More ›</a>}
      </div>
      <ul className="space-y-3">
        {list.map((a) => (
          <li key={a.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 font-sans text-[13px]">
            <span className="flex items-center gap-2 min-w-0">
              <Icon a={a} />
              <span className={`font-semibold truncate ${strong}`}>{a.sym}</span>
            </span>
            <span className={`font-mono tabular-nums ${strong}`}>{fmtPrice(a)}</span>
            <span className={`font-mono tabular-nums w-[72px] text-right ${chgOf(a) >= 0 ? up : down}`}>{fmtChg(a, chgOf(a))}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const SortTh = ({ k, label, className = '' }: { k: SortKey; label: string; className?: string }) => (
    <th className={`font-sans text-[11px] font-medium ${muted} py-3 px-2 whitespace-nowrap ${className}`}>
      <button type="button" onClick={() => toggleSort(k)} className="inline-flex items-center gap-1 cursor-pointer hover:text-red-600">
        {label}
        <span className="text-[9px] leading-none">{sort?.key === k ? (sort.dir === -1 ? '▼' : '▲') : '⇅'}</span>
      </button>
    </th>
  );

  return (
    <SiteShell darkMode={darkMode} setDarkMode={setDarkMode} footerName="Markets Group">
      <main className="max-w-7xl mx-auto px-4 pt-[50px] sm:pt-20 pb-16">

        {/* BAŞLIK */}
        <div className={`flex flex-wrap items-end justify-between gap-4 pb-5 border-b ${line}`}>
          <div>
            <nav aria-label="Breadcrumb" className="font-mono text-[11px] font-bold uppercase tracking-widest">
              <Link href="/category/economy" className={`${muted} hover:text-red-600`}>Economy</Link>
              <span className={`mx-2 ${muted}`}>/</span>
              <span className="text-red-600">Markets</span>
            </nav>
            <h1 className={`mt-3 font-serif text-[36px] sm:text-[44px] leading-none ${strong}`}>Markets</h1>
            <p className={`mt-2 font-sans text-sm ${muted}`}>
              Stocks, commodities, currencies, crypto and bonds{regionLabel ? `, with ${regionLabel} markets first` : ''}.
            </p>
          </div>
          <div className={`flex rounded-lg p-0.5 text-xs font-mono ${darkMode ? 'bg-neutral-800' : 'bg-gray-100'}`} role="tablist" aria-label="Change period">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={period === p.key}
                onClick={() => setPeriod(p.key)}
                className={`px-3 py-1.5 rounded-md font-bold cursor-pointer ${period === p.key ? 'bg-red-600 text-white' : muted}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* ÖZET KARTLARI */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6" aria-label="Market summary">
          <SummaryCard title={regionLabel ? `${regionLabel} & Bitcoin` : 'Top markets'} list={topList} />
          <SummaryCard title="Top gainers" list={gainers} />
          <SummaryCard title="Top losers" list={losers} />
          <SummaryCard title="Most traded" list={active} />
        </section>

        {/* SEKMELER + ARAMA */}
        <section className="mt-10">
          <div className={`flex flex-wrap items-center justify-between gap-4 border-b ${line}`}>
            <div className="flex gap-5 overflow-x-auto font-sans text-[15px]" style={{ scrollbarWidth: 'none' }} role="tablist" aria-label="Asset class">
              {cats.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  aria-selected={cat === c.key}
                  onClick={() => { setCat(c.key); setSort(null); }}
                  className={`relative pb-3 whitespace-nowrap cursor-pointer transition-colors ${cat === c.key ? `${strong} font-semibold` : `${muted} hover:text-red-600`}`}
                >
                  {c.key === 'local' ? regionLabel : c.label}
                  {cat === c.key && <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-5 h-[3px] rounded-full bg-red-600" />}
                </button>
              ))}
            </div>
            <label className={`flex items-center gap-2 mb-3 h-9 px-3 rounded-lg w-full sm:w-64 ${darkMode ? 'bg-neutral-900' : 'bg-gray-100'}`}>
              <svg className={`w-4 h-4 flex-none ${muted}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-5.2-5.2m2.2-5.3a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search markets"
                aria-label="Search markets"
                className={`flex-1 min-w-0 bg-transparent outline-none font-sans text-[13px] ${darkMode ? 'placeholder-neutral-500' : 'placeholder-gray-500'}`}
              />
            </label>
          </div>

          {/* TABLO */}
          <div className="overflow-x-auto mt-2">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className={`border-b ${line}`}>
                  <th className="w-8" />
                  <SortTh k="name" label="Name" className="text-left" />
                  <SortTh k="price" label="Price" className="text-right" />
                  <SortTh k="chg" label={`${PERIODS.find((p) => p.key === period)!.label} change`} className="text-right" />
                  <th className={`hidden lg:table-cell font-sans text-[11px] font-medium ${muted} py-3 px-2 text-left`}>Day range</th>
                  <SortTh k="vol" label="24h volume" className="text-right hidden md:table-cell" />
                  <SortTh k="cap" label="Market cap" className="text-right hidden md:table-cell" />
                  <th className={`hidden sm:table-cell font-sans text-[11px] font-medium ${muted} py-3 px-2 text-right`}>Last 7 days</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((a) => {
                  const c = chgOf(a);
                  const good = isBond(a) ? c <= 0 : c >= 0;
                  const rg = dayRange(a);
                  return (
                    <tr key={a.id} className={`border-b ${line} transition-colors ${darkMode ? 'hover:bg-neutral-900' : 'hover:bg-gray-50'}`}>
                      <td className="py-3 pl-1">
                        <button
                          type="button"
                          onClick={() => toggleFav(a.id)}
                          aria-label={favs.includes(a.id) ? `Remove ${a.name} from favorites` : `Add ${a.name} to favorites`}
                          aria-pressed={favs.includes(a.id)}
                          className={`text-[15px] leading-none cursor-pointer ${favs.includes(a.id) ? 'text-amber-400' : `${muted} hover:text-amber-400`}`}
                        >
                          {favs.includes(a.id) ? '★' : '☆'}
                        </button>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-3">
                          {a.rank && cat === 'crypto' && <span className={`font-mono text-[11px] w-6 text-right ${muted}`}>{a.rank}</span>}
                          <Icon a={a} />
                          <div className="font-sans leading-tight">
                            <span className={`font-semibold text-[14px] ${strong}`}>{a.sym}</span>{' '}
                            <span className={`text-[12px] ${muted}`}>{a.name}</span>
                            {isLocal(a) && regionLabel && (
                              <span className="ml-2 align-middle font-mono text-[9px] font-bold uppercase tracking-wider text-red-600 border border-red-600/40 rounded px-1 py-px">Local</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className={`py-3 px-2 text-right font-mono text-[14px] tabular-nums ${strong}`}>{fmtPrice(a)}</td>
                      <td className={`py-3 px-2 text-right font-mono text-[14px] tabular-nums ${good ? up : down}`}>{fmtChg(a, c)}</td>
                      <td className="hidden lg:table-cell py-3 px-2">
                        <div className="w-28">
                          <div className={`relative h-1 rounded-full ${darkMode ? 'bg-neutral-700' : 'bg-gray-200'}`}>
                            <span className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-600" style={{ left: `calc(${rg.pos * 100}% - 4px)` }} />
                          </div>
                        </div>
                      </td>
                      <td className={`hidden md:table-cell py-3 px-2 text-right font-mono text-[13px] tabular-nums ${strong}`}>{fmtBig(a.vol)}</td>
                      <td className={`hidden md:table-cell py-3 px-2 text-right font-mono text-[13px] tabular-nums ${strong}`}>{fmtBig(a.cap)}</td>
                      <td className="hidden sm:table-cell py-2 px-2">
                        <div className="flex justify-end">
                          <Spark data={series(a)} up={isBond(a) ? a.d7 <= 0 : a.d7 >= 0} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {pageCount > 1 && (
              <nav className="flex items-center justify-center gap-1.5 pt-6 font-mono text-xs" aria-label="Pages">
                <button type="button" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} className={`w-9 h-9 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${line}`} aria-label="Previous page">‹</button>
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPage(i)}
                    aria-current={i === page ? 'page' : undefined}
                    className={`w-9 h-9 rounded-lg font-bold cursor-pointer ${i === page ? 'bg-red-600 text-white' : `border ${line} ${muted} hover:text-red-600`}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button type="button" onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))} disabled={page === pageCount - 1} className={`w-9 h-9 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${line}`} aria-label="Next page">›</button>
              </nav>
            )}
            {showsCrypto && live && (
              <p className={`pt-4 text-right font-sans text-[11px] ${muted}`}>
                Crypto data provided by{' '}
                <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-red-600">CoinGecko</a>
              </p>
            )}
            {rows.length === 0 && (
              <p className={`py-14 text-center font-sans text-sm ${muted}`}>
                {cat === 'favorites' ? 'Tap the ☆ next to a market to add it to your favorites.' : `No markets match “${query}”.`}
              </p>
            )}
          </div>
        </section>

        {/* ENDEKS ISI HARİTASI */}
        <section className="mt-14">
          <div className={`flex justify-between items-center pb-2 mb-5 border-b ${darkMode ? 'border-neutral-700' : 'border-black'}`}>
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12" />
              <h2 className={`text-xl font-bold font-sans tracking-tight uppercase ${strong}`}>World indices</h2>
            </div>
            <span className={`font-mono text-[11px] ${muted}`}>{PERIODS.find((p) => p.key === period)!.label} change</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            {indicesHeat.map((a) => {
              const v = chgOf(a);
              const alpha = Math.min(1, 0.18 + Math.abs(v) / (period === 'd1' ? 1.2 : period === 'd7' ? 3 : 6) * 0.6);
              const bg = v >= 0 ? `rgba(22,163,74,${alpha})` : `rgba(220,38,38,${alpha})`;
              return (
                <div key={a.id} className="rounded-md p-3 min-h-[78px] flex flex-col justify-between font-sans" style={{ background: bg }}>
                  <span className={`text-[12px] font-semibold ${alpha > 0.5 ? 'text-white' : strong}`}>{a.name}</span>
                  <span className={`font-mono text-[15px] font-bold tabular-nums ${alpha > 0.5 ? 'text-white' : strong}`}>{fmtChg(a, v)}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* EKONOMİ HABERLERİNE DÖNÜŞ */}
        <div className={`mt-14 rounded-xl border p-6 flex flex-wrap items-center justify-between gap-4 ${card}`}>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-red-600">Economy</p>
            <p className={`mt-1 font-serif text-[22px] leading-snug ${strong}`}>The stories behind the numbers</p>
          </div>
          <Link href="/category/economy" className="bg-red-600 hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-xs">
            Read Economy news →
          </Link>
        </div>

      </main>
    </SiteShell>
  );
}

// Gündemdeki isimlerin biyografileri ("people" tablosu; robot/lib/people.mjs yazar). Yalnızca sunucuda.
import type { Person, PersonBiography } from '@/app/[lang]/category/[slug]/categoryData';

const URL_BASE = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY || '';

type Bio = { name?: string; role?: string; summary?: string; body?: string };
type Row = { slug: string; name: string; image_url: string | null; born: string | null; country: string | null; category: string; bios: Record<string, Bio>; created_at: string; wiki_url: string | null };

async function rest<T>(path: string): Promise<T | null> {
  if (!URL_BASE || !KEY) return null;
  try {
    const res = await fetch(`${URL_BASE}/rest/v1/${path}`, { headers: { apikey: KEY }, next: { revalidate: 600 } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

const COLS = 'slug,name,image_url,born,country,category,bios,created_at,wiki_url';
const LABEL: Record<string, string> = {
  en: 'IN THE NEWS', tr: 'GÜNDEMDEKİ İSİM', de: 'IM GESPRÄCH', fr: 'À LA UNE', es: 'EN EL FOCO', pt: 'EM DESTAQUE', ar: 'في الأخبار',
};

function bioOf(r: Row, lang: string): Bio {
  return r.bios?.[lang]?.body ? r.bios[lang] : r.bios?.en || {};
}

export function toPerson(r: Row, lang: string): Person {
  const b = bioOf(r, lang);
  return {
    label: LABEL[lang] || LABEL.en,
    img: r.image_url || '',
    alt: b.name || r.name,
    name: b.name || r.name,
    role: b.role || '',
    bio: b.summary || '',
    slug: r.slug,
    wiki: r.wiki_url || undefined,
  };
}

export function toBiography(r: Row, lang: string): PersonBiography {
  const b = bioOf(r, lang);
  return {
    slug: r.slug,
    href: `/biography/${r.slug}`,
    person: toPerson(r, lang),
    birthYear: r.born || undefined,
    country: r.country || undefined,
    categoryTitle: 'Biographies',
    categorySlug: 'biographies',
    subtitle: [b.role, b.summary].filter(Boolean).join('. '),
    date: r.created_at.slice(0, 16),
    source: 'Wikipedia',
    content: (b.body || '').split(/\n+/).map((p) => p.trim()).filter(Boolean),
  };
}

// Kategori sayfasının kişi kutusu: o konudaki en yeni kişi (yoksa en yeni herhangi biri)
const PAGE_CATS: Record<string, string[]> = {
  world: ['world', 'politics'], politics: ['politics', 'world'], economy: ['economy'], tech: ['tech', 'science'], ai: ['tech', 'science'],
  entertainment: ['entertainment', 'culture'], movies: ['entertainment'], 'tv-series': ['entertainment'], 'tv-shows': ['entertainment'],
  'art-culture': ['culture', 'entertainment'], lifestyle: ['culture', 'entertainment', 'sports'], travel: ['culture', 'world'],
  gastronomy: ['culture'], 'the-feed': ['tech', 'entertainment'], popular: [], 'human-stories': [], latest: [],
};

export async function getPagePerson(pageSlug: string, lang: string): Promise<Person | null> {
  const rows = await rest<Row[]>(`people?select=${COLS}&order=created_at.desc&limit=60`);
  if (!rows?.length) return null;
  const cats = PAGE_CATS[pageSlug] || [];
  const r = rows.find((x) => cats.includes(x.category) && x.image_url) || rows.find((x) => x.image_url) || rows[0];
  return toPerson(r, lang);
}

export async function getPersonBiography(slug: string, lang: string): Promise<PersonBiography | null> {
  const rows = await rest<Row[]>(`people?select=${COLS}&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  return rows?.[0] ? toBiography(rows[0], lang) : null;
}

export async function getRecentPeople(lang: string, n = 24): Promise<PersonBiography[]> {
  const rows = await rest<Row[]>(`people?select=${COLS}&order=created_at.desc&limit=${n}`);
  return (rows || []).map((r) => toBiography(r, lang));
}

// Biyografiler sayfasının listesi: yalnızca metni yazılmış kişiler, isme göre alfabetik
export async function getBiographyList(lang: string) {
  const rows = await rest<Row[]>(`people?select=${COLS}&order=name.asc&limit=1000`);
  return (rows || [])
    .filter((r) => r.image_url && (r.bios?.[lang]?.body || r.bios?.en?.body))
    .map((r) => {
      const p = toPerson(r, lang);
      return { slug: r.slug, name: p.name, profession: p.role || '', birthYear: r.born || '', country: r.country || '', img: p.img };
    })
    .sort((a, b) => a.name.localeCompare(b.name, lang))
    .map((x, i) => ({ id: i + 1, ...x }));
}

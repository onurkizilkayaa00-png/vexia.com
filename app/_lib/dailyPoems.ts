// Günün şiirleri ("daily_poems" tablosu; robot/lib/poems.mjs yazar). Yalnızca sunucuda.
import type { Poem } from '@/app/_components/poetryData';

const URL_BASE = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY || '';

type Row = { slug: string; lang: string; title: string; poet: string; poet_slug: string; text: string; intro: string | null; theme: string | null; source_url: string; shown_on: string };
export type DailyPoem = Poem & { lang: string; intro?: string; sourceUrl: string };

async function rest<T>(path: string): Promise<T | null> {
  if (!URL_BASE || !KEY) return null;
  try {
    const res = await fetch(`${URL_BASE}/rest/v1/${path}`, { headers: { apikey: KEY }, next: { revalidate: 600 } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

function toPoem(r: Row): DailyPoem {
  const lines = r.text.split('\n').filter((l) => l.trim());
  return {
    slug: r.slug,
    title: r.title,
    poet: r.poet,
    poetSlug: r.poet_slug,
    lines: lines.slice(0, 4).join('\n'),
    fullText: r.text,
    theme: r.theme || 'Poetry',
    readTime: `${Math.max(1, Math.round(r.text.split(/\s+/).length / 150))} min`,
    lang: r.lang,
    intro: r.intro || undefined,
    sourceUrl: r.source_url,
  };
}

const COLS = 'slug,lang,title,poet,poet_slug,text,intro,theme,source_url,shown_on';

// Ana sayfa: o dilin en yeni 3 şiiri (bugünün şiirleri)
export async function getDailyPoems(lang: string, n = 3): Promise<DailyPoem[]> {
  const rows = await rest<Row[]>(`daily_poems?select=${COLS}&lang=eq.${encodeURIComponent(lang)}&order=shown_on.desc,created_at.desc&limit=${n}`);
  return (rows || []).map(toPoem);
}

export async function getDailyPoem(slug: string): Promise<DailyPoem | null> {
  const rows = await rest<Row[]>(`daily_poems?select=${COLS}&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  return rows?.[0] ? toPoem(rows[0]) : null;
}

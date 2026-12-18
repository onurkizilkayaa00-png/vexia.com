import { isSharpImage } from './imageSize';

// Robotun yazdığı haberleri ve Shorts videolarını Supabase'den okur (yalnızca sunucuda çalışır).
// Vercel ortam değişkenleri: SUPABASE_URL ve SUPABASE_PUBLISHABLE_KEY.
// Değişkenler yoksa ya da veritabanına ulaşılamazsa boş döner; sayfa eski örnek içerikle açılır.

const URL_BASE = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY || '';

export const LIVE_REVALIDATE = 300; // saniye: sayfalar en geç 5 dakikada bir tazelenir

export type LiveSource = { name: string; url: string };

export type LiveStory = {
  id: string;
  scope: 'world' | 'local' | 'entertainment' | 'human';
  country: string | null;
  category: string;
  importance: number;
  image: string | null;
  focusX: number;
  hasFocus: boolean;
  focusY: number;
  imageCredit: string | null;
  sources: LiveSource[];
  sourceCount: number;
  indexable: boolean;
  publishedAt: string;
  updatedAt: string;
  lang: string;
  slug: string;
  title: string;
  summary: string;
  tag: string | null;
  body: string | null;
};

export type LiveShort = {
  id: string;
  title: string;
  channel: string;
  category: string;
  date: string;
};

export function liveEnabled() {
  return Boolean(URL_BASE && KEY);
}

async function rest<T>(path: string, revalidate = LIVE_REVALIDATE): Promise<T | null> {
  if (!liveEnabled()) return null;
  try {
    const res = await fetch(`${URL_BASE}/rest/v1/${path}`, {
      headers: { apikey: KEY, accept: 'application/json' },
      next: { revalidate },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

const STORY_COLS =
  'id,scope,country,category,importance,image_url,image_focus_x,image_focus_y,image_credit,sources,source_count,indexable,published_at,updated_at';
const TR_COLS = 'lang,slug,title,summary,tag,body';

type Row = {
  id: string;
  scope: LiveStory['scope'];
  country: string | null;
  category: string;
  importance: number;
  image_url: string | null;
  image_focus_x: number | null;
  image_focus_y: number | null;
  image_credit: string | null;
  sources: LiveSource[] | null;
  source_count: number;
  indexable: boolean;
  published_at: string;
  updated_at: string;
  story_translations: { lang: string; slug: string; title: string; summary: string; tag: string | null; body: string | null }[];
};

function toStory(r: Row, lang?: string): LiveStory | null {
  const t = r.story_translations.find((x) => x.lang === lang) || r.story_translations[0];
  if (!t) return null;
  return {
    id: r.id,
    scope: r.scope,
    country: r.country,
    category: r.category,
    importance: r.importance,
    image: r.image_url,
    focusX: r.image_focus_x ?? 0.5,
    // 0.5 / 0.4 veritabanının varsayılanı: robot henüz odak bulmamış
    hasFocus: r.image_focus_x != null && !(r.image_focus_x === 0.5 && Math.abs((r.image_focus_y ?? 0.4) - 0.4) < 0.001),
    focusY: r.image_focus_y ?? 0.4,
    imageCredit: r.image_credit,
    sources: (Array.isArray(r.sources) ? r.sources : []).filter((x, i, a) => x?.url && a.findIndex((y) => y.name === x.name) === i),
    sourceCount: r.source_count,
    indexable: r.indexable,
    publishedAt: r.published_at,
    updatedAt: r.updated_at,
    lang: t.lang,
    slug: t.slug,
    title: t.title,
    summary: t.summary,
    tag: t.tag,
    body: t.body,
  };
}

// Flaş haber puanı: önem + kaynak sayısı, saat geçtikçe düşer
function flashScore(s: LiveStory) {
  const hours = Math.max(0, (Date.now() - new Date(s.publishedAt).getTime()) / 3600000);
  // Saat başına 5 puan düşer: büyük ama eski haber yeni gelişmelerin önünü uzun süre kesmesin
  return s.importance + Math.min(s.sourceCount, 5) * 4 + (s.image ? 10 : 0) - hours * 5;
}

async function storiesFor(lang: string, filter: string, hours: number, limit = 30): Promise<LiveStory[]> {
  const step = 10 * 60000;
  const since = new Date(Math.floor((Date.now() - hours * 3600000) / step) * step).toISOString();
  const rows = await rest<Row[]>(
    `stories?select=${STORY_COLS},story_translations!inner(${TR_COLS})` +
      `&story_translations.lang=eq.${lang}&status=eq.published&${filter}` +
      `&published_at=gte.${since}&order=published_at.desc&limit=${limit}`
  );
  return (rows || []).map((r) => toStory(r, lang)).filter((s): s is LiveStory => !!s);
}

// Bir dildeki tüm haberler (kategori sayfaları için)
export function storiesInLang(lang: string, hours: number, limit: number) {
  return storiesFor(lang, 'scope=in.(world,entertainment,local,human)', hours, limit);
}

// Yeterli haber yoksa zaman aralığını genişlet
// Spor haberleri şimdilik ana sayfada ve listelerde görünmez (geri açmak için SPORTS_ON = true)
const SPORTS_ON = false;
const noSports = (l: LiveStory[]) => (SPORTS_ON ? l : l.filter((s) => s.category !== 'sports'));

async function recent(lang: string, filter: string, need: number) {
  for (const hours of [24, 72, 24 * 14]) {
    const list = noSports(await storiesFor(lang, filter, hours));
    if (list.length >= need || hours === 24 * 14) return list.sort((a, b) => flashScore(b) - flashScore(a));
  }
  return [];
}

export type HomeSections = {
  fashionWomen: LiveStory[];
  fashionMen: LiveStory[];
  entertainment: LiveStory[];
  feed: LiveStory[];
  lifestyle: LiveStory[];
  economy: LiveStory[];
  human: LiveStory[];
};

export type HomeLive = {
  hero: LiveStory | null;
  left: LiveStory[];
  right: LiveStory[];
  latest: LiveStory[];
  shorts: LiveShort[];
  sections: HomeSections;
};

// Son 3 gündeki tüm haberler (bu dilde yazılmış olanlar; yerel haberler yalnızca kendi dilinde vardır)
export async function getPool(lang: string): Promise<LiveStory[]> {
  const list = noSports(await storiesFor(lang, 'scope=in.(world,entertainment,local,human)', 72, 150));
  return list.sort((a, b) => flashScore(b) - flashScore(a));
}

// İnsan hikâyeleri yalnızca kendi bölümünde görünür
const SECTION_RULES: [keyof HomeSections, number, (s: LiveStory) => boolean][] = [
  ['human', 5, (s) => s.scope === 'human'],
  ['fashionWomen', 1, (s) => s.category === 'fashion-women'],
  ['fashionMen', 1, (s) => s.category === 'fashion-men'],
  ['entertainment', 9, (s) => s.scope === 'entertainment' || ['entertainment', 'movies', 'tv-series', 'music', 'celebrity'].includes(s.category)],
  ['economy', 6, (s) => ['economy', 'business'].includes(s.category)],
  ['feed', 9, (s) => ['tech', 'ai', 'science', 'culture', 'music', 'celebrity'].includes(s.category)],
  ['lifestyle', 8, (s) => ['lifestyle', 'travel', 'health', 'culture', 'environment', 'science', 'tech'].includes(s.category)],
  ['human', 5, (s) => s.scope !== 'human' && !s.category.startsWith('fashion')],
];

// Bölümlere dağıt: her haber tek bir bölümde, görselli olanlar önce
function splitSections(pool: LiveStory[], used: Set<string>, usedImages = new Set<string>()): HomeSections {
  const out = { fashionWomen: [], fashionMen: [], entertainment: [], feed: [], lifestyle: [], economy: [], human: [] } as HomeSections;
  const ordered = [...pool.filter((s) => s.image), ...pool.filter((s) => !s.image)];
  // İnsan hikâyeleri: günün 5 hikâyesi (en son yazılan 5), gün boyu aynı kalır
  const humanBatch = pool
    .filter((s) => s.scope === 'human')
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, 5);
  for (const s of humanBatch) {
    out.human.push(s);
    used.add(s.id);
  }
  for (const [key, max, rule] of SECTION_RULES) {
    for (const s of ordered) {
      if (s.scope === 'human' && key !== 'human') continue;
      if (out[key].length >= max) break;
      if (used.has(s.id) || !rule(s) || (s.image && usedImages.has(s.image))) continue;
      out[key].push(s);
      used.add(s.id);
      if (s.image) usedImages.add(s.image);
    }
  }
  return out;
}

// Ana sayfa: manşet (ziyaretçinin dilindeki ülkenin flaş haberi), solda 2 dünya, sağda 2 magazin
// country: ziyaretçinin ülke sürümü (tr, de... ya da İngilizcede gb / us). Yoksa dünya sürümü.
export async function getHomeLive(lang: string, country?: string): Promise<HomeLive> {
  const edition = country || (lang === 'en' ? '' : lang);
  let [world, ent, local, shorts, pool] = await Promise.all([
    recent(lang, 'scope=eq.world', 3),
    recent(lang, 'scope=eq.entertainment', 2),
    edition ? recent(lang, `scope=eq.local&country=eq.${edition}`, 1) : Promise.resolve([] as LiveStory[]),
    getShorts(lang),
    getPool(lang),
  ]);
  // Başka ülkenin yerel haberleri bu sürümde görünmez (ör. ABD sayfasında İngiltere gündemi)
  pool = pool.filter((s) => s.scope !== 'local' || s.country === edition);

  const withImage = (l: LiveStory[]) => l.filter((s) => s.image);
  // Moda haberleri yalnızca Yaşam bölümündeki kutularında görünür
  world = world.filter((s) => !s.category.startsWith('fashion'));
  // Manşet: son 6 saatteki en güçlü haber; yoksa eldeki en iyisi
  const fresh = (l: LiveStory[]) => l.filter((s) => Date.now() - new Date(s.publishedAt).getTime() < 6 * 3600000);
  // Yerel manşet: son 6 saatin en yeni yerel haberi (yeni haber gelince manşet hemen değişir)
  const newest = (l: LiveStory[]) => [...l].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
  // Manşet görseli net olmalı: en az 900 px genişlikte ve bulanık olmayan (dosyası yeterince büyük) ilk aday
  // Sıra: ülkenin son 6 saatteki haberleri, sonra ülkenin son 24 saati (anlık olmasa da net görselli ülke haberi), sonra dünya
  // Manşet "flaş haber"dir: spor, magazin ve moda manşete çıkmaz (spor ve magazinin kendi bölümleri var)
  const flashOk = (l: LiveStory[]) => l.filter((s) => !/^(sports|entertainment|movies|tv-series|music|celebrity|fashion|lifestyle|food|travel)/.test(s.category));
  const candidates = [...withImage(newest(flashOk(fresh(local)))), ...withImage(newest(flashOk(local))), ...withImage(flashOk(fresh(world))), ...withImage(flashOk(world)), ...withImage(newest(fresh(local))), ...withImage(world)]
    .filter((s, i, a) => a.findIndex((x) => x.id === s.id) === i)
    .slice(0, 10);
  let hero: LiveStory | null = null;
  for (const c of candidates) {
    if (await isSharpImage(c.image as string)) {
      hero = c;
      break;
    }
  }
  hero = hero || candidates[0] || local[0] || world[0] || null;
  const used = new Set(hero ? [hero.id] : []);
  const usedImages = new Set(hero?.image ? [hero.image] : []);
  // Aynı haber ya da aynı görsel iki kez çıkmasın
  const pick = (l: LiveStory[], n: number) => {
    const out: LiveStory[] = [];
    for (const s of [...withImage(l), ...l]) {
      if (out.length >= n) break;
      if (used.has(s.id) || (s.image && usedImages.has(s.image))) continue;
      out.push(s);
      used.add(s.id);
      if (s.image) usedImages.add(s.image);
    }
    return out;
  };
  // Dünya haberi yetmezse sol sütun diğer güncel haberlerle (ekonomi, teknoloji...) tamamlanır
  const left = pick(world, 2);
  if (left.length < 2) left.push(...pick(pool.filter((s) => s.scope !== 'entertainment' && s.scope !== 'human'), 2 - left.length));
  const right = pick(ent, 2);
  if (right.length < 2) right.push(...pick(pool.filter((s) => s.scope !== 'human'), 2 - right.length));
  // Latest: en yeni 10 haber (manşettekiler hariç)
  const latest = [...pool]
    .filter((s) => !used.has(s.id))
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, 10);
  const sections = splitSections(pool, new Set(used), usedImages);
  return { hero, left, right, latest, shorts, sections };
}

// Haber sayfasının altı: en çok öne çıkan diğer haberler ve Shorts
export type StoryLink = { slug: string; title: string; image: string | null };
export type ArticleExtras = { popular: LiveStory[]; shorts: LiveShort[]; prev?: StoryLink | null; next?: StoryLink | null };

export async function getArticleExtras(lang: string, excludeId?: string, pre?: Promise<[LiveStory[], LiveShort[]]>): Promise<ArticleExtras> {
  // pre: sayfa, haberi bulmayı beklemeden bu iki veriyi önceden başlatmış olabilir (aynı anda çalışırlar)
  const [pool, shorts] = await (pre ?? Promise.all([getPool(lang), getShorts(lang)]));
  const others = pool.filter((s) => s.id !== excludeId);
  const seen = new Set<string>();
  const popular = [...others.filter((s) => s.image), ...others.filter((s) => !s.image)]
    .filter((s) => !s.image || (!seen.has(s.image) && !!seen.add(s.image)))
    .slice(0, 9);
  // Kaydırarak gezinme: haberler yeniden eskiye sabit sırada (geri kaydırınca aynı habere dönülür)
  const seq = pool.filter((s) => s.image).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const at = excludeId ? seq.findIndex((s) => s.id === excludeId) : -1;
  const link = (s?: LiveStory): StoryLink | null => (s ? { slug: s.slug, title: s.title, image: s.image } : null);
  const next = link(at >= 0 ? seq[at + 1] || seq[0] : seq[0]);
  const prev = link(at > 0 ? seq[at - 1] : undefined);
  return { popular, shorts, prev, next };
}

// Haber sayfası: adres (slug) hangi dilde olursa olsun haberi bulur, istenen dildeki çeviriyi döner.
export async function getStoryBySlug(lang: string, slug: string): Promise<LiveStory | null> {
  const safe = encodeURIComponent(slug);
  const hit = await rest<{ story_id: string }[]>(`story_translations?select=story_id&slug=eq.${safe}&limit=1`);
  const id = hit?.[0]?.story_id;
  if (!id) return null;
  return getStoryById(id, lang);
}

export async function getStoryById(id: string, lang: string, revalidate = LIVE_REVALIDATE): Promise<LiveStory | null> {
  const rows = await rest<Row[]>(
    `stories?select=${STORY_COLS},story_translations(${TR_COLS})&id=eq.${encodeURIComponent(id)}&status=eq.published&limit=1`,
    revalidate
  );
  return rows?.[0] ? toStory(rows[0], lang) : null;
}

// Haberin diğer dillerdeki adresleri (dil değiştirici ve hreflang için)
export async function getStorySlugs(id: string): Promise<Record<string, string>> {
  const rows = await rest<{ lang: string; slug: string }[]>(`story_translations?select=lang,slug&story_id=eq.${encodeURIComponent(id)}`);
  return Object.fromEntries((rows || []).map((r) => [r.lang, r.slug]));
}

// Site haritası: son 7 günün Google'a açık (2+ kaynaklı) haberleri, tüm dillerdeki adresleriyle
export async function getSitemapStories(): Promise<{ id: string; updatedAt: string; slugs: Record<string, string> }[]> {
  const step = 60 * 60000;
  const since = new Date(Math.floor((Date.now() - 7 * 24 * 3600000) / step) * step).toISOString();
  const rows = await rest<{ story_id: string; lang: string; slug: string; stories: { updated_at: string } }[]>(
    `story_translations?select=story_id,lang,slug,stories!inner(updated_at,published_at,status)` +
      `&stories.status=eq.published&stories.published_at=gte.${since}&limit=5000`,
    3600
  );
  const byId = new Map<string, { id: string; updatedAt: string; slugs: Record<string, string> }>();
  for (const r of rows || []) {
    const e = byId.get(r.story_id) || { id: r.story_id, updatedAt: r.stories.updated_at, slugs: {} };
    e.slugs[r.lang] = r.slug;
    byId.set(r.story_id, e);
  }
  return [...byId.values()];
}

// ---------------------------------------------------------------- Shorts
// Ana sayfadaki 50 kutu: kategori başına kota, kategoriler sırayla serpiştirilir.
export const SHORTS_MIX: Record<string, number> = {
  fishing: 6, news: 4, sports: 5, finance: 4, crypto: 4, tech: 5, science: 4, nature: 5, food: 4, cars: 4, beauty: 5,
};

type ShortRow = { video_id: string; title: string; titles?: Record<string, string> | null; lang?: string | null; channel_name: string; category: string; published_at: string | null; fetched_at: string };

// Saate bağlı karıştırma (aynı saat içinde herkes aynı sırayı görür)
function shuffle<T>(list: T[], seed: number): T[] {
  const a = [...list];
  let x = seed % 2147483647 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    x = (x * 48271) % 2147483647;
    const j = x % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Bir kategori sayfasının Shorts'ları: yalnızca o konunun videoları (en fazla 50).
// Sayfanın dilindeki kanallar önce; diğerlerinin başlıkları sayfanın diline çevrilmiş.
export async function getCategoryShorts(lang: string, cats: string[], max = 50): Promise<LiveShort[]> {
  if (!cats.length) return [];
  const q = (cols: string) => rest<ShortRow[]>(`shorts?select=${cols}&category=in.(${cats.join(',')})&order=published_at.desc.nullslast&limit=1000`);
  const all =
    (await q('video_id,title,titles,lang,channel_name,category,published_at,fetched_at')) ||
    (await q('video_id,title,channel_name,category,published_at,fetched_at'));
  if (!all?.length) return [];
  // Kanallar sırayla karıştırılır: her kanaldan en fazla 5 video (ör. 10 kanal x 5 = 50), tek kanal listeyi doldurmaz
  const roundRobin = (rows: ShortRow[]) => {
    const by = new Map<string, ShortRow[]>();
    for (const r of rows) {
      const l = by.get(r.channel_name) || [];
      if (l.length < 5) by.set(r.channel_name, [...l, r]);
    }
    const qs = [...by.values()];
    const res: ShortRow[] = [];
    while (qs.some((x) => x.length)) for (const x of qs) { const v = x.shift(); if (v) res.push(v); }
    return res;
  };
  const mine = lang === 'en' ? [] : roundRobin(all.filter((r) => r.lang === lang));
  // Sayfanın dilinde yeterince video varsa yalnızca onlar; yoksa dünya kanalları (başlıkları çevrilmiş) eklenir
  const world = mine.length >= 20 ? [] : roundRobin(all.filter((r) => !r.lang || r.lang === 'en'));
  const out: LiveShort[] = [];
  for (const r of [...mine, ...world]) {
    if (out.length >= max) break;
    const title = r.lang === lang ? r.title : (lang !== 'en' && r.titles?.[lang]) || r.title;
    out.push({ id: r.video_id, title, channel: r.channel_name, category: r.category, date: r.published_at || r.fetched_at });
  }
  return out;
}

export async function getShorts(lang = 'en'): Promise<LiveShort[]> {
  const q = (cols: string) => rest<ShortRow[]>(`shorts?select=${cols}&order=published_at.desc.nullslast&limit=800`);
  // Dil / çeviri sütunları henüz eklenmediyse eski haliyle oku
  const all =
    (await q('video_id,title,titles,lang,channel_name,category,published_at,fetched_at')) ||
    (await q('video_id,title,titles,channel_name,category,published_at,fetched_at')) ||
    (await q('video_id,title,channel_name,category,published_at,fetched_at'));
  if (!all?.length) return [];
  const hourSeed = Math.floor(Date.now() / 3600000);

  // Sayfanın dilindeki kanalların videoları önce (kanal başına en yeni 4, kanallar karışık)
  const localRows = lang === 'en' ? [] : all.filter((r) => r.lang === lang);
  const local: LiveShort[] = [];
  {
    const byChannel = new Map<string, LiveShort[]>();
    for (const r of localRows) {
      const l = byChannel.get(r.channel_name) || [];
      if (l.length >= 8) continue;
      l.push({ id: r.video_id, title: r.title, channel: r.channel_name, category: r.category, date: r.published_at || r.fetched_at });
      byChannel.set(r.channel_name, l);
    }
    const qs = shuffle([...byChannel.values()], hourSeed);
    while (local.length < 40 && qs.some((x) => x.length)) for (const x of qs) { const v = x.shift(); if (v) local.push(v); }
  }
  // Sayfanın dilinde yeterince video varsa yalnızca onlar gösterilir
  if (local.length >= 10) return local;

  // Geri kalanı: dünya kanallarının kategori karışımı (başlıklar sayfanın diline çevrilmiş)
  const rows = all.filter((r) => !r.lang || r.lang === 'en');

  const byCat = new Map<string, LiveShort[]>();
  const perChannel = new Map<string, number>();
  for (const r of rows) {
    // Her kanalın en yeni 6 videosu havuza girer
    const n = perChannel.get(r.channel_name) || 0;
    if (n >= 6) continue;
    perChannel.set(r.channel_name, n + 1);
    const list = byCat.get(r.category) || [];
    list.push({ id: r.video_id, title: (lang !== 'en' && r.titles?.[lang]) || r.title, channel: r.channel_name, category: r.category, date: r.published_at || r.fetched_at });
    byCat.set(r.category, list);
  }

  // Her saat havuzdan farklı videolar ve farklı sıra (en yeni 2 video her zaman listede)
  const queues = Object.entries(SHORTS_MIX).map(([cat, quota], ci) => {
    const pool = byCat.get(cat) || [];
    const head = pool.slice(0, 2);
    const rest = shuffle(pool.slice(2), hourSeed * 31 + ci);
    return shuffle([...head, ...rest.slice(0, Math.max(0, quota - head.length))], hourSeed + ci * 7);
  });
  const out: LiveShort[] = [...local.slice(0, 25)];
  for (let round = 0; out.length < 50 && queues.some((q) => q.length); round++) {
    for (const q of queues) {
      const v = q.shift();
      if (v) out.push(v);
      if (out.length >= 50) break;
    }
  }
  return out;
}

export { categoryHref } from './categoryHref';

// Tek bir Shorts videosu (kendi sayfası /shorts/[id] için)
export async function getShortById(id: string, lang: string): Promise<LiveShort | null> {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
  const q = (cols: string) => rest<ShortRow[]>(`shorts?select=${cols}&video_id=eq.${id}&limit=1`);
  const rows =
    (await q('video_id,title,titles,channel_name,category,published_at,fetched_at')) ||
    (await q('video_id,title,channel_name,category,published_at,fetched_at'));
  const r = rows?.[0];
  if (!r) return null;
  return { id: r.video_id, title: (lang !== 'en' && r.titles?.[lang]) || r.title, channel: r.channel_name, category: r.category, date: r.published_at || r.fetched_at };
}

/* Arama: yazılan kelimeyi (en uzun kelime) yayındaki haberlerin başlık ve özetinde arar, en yeniler önde.
   Türkçede ğ ü ş ı ö ç harfleri yazılmasa da bulunur (ilike'ın tek karakter joker'i "_" kullanılır). */
export async function searchStories(lang: string, q: string, limit = 80): Promise<LiveStory[]> {
  const tokens = q.toLowerCase().split(/[\s,.;:!?"'()]+/).filter((t) => t.length >= 2);
  if (!tokens.length) return [];
  const t = [...tokens].sort((a, b) => b.length - a.length)[0].replace(/[*%\\]/g, '');
  const pat = (lang === 'tr' ? t.replace(/[gğuüsşıioöcç]/g, '_') : t) || t;
  const e = encodeURIComponent(pat);
  const rows = await rest<Row[]>(
    `stories?select=${STORY_COLS},story_translations!inner(${TR_COLS})` +
      `&story_translations.lang=eq.${lang}&status=eq.published` +
      `&story_translations.or=(title.ilike.*${e}*,summary.ilike.*${e}*)` +
      `&order=published_at.desc&limit=${limit}`,
    120
  );
  return (rows || []).map((r) => toStory(r, lang)).filter((s): s is LiveStory => !!s);
}

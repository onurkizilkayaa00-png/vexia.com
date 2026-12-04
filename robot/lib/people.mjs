// Gündemdeki isimlerin biyografileri ("people" tablosu).
// Son 24 saatin haberlerinden tanınmış kişileri seçer, Wikipedia'daki bilgilerinden
// 7 dilde kısa biyografi yazar. Sitedeki kişi kutuları ve /biography/[slug] sayfaları bunları gösterir.

import { db } from './db.mjs';
import { slugify } from './util.mjs';

const UA = 'TheVexiaBot/1.0 (https://www.thevexia.com; news site biographies)';
const LANGS = { en: 'English', tr: 'Turkish', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese (Brazilian)', ar: 'Arabic' };
const CATS = ['world', 'politics', 'economy', 'tech', 'entertainment', 'sports', 'culture', 'science'];

async function wiki(title) {
  const t = encodeURIComponent(title.replace(/ /g, '_'));
  const sum = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${t}`, { headers: { 'user-agent': UA } })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  if (!sum || sum.type !== 'standard' || !sum.extract) return null;
  const ext = await fetch(
    `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exchars=5000&format=json&redirects=1&titles=${t}`,
    { headers: { 'user-agent': UA } }
  )
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  const page = ext?.query?.pages ? Object.values(ext.query.pages)[0] : null;
  return {
    title: sum.title,
    description: sum.description || '',
    extract: page?.extract || sum.extract,
    image: sum.originalimage?.source || sum.thumbnail?.source || null,
    url: sum.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${t}`,
  };
}

export async function writePeople(log, deadline, chatJSON, max = 1) {
  log.people = { written: [], skipped: 0 };
  let known;
  try {
    known = new Set((await db.select('people?select=wiki_title&limit=5000')).map((r) => r.wiki_title));
  } catch (e) {
    log.errors.push(`people: tablo yok (${e.message.slice(0, 80)})`);
    return;
  }
  const since = new Date(Date.now() - 24 * 3600000).toISOString();
  const rows = await db.select(
    `story_translations?select=title,stories!inner(category,scope,published_at)&lang=eq.en&stories.published_at=gte.${since}&stories.scope=in.(world,entertainment)&limit=60`
  );
  if (!rows.length) return;
  const headlines = rows.map((r, i) => `${i + 1}. [${r.stories.category}] ${r.title}`).join('\n');

  const pick = await chatJSON({
    system: 'You pick real, notable public figures from news headlines. Respond with one JSON object only.',
    user: `Headlines:\n${headlines}\n\nList up to 8 real, living or historical public figures named in these headlines (politicians, business leaders, artists, actors, athletes, scientists). Skip private individuals, victims and suspects in crimes, and anyone not clearly identifiable.
For each give the exact English Wikipedia article title and one category from ${JSON.stringify(CATS)}.
Return: {"people": [{"wiki": "Exact Wikipedia Title", "category": "politics"}]}`,
    maxTokens: 900,
    deadline,
  });
  const cands = (pick?.people || []).filter((p) => p?.wiki && !known.has(p.wiki));

  for (const c of cands) {
    if (log.people.written.length >= max || Date.now() > deadline) break;
    const w = await wiki(c.wiki);
    if (!w || known.has(w.title)) {
      log.people.skipped++;
      continue;
    }
    const ai = await chatJSON({
      system:
        'You write short, neutral, factual biographies for a news site. Use ONLY facts in the provided Wikipedia text. No opinions, no speculation, no invented dates or numbers. Respond with one JSON object only.',
      user: `Wikipedia: ${w.title} (${w.description})
${w.extract.slice(0, 2600)}

Write a biography in each of these languages: ${Object.entries(LANGS).map(([k, v]) => `"${k}" (${v})`).join(', ')}.
For each language: "name" (the person's name as written in that language), "role" (2-5 words, e.g. "President of France"), "summary" (1-2 sentences), "body" (3-4 short paragraphs separated by \\n\\n, 150-220 words in total).
Also give "born" (birth year as text, or "" if not in the text) and "country" (in English).
Return: {"born": "", "country": "", "bios": {"en": {"name": "", "role": "", "summary": "", "body": ""}, "tr": {...}, ...}}`,
      maxTokens: 5500,
      deadline,
    });
    const bios = ai?.bios || {};
    if (!bios.en?.body || Object.keys(bios).length < 5) {
      log.people.skipped++;
      continue;
    }
    const name = bios.en.name || w.title;
    await db.insert(
      'people',
      {
        slug: slugify(name),
        name,
        wiki_title: w.title,
        wiki_url: w.url,
        image_url: w.image,
        born: String(ai.born || '').slice(0, 20),
        country: String(ai.country || '').slice(0, 60),
        category: CATS.includes(c.category) ? c.category : 'world',
        bios,
        updated_at: new Date().toISOString(),
      },
      { upsertOn: 'slug', returning: false }
    );
    known.add(w.title);
    log.people.written.push(name);
  }
}

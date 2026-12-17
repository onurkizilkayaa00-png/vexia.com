// Haber hattı: RSS topla -> ham haberleri kaydet -> aynı olayı anlatanları grupla
// -> en önemli grupları seç -> kaynak sayfalarından ayrıntı ve görsel al -> yapay zekâyla yaz -> kaydet.
import { TZ, isNight, globalNight, trHour } from './schedule.mjs';
import { db } from './db.mjs';
import { parseFeed } from './rss.mjs';
import { chatJSON } from './ai.mjs';
import { extractArticle, fetchText, hoursAgo, similarity, slugify, tokens } from './util.mjs';
import { ALL_LANGS, BLOCKED_DOMAINS, LOCAL_EDITIONS } from '../sources.mjs';
import { isSharpImage } from './imagesize.mjs';


function isBlocked(url = '') {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return BLOCKED_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return true;
  }
}

const LANG_NAMES = { en: 'English', tr: 'Turkish', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese (Brazilian)', ar: 'Arabic' };

const SPORTS_ON = false; // spor haberleri şimdilik pasif: spor haberi hiç yazılmaz (yapay zekâya gitmez); yine de yazılan olursa gizli kaydedilir (geri açmak için true yap)
// Başlığında / açıklamasında spor geçen haber adayları yazılmadan atlanır (Groq hakkı harcanmaz). Kalıp tabanlı: %100 değildir.
const SPORTS_RE = /(?<!\p{L})(football|soccer|nba|nfl|mlb|nhl|ufc|formula ?1|grand prix|premier league|champions league|europa league|la ?liga|bundesliga|serie a|ligue 1|world cup|olympics?|olympic games|tennis|wimbledon|grand slam|cricket|rugby|golf|boxing|basketball|baseball|super bowl|fifa|uefa|futbol|süper lig|basketbol|fußball|fútbol|futebol|calcio|كرة القدم|مباراة)(?!\p{L})/iu;
const isSportsCluster = (c) => (c.items || []).some((it) => SPORTS_RE.test(`${it.title || ''} ${it.description || ''}`));
const CATEGORIES = [
  'world', 'politics', 'economy', 'business', 'tech', 'ai', 'science', 'health', 'environment',
  'entertainment', 'movies', 'tv-series', 'music', 'celebrity', 'culture', 'lifestyle', 'travel', 'sports', 'food',
];

// Her çalıştırmada en fazla kaç yeni haber yazılacağı
// Saatlik yazım kotası. Ücretsiz yapay zekâ sınırı içinde kalmak için yerel diller her saat 3'er 3'er döner.
// Tur başına kota (turlar yarım saatte bir: :17 ve :47)
const QUOTA = { world: 1, entertainment: 1, economy: 1, tech: 1, local: 1 };
const LOCALS_PER_RUN = 2;
const HUMAN_PER_DAY = 5; // insan hikâyeleri: günde bir kez 5 tane

// ---------------------------------------------------------------- 1) Toplama
export async function collect(sources, sourceIds, log) {
  const results = [];
  const queue = sources.filter((s) => !isBlocked(s.feed) && !isBlocked(s.site));
  async function worker() {
    while (queue.length) {
      const s = queue.shift();
      try {
        const xml = await fetchText(s.feed, { timeout: 12000 });
        const items = parseFeed(xml)
          .filter((it) => !isBlocked(it.url) && !(it.image && isBlocked(it.image)))
          .filter((it) => !it.published_at || hoursAgo(it.published_at) < (s.scope === 'human' ? 24 * 7 : 36)) // insan hikâyeleri seyrek: 7 gün
          .slice(0, 40);
        results.push(...items.map((it) => ({ ...it, source_id: sourceIds[s.feed] })));
        log.feeds.ok++;
      } catch (e) {
        log.feeds.failed.push(`${s.name}: ${e.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));

  // Ham haberleri kaydet (aynı adres ikinci kez eklenmez)
  const rows = results
    .filter((r) => r.source_id)
    .map((r) => ({
      source_id: r.source_id,
      url: r.url,
      title: r.title.slice(0, 400),
      description: r.description || null,
      image_url: r.image || null,
      published_at: r.published_at,
    }));
  for (let i = 0; i < rows.length; i += 300) {
    await db.insert('raw_items', rows.slice(i, i + 300), { upsertOn: 'url', ignoreDuplicates: true, returning: false });
  }
  log.items = rows.length;
}

// ---------------------------------------------------------------- 2) Gruplama
function clusterItems(items) {
  const clusters = [];
  for (const it of items) {
    it._tok = tokens(it.title);
    let best = null;
    let bestScore = 0;
    for (const c of clusters) {
      const sc = similarity(it._tok, c.tok);
      if (sc > bestScore) {
        bestScore = sc;
        best = c;
      }
    }
    if (best && bestScore >= 0.5) {
      best.items.push(it);
      for (const w of it._tok) best.tok.add(w);
    } else {
      clusters.push({ items: [it], tok: new Set(it._tok) });
    }
  }
  for (const c of clusters) {
    const sources = new Set(c.items.map((i) => i.source_id));
    const newest = Math.max(...c.items.map((i) => new Date(i.published_at || i.fetched_at).getTime()));
    const ageH = (Date.now() - newest) / 3600000;
    c.sourceCount = sources.size;
    // Puan: kaç farklı kaynak yazmış + ne kadar yeni
    c.score = sources.size * 25 + Math.max(0, 24 - ageH) * 2;
  }
  return clusters.sort((a, b) => b.score - a.score);
}

// ---------------------------------------------------------------- 3) Yazma
const SYSTEM = `You are the news desk of The Vexia, a fast, accurate news summary site with a young, global audience.
Rules you must follow:
- Use ONLY facts found in the sources provided. Never invent names, numbers, quotes, dates or events.
- Write in your own words. Do not copy sentences from the sources.
- Keep the certainty of claims: keep "alleged", "reportedly", "according to" when the source uses them.
- Be clear, lively and engaging for young readers, but never clickbait, never misleading, never sensational.
- Neutral, precise language. No opinions.
- Respond with a single JSON object only, no extra text.`;

// Türkçe başlık ve özet kuralları (yalnızca Türkçe istenen haberlerde prompt'a eklenir)
const TR_RULES = `

Extra rules for the Turkish ("tr") title and summary:
- Write the headline in normal Turkish sentence case: capitalise only the first word and proper names. NEVER Title Case (wrong: "Macron Yapay Zekâ Konusunda Uyardı", right: "Macron yapay zekâ konusunda uyardı").
- Never write "AI", "A.I." or "AI'nın". Always write "yapay zekâ" (with its Turkish suffixes: yapay zekânın, yapay zekâya).
- Write like a Turkish news editor, not a translator: natural word order, active voice, everyday Turkish verbs. Do not copy English sentence structure or idioms.
- Use the Turkish names of places as Turkish media write them (Londra, Brüksel, Moskova, Pekin, Kudüs, Vatikan...). Keep people's names as in the original.
- Do not put quote marks around a title of a film, show or book unless the headline would be unclear without them.
- Keep the headline under 75 characters, so it is not cut off on the page. Apostrophes and suffixes must follow Turkish vowel harmony.`;

function buildPrompt(cluster, langs, group = {}) {
  const src = cluster.picked
    .map((it, i) => {
      const body = it.page?.text ? `\nText: ${it.page.text.slice(0, 1400)}` : '';
      return `SOURCE ${i + 1} (${it.sources.name}, ${it.published_at || 'recent'})\nHeadline: ${it.title}\nSummary: ${it.description || it.page?.description || ''}${body}`;
    })
    .join('\n\n');
  const langList = langs.map((l) => `"${l}" (${LANG_NAMES[l]})`).join(', ');
  return `${src}

${group.scope === 'human'
  ? 'Write ONE human-interest story about the real person or people described by these sources: warm, personal and moving, centred on their experience, still strictly factual.'
  : 'Write ONE news story about the event described by these sources.'}
Return JSON in exactly this shape:
{
  "category": one of ${JSON.stringify(CATEGORIES)},
  "importance": integer 0-100 (how big and urgent this story is for a general international audience; 90+ only for major breaking news),
  "translations": {
    "<lang>": { "title": "headline, max 90 characters", "summary": "3 or 4 sentences, 60-90 words, the key facts first", "tag": "1-3 word section label written in THAT language, uppercase (e.g. en: TECH, tr: TEKNOLOJİ, de: TECHNIK); never leave it in English for other languages" }
  }
}
Provide "translations" for these languages: ${langList}. Each language must be written natively in that language, not word-for-word.${langs.includes('tr') ? TR_RULES : ''}`;
}

async function enrich(cluster) {
  // En fazla 3 farklı kaynak seç, sayfalarından metin ve görsel al
  const seen = new Set();
  cluster.picked = [];
  for (const it of cluster.items) {
    if (seen.has(it.source_id)) continue;
    seen.add(it.source_id);
    cluster.picked.push(it);
    if (cluster.picked.length === 3) break;
  }
  await Promise.all(
    cluster.picked.map(async (it) => {
      try {
        it.page = extractArticle(await fetchText(it.url, { timeout: 9000 }));
      } catch {
        it.page = null;
      }
    })
  );
  const okImage = (u) => u && !isBlocked(u);
  const withImage = cluster.picked.find((it) => okImage(it.page?.image)) || cluster.items.find((it) => okImage(it.image_url));
  cluster.image = withImage ? withImage.page?.image || withImage.image_url : null;
  cluster.imageCredit = withImage ? withImage.sources.name : null;
}

function clean(s, max) {
  return String(s || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

async function saveStory(cluster, group, ai, langs) {
  const sources = [];
  const seenUrl = new Set();
  for (const it of cluster.items) {
    if (seenUrl.has(it.url)) continue;
    seenUrl.add(it.url);
    sources.push({ name: it.sources.name, url: it.url });
  }
  const llmImp = Math.max(0, Math.min(100, Number(ai.importance) || 50));
  const importance = Math.round(llmImp * 0.6 + Math.min(100, cluster.sourceCount * 20) * 0.4);
  // Moda gruplarında kategori sabittir (sitede kadın / erkek kutusuna gider)
  const category = group.forceCategory || (CATEGORIES.includes(ai.category) ? ai.category : group.defaultCategory);

  const [story] = await db.insert('stories', {
    scope: group.scope,
    country: group.scope === 'local' ? group.country : null,
    category,
    importance,
    image_url: cluster.image,
    image_credit: cluster.imageCredit,
    sources: sources.filter((s, i, a) => a.findIndex((x) => x.name === s.name) === i).slice(0, 8),
    source_count: cluster.sourceCount,
    indexable: true,
    status: !SPORTS_ON && category === 'sports' ? 'hidden' : 'published',
    published_at: new Date().toISOString(),
  });

  const rows = [];
  for (const lang of langs) {
    const t = ai.translations?.[lang];
    if (!t?.title || !t?.summary) continue;
    rows.push({
      story_id: story.id,
      lang,
      slug: `${slugify(t.title)}-${story.id.slice(0, 6)}`,
      title: clean(t.title, 160),
      summary: clean(t.summary, 1200),
      tag: clean(t.tag, 40).toUpperCase() || null,
    });
  }
  if (!rows.length) {
    await db.update(`stories?id=eq.${story.id}`, { status: 'hidden' });
    throw new Error('çeviri boş geldi');
  }
  await db.insert('story_translations', rows, { returning: false });
  const ids = cluster.items.map((i) => i.id).join(',');
  await db.update(`raw_items?id=in.(${ids})`, { story_id: story.id });
  return { id: story.id, title: rows[0].title, langs: rows.map((r) => r.lang), sources: cluster.sourceCount };
}

// Daha önce yazılmış bir haberle aynı olaysa yeni kaynakları o habere ekle
async function attachToExisting(cluster, recent) {
  for (const r of recent) {
    if (similarity(cluster.tok, r.tok) < 0.35) continue;
    // Her kaynaktan yalnızca bir link
    const merged = [];
    for (const src of [...(r.sources || []), ...cluster.items.map((i) => ({ name: i.sources.name, url: i.url }))]) {
      if (!merged.some((m) => m.name === src.name || m.url === src.url)) merged.push(src);
    }
    merged.splice(8);
    const count = new Set(merged.map((s) => s.name)).size;
    await db.update(`stories?id=eq.${r.id}`, {
      sources: merged,
      source_count: count,
      indexable: true,
      updated_at: new Date().toISOString(),
    });
    const ids = cluster.items.map((i) => i.id).join(',');
    await db.update(`raw_items?id=in.(${ids})`, { story_id: r.id });
    return true;
  }
  return false;
}

// ---------------------------------------------------------------- Ana akış
export async function writeStories(log, deadline, boost = 1, mode = 'full') {
  const since = new Date(Date.now() - 30 * 3600000).toISOString();
  const pending = await db.select(
    `raw_items?select=id,url,title,description,image_url,published_at,fetched_at,source_id,sources(name,lang,country,scope,category)&story_id=is.null&fetched_at=gte.${since}&order=fetched_at.desc&limit=1000`
  );
  // İnsan hikâyeleri seyrek gelir; genel listenin (en fazla 1000) dışında kalmasınlar diye ayrıca okunur
  const humanSince = new Date(Date.now() - 8 * 24 * 3600000).toISOString();
  const humanPending = await db.select(
    `raw_items?select=id,url,title,description,image_url,published_at,fetched_at,source_id,sources!inner(name,lang,country,scope,category)&sources.scope=eq.human&story_id=is.null&fetched_at=gte.${humanSince}&order=fetched_at.desc&limit=200`
  );
  for (const h of humanPending) if (!pending.some((p) => p.id === h.id)) pending.push(h);
  log.pending = { all: pending.length, human: humanPending.length };

  // Son 36 saatte yazılan haberler (tekrar yazmamak için)
  const recentRaw = await db.select(
    `stories?select=id,scope,country,sources,published_at,story_translations(lang,title)&published_at=gte.${new Date(Date.now() - 36 * 3600000).toISOString()}&limit=500`
  );

  // Grupları sırala: dünya, magazin, sonra yerel diller (her saat farklı dil öne geçer)
  const hour = new Date().getUTCHours();
  const flash = mode === 'flash';
  // ---------- Yayın planı (Senaryo 2) ----------
  // Her yarım saat (:17 ve :47): dünya manşeti + Türkiye manşeti
  // Saatte bir (:17): eğlence + diğer 7 ülkenin manşeti (her ülke kendi yerel saatine göre)
  // 4 saatte bir (TR 07, 11, 15, 19, 23): ekonomi, teknoloji, seyahat, kültür-sanat, yemek
  // 8 saatte bir (TR 07, 15, 23): yaşam, bilim, kadın ve erkek modası
  // Günde bir kez: 5 insan hikâyesi
  // Gece 01:00–07:00: o ülke için hiçbir şey yazılmaz (7 dilli içerik Türkiye saatine göre durur);
  // istisna: Türkiye gecesinde saat başı dünya + Türkiye manşeti
  const manual = boost > 1; // elle "ilk doldurma" turu saat kuralına bakmaz
  const night = !manual && globalNight();
  const editionAwake = (e) => manual || !isNight(TZ[e.country] || TZ.tr);
  const toGroup = (e) => ({ key: `local:${e.country}`, scope: 'local', lang: e.lang, country: e.country, langs: [e.lang], quota: QUOTA.local, defaultCategory: 'world' });
  const trEdition = LOCAL_EDITIONS.find((e) => e.country === 'tr');
  const localGroups = (flash ? [trEdition] : LOCAL_EDITIONS).filter(editionAwake).map(toGroup);
  const world = { key: 'world', scope: 'world', lang: 'en', langs: ALL_LANGS, quota: QUOTA.world, defaultCategory: 'world' };
  const entertainment = { key: 'entertainment', scope: 'entertainment', lang: 'en', langs: ALL_LANGS, quota: QUOTA.entertainment, defaultCategory: 'entertainment' };
  // Bölümler: A grubu 4 saatte bir (TR 07, 11, 15, 19, 23), B grubu 8 saatte bir (TR 07, 15, 23) — kota dengesi
  const sectionsNow = manual || trHour() % 4 === 3;
  const sectionsB = manual || trHour() % 8 === 7;
  const sec = (key, categories, extra = {}, every8 = false) => ({ key, scope: 'world', categories, lang: 'en', langs: ALL_LANGS, quota: (every8 ? sectionsB : sectionsNow) ? 1 : 0, defaultCategory: categories[0], ...extra });
  // İnsan hikâyeleri: günde bir kez 5 tane birden (son 22 saatte hiç yazılmadıysa)
  const humanToday = recentRaw.filter((r) => r.scope === 'human' && Date.now() - new Date(r.published_at).getTime() < 22 * 3600000).length;
  // Türkiye'de gece (01:00–07:00): yalnızca saat başı (:17) dünya + Türkiye manşeti
  const nightHeadlines = [world, toGroup(trEdition)];
  const flashGroups = [...(night ? [] : [world]), ...localGroups];
  const fullGroups = [
    ...(night
      ? nightHeadlines
      : [
          world,
          entertainment,
          sec('economy', ['economy']),
          sec('tech', ['tech']),
          sec('lifestyle', ['lifestyle', 'health'], {}, true),
          sec('travel', ['travel'], { forceCategory: 'travel' }),
          sec('culture', ['culture'], { forceCategory: 'culture' }),
          sec('food', ['food'], { forceCategory: 'food' }),
          sec('science', ['science'], {}, true),
          sec('fashion-women', ['fashion-women'], { forceCategory: 'fashion-women', defaultCategory: 'lifestyle' }, true),
          sec('fashion-men', ['fashion-men'], { forceCategory: 'fashion-men', defaultCategory: 'lifestyle' }, true),
          { key: 'human', scope: 'human', lang: 'en', langs: ALL_LANGS, defaultCategory: 'lifestyle', limit: humanToday === 0 ? HUMAN_PER_DAY : 0 },
        ]),
    ...localGroups,
  ];
  // Elle çalıştırma: --editions=de,fr yalnızca bu ülkelerin manşetini yazar
  const forced = (process.argv.find((x) => x.startsWith('--editions=')) || '').split('=')[1];
  const groups = forced
    ? LOCAL_EDITIONS.filter((e) => forced.split(',').includes(e.country)).map(toGroup)
    : flash ? flashGroups : fullGroups;

  for (const group of groups) {
    const items = pending.filter((p) =>
      group.scope === 'local'
        ? p.sources?.scope === 'local' && (p.sources?.country || p.sources?.lang) === group.country
        : p.sources?.scope === group.scope &&
          (group.categories ? group.categories.includes(p.sources?.category) : !String(p.sources?.category || '').startsWith('fashion'))
    );
    log.groups = log.groups || [];
    const stat = { key: group.key, items: items.length, clusters: 0, merged: 0, written: 0 };
    log.groups.push(stat);
    if (!items.length) continue;
    const recent = recentRaw
      .filter((r) => r.scope === group.scope && (group.scope !== 'local' || r.country === group.country))
      .map((r) => {
        const t = (r.story_translations || []).find((x) => x.lang === group.lang) || r.story_translations?.[0];
        return { ...r, tok: tokens(t?.title || '') };
      });

    const clusters = clusterItems(items);
    stat.clusters = clusters.length;
    let written = 0;
    let skippedNoImage = 0;
    for (const c of clusters) {
      if (written >= (group.limit ?? group.quota * boost)) break;
      if (Date.now() > deadline) return;
      try {
        if (!SPORTS_ON && isSportsCluster(c)) {
          stat.skippedSports = (stat.skippedSports || 0) + 1;
          continue;
        }
        if (await attachToExisting(c, recent)) {
          log.merged++;
          stat.merged++;
          continue;
        }
        await enrich(c);
        // Ülke manşetleri net ve büyük görselli olmalı (en az 900 px, bulanık değil); değilse yazmadan geç (token harcamaz)
        if (group.scope === 'local' && skippedNoImage < 8) {
          if (!c.image || !(await isSharpImage(c.image))) {
            skippedNoImage++;
            continue;
          }
        }
        const ai = await chatJSON({
          system: SYSTEM,
          user: buildPrompt(c, group.langs, group),
          maxTokens: group.langs.length > 1 ? 3500 : 1200,
          deadline,
        });
        const saved = await saveStory(c, group, ai, group.langs);
        log.written.push({ group: group.key, ...saved });
        recent.push({ id: saved.id, sources: [], tok: c.tok });
        written++;
        stat.written++;
      } catch (e) {
        log.errors.push(`${group.key}: ${e.message}`);
        if (/zaman doldu|tüm modeller sınırda/.test(e.message)) return;
      }
    }
  }
}

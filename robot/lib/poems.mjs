// Günün şiirleri: her dilde günde 3 şiir. Metin Vikikaynak'tan (telif süresi dolmuş şairler) alınır,
// yapay zekâ şiiri YAZMAZ; yalnızca şiirin yanına kısa bir tanıtım yazar. Site "daily_poems" tablosunu okur.

import { db } from './db.mjs';
import { slugify } from './util.mjs';

const UA = 'TheVexiaBot/1.0 (https://www.thevexia.com; daily poems)';

// Yalnızca ölümünün üzerinden 70+ yıl geçmiş şairler (eserleri telifsiz)
const POETS = {
  tr: ['Tevfik Fikret', 'Mehmet Âkif Ersoy', 'Yunus Emre', 'Fuzûlî', 'Nedîm', 'Namık Kemal', 'Abdülhak Hâmid Tarhan', 'Cenap Şahabettin', 'Rıza Tevfik Bölükbaşı', 'Ziya Paşa', 'Karacaoğlan', 'Pir Sultan Abdal', 'Şeyh Galip', 'Bâkî', 'Nef\'î'],
  en: ['William Shakespeare', 'William Wordsworth', 'John Keats', 'Percy Bysshe Shelley', 'Lord Byron', 'William Blake', 'Emily Dickinson', 'Walt Whitman', 'Edgar Allan Poe', 'Alfred Tennyson', 'Christina Rossetti', 'William Butler Yeats', 'Thomas Hardy', 'Rudyard Kipling', 'Samuel Taylor Coleridge'],
  de: ['Johann Wolfgang von Goethe', 'Friedrich Schiller', 'Heinrich Heine', 'Rainer Maria Rilke', 'Joseph von Eichendorff', 'Friedrich Hölderlin', 'Novalis', 'Eduard Mörike', 'Theodor Fontane', 'Georg Trakl', 'Annette von Droste-Hülshoff', 'Theodor Storm'],
  fr: ['Victor Hugo', 'Charles Baudelaire', 'Paul Verlaine', 'Arthur Rimbaud', 'Guillaume Apollinaire', 'Alphonse de Lamartine', 'Alfred de Musset', 'Gérard de Nerval', 'Stéphane Mallarmé', 'Pierre de Ronsard', 'José-Maria de Heredia', 'Jean de La Fontaine'],
  es: ['Gustavo Adolfo Bécquer', 'Antonio Machado', 'Rubén Darío', 'Rosalía de Castro', 'José Martí', 'José de Espronceda', 'Garcilaso de la Vega', 'Francisco de Quevedo', 'Luis de Góngora', 'Federico García Lorca', 'Lope de Vega', 'Amado Nervo'],
  pt: ['Luís de Camões', 'Gonçalves Dias', 'Olavo Bilac', 'Castro Alves', 'Fernando Pessoa', 'Cruz e Sousa', 'Álvares de Azevedo', 'Manuel Maria Barbosa du Bocage', 'Antero de Quental', 'Cesário Verde', 'Casimiro de Abreu', 'Augusto dos Anjos'],
  ar: ['أحمد شوقي', 'حافظ إبراهيم', 'المتنبي', 'امرؤ القيس', 'أبو القاسم الشابي', 'جبران خليل جبران', 'أبو العلاء المعري', 'أبو نواس', 'عنترة بن شداد', 'معروف الرصافي', 'البحتري', 'أبو تمام'],
};
// Vikikaynak'ta yazar sayfası öneki (yoksa yalın adla denenir)
const AUTHOR_NS = { en: 'Author:', de: '', fr: 'Auteur:', es: 'Autor:', pt: 'Autor:', tr: 'Yazar:', ar: 'مؤلف:' };
const LANG_NAMES = { en: 'English', tr: 'Turkish', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese (Brazilian)', ar: 'Arabic' };
const PER_DAY = 3;

async function api(lang, params) {
  const qs = new URLSearchParams({ format: 'json', redirects: '1', ...params });
  const res = await fetch(`https://${lang}.wikisource.org/w/api.php?${qs}`, { headers: { 'user-agent': UA } }).catch(() => null);
  return res?.ok ? res.json().catch(() => null) : null;
}

// Yazar sayfasındaki bağlantılar = aday şiir sayfaları
async function authorLinks(lang, name) {
  for (const page of [`${AUTHOR_NS[lang]}${name}`, name]) {
    const d = await api(lang, { action: 'parse', page, prop: 'links' });
    const links = (d?.parse?.links || []).filter((l) => l.ns === 0 && l.exists !== undefined).map((l) => l['*']);
    if (links.length) return links;
  }
  return [];
}

function htmlToPoem(html) {
  const block = html.match(/<div class="poem"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
  if (!block) return '';
  return block
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<sup[\s\S]*?<\/sup>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function poemText(lang, title) {
  const d = await api(lang, { action: 'parse', page: title, prop: 'text' });
  const text = htmlToPoem(d?.parse?.text?.['*'] || '');
  const lines = text.split('\n').filter((l) => l.trim());
  // Şiir gibi görünmeli: 4-60 dize, çok uzun satır yok
  if (lines.length < 4 || lines.length > 60 || text.length > 4000) return '';
  if (lines.some((l) => l.length > 160)) return '';
  return text;
}

const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());

export async function writeDailyPoems(log, deadline, chatJSON) {
  log.poems = { written: {}, failed: [] };
  let used;
  try {
    used = new Set((await db.select('daily_poems?select=source_url&limit=10000')).map((r) => r.source_url));
  } catch (e) {
    log.errors.push(`poems: tablo yok (${e.message.slice(0, 80)})`);
    return;
  }
  const day = today();
  const todays = await db.select(`daily_poems?select=lang&shown_on=eq.${day}`);
  for (const lang of Object.keys(POETS)) {
    let have = todays.filter((r) => r.lang === lang).length;
    log.poems.written[lang] = 0;
    for (const poet of shuffle(POETS[lang])) {
      if (have >= PER_DAY || Date.now() > deadline - 30000) break;
      const titles = shuffle(await authorLinks(lang, poet)).slice(0, 12);
      for (const title of titles) {
        const url = `https://${lang}.wikisource.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
        if (used.has(url)) continue;
        const text = await poemText(lang, title);
        if (!text) continue;
        const shortTitle = title.split('/').pop().replace(/\s*\(.*?\)\s*$/, '').trim();
        const ai = await chatJSON({
          system: 'You introduce classic poems to readers of a news site. Talk only about what is in the poem itself. Never state dates, biographical or historical facts that are not in the poem. Respond with one JSON object only.',
          user: `Poem "${shortTitle}" by ${poet}:\n\n${text.slice(0, 2500)}\n\nIn ${LANG_NAMES[lang]}, write "intro": 60-90 words on what the poem is about, its mood and images, and one line that stands out. Also "theme": one or two words for its theme. Return {"intro": "", "theme": ""}`,
          maxTokens: 700,
          deadline,
        }).catch(() => null);
        if (!ai?.intro) {
          log.poems.failed.push(`${lang}: ${title} (tanıtım)`);
          continue;
        }
        await db.insert(
          'daily_poems',
          {
            slug: `${slugify(shortTitle, 60)}-${slugify(poet, 30)}-${lang}`,
            lang,
            title: shortTitle,
            poet,
            poet_slug: slugify(poet, 60),
            text,
            intro: String(ai.intro).trim(),
            theme: String(ai.theme || '').slice(0, 40),
            source_url: url,
            shown_on: day,
          },
          { upsertOn: 'slug', returning: false }
        );
        used.add(url);
        have++;
        log.poems.written[lang]++;
        break; // bir şairden günde bir şiir
      }
    }
  }
}

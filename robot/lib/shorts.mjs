// YouTube Shorts toplayıcı: her kanalın "Shorts" listesinden en yeni videoları alır.
// API anahtarı gerekmez; YouTube'un herkese açık akışları kullanılır.
import { db } from './db.mjs';
import { decodeEntities, fetchText, UA } from './util.mjs';

async function resolveChannelId(handle) {
  const html = await fetchText(`https://www.youtube.com/@${encodeURIComponent(handle)}`, {
    timeout: 12000,
    headers: { 'accept-language': 'en-US,en;q=0.9', cookie: 'CONSENT=YES+1' },
  });
  const id =
    html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/)?.[1] ||
    html.match(/"externalId":"(UC[\w-]{22})"/)?.[1] ||
    html.match(/"channelId":"(UC[\w-]{22})"/)?.[1];
  if (!id) throw new Error('kanal kimliği bulunamadı');
  const name = decodeEntities(html.match(/<meta property="og:title" content="([^"]+)"/)?.[1] || handle);
  return { id, name };
}

function parseYoutubeFeed(xml) {
  return (xml.match(/<entry>[\s\S]*?<\/entry>/g) || []).map((e) => ({
    video_id: e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1],
    title: decodeEntities(e.match(/<title>([^<]*)<\/title>/)?.[1] || ''),
    published_at: e.match(/<published>([^<]+)<\/published>/)?.[1] || null,
  })).filter((v) => v.video_id);
}

async function isShort(videoId) {
  try {
    const res = await fetch(`https://www.youtube.com/shorts/${videoId}`, {
      method: 'HEAD',
      redirect: 'manual',
      headers: { 'user-agent': UA },
    });
    return res.status === 200;
  } catch {
    return false;
  }
}

async function channelShorts(channelId) {
  // Önce kanalın Shorts listesi (UUSH...), olmazsa kanalın tüm videoları içinden Shorts olanlar
  try {
    const xml = await fetchText(`https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${channelId.slice(2)}`);
    const list = parseYoutubeFeed(xml);
    if (list.length) return list;
  } catch {
    /* yedek yönteme geç */
  }
  const xml = await fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
  const out = [];
  for (const v of parseYoutubeFeed(xml).slice(0, 12)) {
    if (await isShort(v.video_id)) out.push(v);
  }
  return out;
}

export async function collectShorts(channels, log) {
  const rows = [];
  // Kanallar 8'erli paralel taranır (300+ kanal birkaç dakikada biter)
  let next = 0;
  const worker = async () => {
    while (next < channels.length) {
      const ch = channels[next++];
      await one(ch);
    }
  };
  const one = async (ch) => {
    try {
      const { id, name } = await resolveChannelId(ch.handle);
      const vids = (await channelShorts(id)).slice(0, 5); // her kanaldan en yeni 5 Shorts
      rows.push(
        ...vids.map((v) => ({
          video_id: v.video_id,
          channel_id: id,
          channel_name: name,
          category: ch.category,
          lang: ch.lang || 'en',
          title: v.title.slice(0, 300),
          published_at: v.published_at,
          fetched_at: new Date().toISOString(),
        }))
      );
      log.shorts.channels++;
    } catch (e) {
      log.shorts.failed.push(`${ch.handle}: ${e.message}`);
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  if (rows.length) {
    try {
      await db.insert('shorts', rows, { upsertOn: 'video_id', returning: false });
    } catch (e) {
      // "lang" sütunu henüz eklenmediyse onsuz kaydet
      if (!/lang/.test(e.message)) throw e;
      await db.insert('shorts', rows.map(({ lang, ...r }) => r), { upsertOn: 'video_id', returning: false });
      log.errors.push('shorts: "lang" sütunu yok (Supabase SQL: alter table public.shorts add column if not exists lang text;)');
    }
  }
  log.shorts.videos = rows.length;
}

// Shorts başlıklarını sitenin dillerine çevirir (henüz çevrilmemiş olanlar, en yeniler önce)
const TARGETS = { tr: 'Turkish', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese (Brazilian)', ar: 'Arabic' };

export async function translateShorts(log, deadline, chatJSON, limit = 100) {
  let rows;
  try {
    rows = await db.select(`shorts?select=video_id,title&titles=is.null&or=(lang.is.null,lang.eq.en)&order=published_at.desc.nullslast&limit=${limit}`);
  } catch {
    rows = await db.select(`shorts?select=video_id,title&titles=is.null&order=published_at.desc.nullslast&limit=${limit}`);
  }
  log.shorts.translated = 0;
  for (let i = 0; i < rows.length; i += 12) {
    if (Date.now() > deadline) break;
    const batch = rows.slice(i, i + 12);
    // Numaralı liste: yapay zekâ aynı sırayla döndürür (kimlik eşleştirme hatası olmasın)
    const list = batch.map((r, n) => `${n + 1}. ${r.title}`).join('\n');
    try {
      const ai = await chatJSON({
        system:
          'You translate short YouTube video titles for a news site. Natural, catchy, short; keep names, brands, numbers and emojis; drop hashtags. Respond with one JSON object only.',
        user: `Titles:\n${list}\n\nTranslate every title into: ${Object.entries(TARGETS).map(([k, v]) => `"${k}" (${v})`).join(', ')}.\nReturn exactly ${batch.length} items in the same order: {"items": [{"tr": "...", "de": "...", "fr": "...", "es": "...", "pt": "...", "ar": "..."}, ...]}`,
        maxTokens: 3500,
        deadline,
      });
      const items = Array.isArray(ai?.items) ? ai.items : Object.values(ai?.items || {});
      for (const [n, r] of batch.entries()) {
        const t = items[n];
        if (!t || typeof t !== 'object') continue;
        const titles = Object.fromEntries(Object.keys(TARGETS).filter((k) => typeof t[k] === 'string' && t[k].trim()).map((k) => [k, t[k].trim().slice(0, 300)]));
        if (Object.keys(titles).length < 4) continue;
        await db.update(`shorts?video_id=eq.${encodeURIComponent(r.video_id)}`, { titles });
        log.shorts.translated++;
      }
    } catch (e) {
      log.errors.push(`shorts çeviri: ${e.message}`);
      if (/zaman doldu|tüm modeller sınırda/.test(e.message)) break;
    }
  }
}

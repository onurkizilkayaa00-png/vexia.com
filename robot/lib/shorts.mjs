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
  for (const ch of channels) {
    try {
      const { id, name } = await resolveChannelId(ch.handle);
      const vids = (await channelShorts(id)).slice(0, 10);
      rows.push(
        ...vids.map((v) => ({
          video_id: v.video_id,
          channel_id: id,
          channel_name: name,
          category: ch.category,
          title: v.title.slice(0, 300),
          published_at: v.published_at,
          fetched_at: new Date().toISOString(),
        }))
      );
      log.shorts.channels++;
    } catch (e) {
      log.shorts.failed.push(`${ch.handle}: ${e.message}`);
    }
  }
  if (rows.length) await db.insert('shorts', rows, { upsertOn: 'video_id', returning: false });
  log.shorts.videos = rows.length;
}

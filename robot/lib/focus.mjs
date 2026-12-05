// Haber görsellerinin odak noktası (yüz / ana öğe). Site dikey kutularda görseli bu noktaya göre kırpar.
import { db } from './db.mjs';
import { imageFocus } from './ai.mjs';

// İçerik farkındalıklı kırpma (cilt tonu, kenar ve doygunluk analizi; ücretsiz, makinede çalışır).
// Paketler iş akışında kurulur: smartcrop-sharp + sharp. Yoksa Groq görme modeli denenir.
let smart = null;
async function loadSmart() {
  if (smart !== null) return smart;
  try {
    const [{ default: sharp }, sc] = await Promise.all([import('sharp'), import('smartcrop-sharp')]);
    smart = { sharp, smartcrop: sc.default || sc };
  } catch {
    smart = false;
  }
  return smart;
}

async function smartFocus(url) {
  const m = await loadSmart();
  if (!m) return null;
  const res = await fetch(url, { headers: { 'user-agent': 'TheVexiaBot/1.0 (+https://www.thevexia.com)' } }).catch(() => null);
  if (!res?.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  const meta = await m.sharp(buf).metadata().catch(() => null);
  if (!meta?.width || !meta?.height) return null;
  // Sitedeki dikey kutular yaklaşık 5:8
  const { topCrop: c } = await m.smartcrop.crop(buf, { width: 100, height: 160, minScale: 0.9 });
  return { x: (c.x + c.width / 2) / meta.width, y: (c.y + c.height / 3) / meta.height };
}

export async function focusImages(log, deadline, max = 25) {
  log.focus = { done: 0, failed: 0 };
  const since = new Date(Date.now() - 4 * 24 * 3600000).toISOString();
  let rows = [];
  try {
    rows = await db.select(
      `stories?select=id,image_url&image_url=not.is.null&image_focus_x=eq.0.5&image_focus_y=in.(0.4,0.35)&status=eq.published&published_at=gte.${since}&order=published_at.desc&limit=${max}`
    );
  } catch (e) {
    log.errors.push(`focus: ${e.message.slice(0, 80)}`);
    return;
  }
  for (const r of rows) {
    if (Date.now() > deadline - 20000) break;
    const f = (await smartFocus(r.image_url).catch(() => null)) || (await imageFocus(r.image_url).catch(() => null));
    if (f === 'limit') break;
    // Bulunamazsa ortaya yakın bir değer yazılır ki aynı görsel tekrar tekrar denenmesin
    if (!f) {
      log.focus.failed++;
      if (log.focus.failed >= 3 && !log.focus.done) break; // model çalışmıyor: boşuna deneme
      continue;
    }
    const v = f;
    await db.update(`stories?id=eq.${r.id}`, { image_focus_x: Math.round(v.x * 1000) / 1000, image_focus_y: Math.round(v.y * 1000) / 1000 });
    log.focus.done++;
  }
}

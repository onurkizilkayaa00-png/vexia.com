// Haber görsellerinin odak noktası (yüz / ana öğe). Site dikey kutularda görseli bu noktaya göre kırpar.
import { db } from './db.mjs';
import { imageFocus } from './ai.mjs';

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
    const f = await imageFocus(r.image_url).catch(() => null);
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

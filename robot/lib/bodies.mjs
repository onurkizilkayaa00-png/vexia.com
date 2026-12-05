// Önemli haberlerin tam metnini önceden yazdırır (sayfada hazır olsun, Google da görsün).
// Sitedeki /api/story-body yazar ve kaydeder; robot yalnızca hangi haberlerin yazılacağını seçer.
// Groq günlük kotası sınırlı olduğu için her turda az sayıda haber.
import { db } from './db.mjs';

const SITE = process.env.SITE_URL || 'https://www.thevexia.com';

export async function writeBodies(log, deadline, max = 1) {
  log.bodies = { written: 0, failed: 0 };
  const since = new Date(Date.now() - 18 * 3600000).toISOString();
  let rows = [];
  try {
    rows = await db.select(
      `story_translations?select=story_id,lang,stories!inner(importance,source_count,scope,country,published_at,status)` +
        `&body=is.null&lang=in.(en,tr)&stories.status=eq.published&stories.published_at=gte.${since}&limit=400`
    );
  } catch (e) {
    log.errors.push(`bodies: ${e.message.slice(0, 80)}`);
    return;
  }
  // Türkçe: yalnızca Türkiye haberleri; İngilizce: dünya / eğlence. Önce önemli ve çok kaynaklı olanlar.
  const pick = rows
    .filter((r) => (r.lang === 'tr' ? r.stories.scope === 'local' && r.stories.country === 'tr' : r.stories.scope !== 'local'))
    .sort((a, b) => (b.stories.importance || 0) * 2 + (b.stories.source_count || 1) - ((a.stories.importance || 0) * 2 + (a.stories.source_count || 1)));
  for (const r of pick.slice(0, max)) {
    if (Date.now() > deadline - 70000) break;
    const res = await fetch(`${SITE}/api/story-body`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: r.story_id, lang: r.lang }),
    }).catch(() => null);
    res?.ok ? log.bodies.written++ : log.bodies.failed++;
  }
}

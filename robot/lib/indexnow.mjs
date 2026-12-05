// IndexNow: yeni haber adreslerini Bing, Yandex, Seznam, Naver gibi arama motorlarına anında bildirir.
// Anahtar dosyası sitede: https://www.thevexia.com/addf624c9979a8c8a108c488bf572c92.txt
import { db } from './db.mjs';

const KEY = 'addf624c9979a8c8a108c488bf572c92';
const HOST = 'www.thevexia.com';
const DEFAULT_LANG = 'en';

export async function pingIndexNow(log, minutes = 45) {
  log.indexnow = { sent: 0 };
  const since = new Date(Date.now() - minutes * 60000).toISOString();
  let rows = [];
  try {
    rows = await db.select(
      `story_translations?select=lang,slug,stories!inner(published_at,status)&stories.status=eq.published&stories.published_at=gte.${since}&limit=500`
    );
  } catch (e) {
    log.errors.push(`indexnow: ${e.message.slice(0, 80)}`);
    return;
  }
  const urls = rows.map((r) => `https://${HOST}${r.lang === DEFAULT_LANG ? '' : '/' + r.lang}/article/${encodeURIComponent(r.slug)}`);
  if (!urls.length) return;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
  }).catch((e) => ({ ok: false, status: e.message }));
  if (res.ok || res.status === 202) log.indexnow.sent = urls.length;
  else log.errors.push(`indexnow: ${res.status}`);
}

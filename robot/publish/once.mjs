// Tek seferlik: hazır yazılmış bir haberi yayınlar (varsa tekrar yazmaz).
import { readFileSync } from 'node:fs';
import { db } from '../lib/db.mjs';

const SLUG = 'ai-could-replace-millions-of-workers-who-will-buy-what-companies-produce';
const IMAGE = 'https://www.thevexia.com/news/ai-jobs-who-will-buy.jpg';
const a = JSON.parse(readFileSync(new URL('./ai-jobs-who-will-buy.json', import.meta.url), 'utf8'));

const exists = await db.select(`story_translations?select=story_id&lang=eq.en&slug=eq.${SLUG}`);
if (exists.length) {
  // Haber zaten var: metni dosyadakiyle eşitle (özetsiz, tam metin)
  await db.update(`story_translations?story_id=eq.${exists[0].story_id}&lang=eq.en`, { title: a.title, summary: a.summary, body: a.body, updated_at: new Date().toISOString() });
  console.log('GÜNCELLENDİ:', `https://www.thevexia.com/article/${SLUG}`);
  process.exit(0);
}

// Görsel sitede yayına girene kadar bekle (en çok 12 dk)
let ok = false;
for (let i = 0; i < 48 && !ok; i++) {
  const r = await fetch(IMAGE, { method: 'HEAD' }).catch(() => null);
  ok = !!r && r.ok && (r.headers.get('content-type') || '').includes('image');
  if (!ok) await new Promise((r) => setTimeout(r, 15000));
}
if (!ok) throw new Error('Görsel henüz sitede yok');

const [story] = await db.insert('stories', {
  scope: 'world', country: null, category: 'economy', importance: 60,
  image_url: IMAGE, image_credit: 'The Vexia', sources: [], source_count: 1,
  indexable: true, status: 'published', published_at: new Date().toISOString(),
});
try {
  await db.insert('story_translations', [{ story_id: story.id, lang: 'en', slug: SLUG, title: a.title, summary: a.summary, tag: null, body: a.body }], { returning: false });
} catch (e) {
  await db.update(`stories?id=eq.${story.id}`, { status: 'hidden' });
  throw e;
}
console.log('YAYINDA:', `https://www.thevexia.com/article/${SLUG}`);

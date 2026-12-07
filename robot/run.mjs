// The Vexia haber robotu. GitHub Actions saatte bir çalıştırır (.github/workflows/robot.yml).
// Elle çalıştırmak için: GitHub > Actions > "News robot" > Run workflow
//
// Gerekli gizli anahtarlar (GitHub > Settings > Secrets and variables > Actions):
//   SUPABASE_URL, SUPABASE_SECRET_KEY, GROQ_API_KEY
//
// Komut satırı seçenekleri:
//   --only=news     sadece haberler
//   --only=shorts   sadece YouTube Shorts
//   --only=people   sadece biyografiler (--people=3 ile kaç kişi)
//   --minutes=6     en fazla kaç dakika çalışsın (varsayılan 6)
//   --boost=5       ilk doldurma: her gruptan 5 kat haber yazar

import { db, syncSources } from './lib/db.mjs';
import { initModels, usage, chatJSON } from './lib/ai.mjs';
import { collect, writeStories } from './lib/news.mjs';
import { collectShorts, translateShorts } from './lib/shorts.mjs';
import { writePeople } from './lib/people.mjs';
import { focusImages } from './lib/focus.mjs';
import { writeBodies } from './lib/bodies.mjs';
import { pingIndexNow } from './lib/indexnow.mjs';
import { writeDailyPoems } from './lib/poems.mjs';
import { SOURCES } from './sources.mjs';
import { CHANNELS } from './channels.mjs';
import { globalNight, trHour } from './lib/schedule.mjs';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const minutes = Number(args.minutes || 6);
const deadline = Date.now() + minutes * 60 * 1000;
const only = args.only || 'all';
// Saatin ikinci yarısındaki tetikleme (:47) yalnızca manşet haberlerini yeniler
const mode = args.mode === 'full' || args.mode === 'flash' ? args.mode : only === 'all' && Number(args.boost || 1) <= 1 && new Date().getUTCMinutes() >= 30 ? 'flash' : 'full';
const boost = Math.max(1, Math.min(10, Number(args.boost || 1)));
// Otomatik turlarda Türkiye saatiyle gece 01:00–07:00 arası 7 dilli içerik, Shorts, tam metin ve biyografi yok.
// (Yerel manşetler her ülkenin kendi saatine göre news.mjs içinde ayrıca kontrol edilir.)
const auto = only === 'all' && boost === 1 && !args.editions;
const night = auto && globalNight();

const log = {
  feeds: { ok: 0, failed: [] },
  items: 0,
  written: [],
  merged: 0,
  errors: [],
  shorts: { channels: 0, videos: 0, failed: [] },
};

async function main() {
  if (!db.configured()) throw new Error('SUPABASE_URL / SUPABASE_SECRET_KEY tanımlı değil');
  const [run] = await db.insert('robot_runs', { started_at: new Date().toISOString() });

  try {
    // Teşhis: tam metin akışını sitenin üzerinden dene
    if (only === 'probe') {
      const site = 'https://www.thevexia.com';
      const p = await fetch(`${site}/api/story-body?probe=1`).then(async (r) => `${r.status} ${await r.text()}`).catch((e) => String(e));
      console.log('PROBE', p.slice(0, 1500));
      const row = (await db.select(`story_translations?select=story_id,lang&body=is.null&lang=eq.${args.lang || 'tr'}&order=updated_at.desc&limit=1`))[0];
      if (row) {
        const t0 = Date.now();
        const r = await fetch(`${site}/api/story-body`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: row.story_id, lang: row.lang, stream: true }) });
        console.log('STREAM status', r.status, r.headers.get('content-type'));
        const reader = r.body.getReader();
        const dec = new TextDecoder();
        let text = '', first = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          if (!first) first = Date.now() - t0;
          text += dec.decode(value, { stream: true });
        }
        console.log('STREAM first chunk ms', first, 'total ms', Date.now() - t0, 'chars', text.length);
        console.log('STREAM text', text.slice(0, 400));
      }
    }
    // Teşhis: son 7 günde hangi kategoride / ülkede kaç haber var
    if (only === 'stats') {
      const since = new Date(Date.now() - 7 * 24 * 3600000).toISOString();
      const rows = await db.select(`stories?select=category,scope,country,published_at&status=eq.published&published_at=gte.${since}&limit=5000`);
      const c = {};
      for (const r of rows) {
        const k = r.scope === 'local' ? `yerel:${r.country}` : `${r.scope}/${r.category}`;
        c[k] = (c[k] || 0) + 1;
      }
      console.log('Son 7 gün:', rows.length, 'haber');
      for (const [k, v] of Object.entries(c).sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
      const sh = await db.select('shorts?select=category,lang&limit=5000');
      const d = {};
      for (const r of sh) d[`${r.lang || 'en'}:${r.category}`] = (d[`${r.lang || 'en'}:${r.category}`] || 0) + 1;
      console.log('Shorts:', Object.entries(d).sort().map(([k, v]) => `${k}=${v}`).join(' '));
    }
    // Shorts yalnızca :17 turunda toplanır (:47 flaş turu sadece manşet)
    if (night) console.log(`☾ Türkiye'de gece (${trHour()}:00): yalnızca uyanık ülkelerin yerel manşetleri yazılır`);
    if ((only === 'all' && mode === 'full' && !night) || only === 'shorts') {
      console.log('▶ YouTube Shorts toplanıyor...');
      await collectShorts(CHANNELS, log);
      console.log(`  ${log.shorts.channels} kanal, ${log.shorts.videos} video`);
    }

    // Görsellerin odak noktası (yüzler dikey kutularda kesilmesin)
    if (((only === 'all' || only === 'news') && !night) || only === 'focus') {
      if (only === 'focus') await initModels();
      console.log('▶ Görsel odakları bulunuyor...');
      await focusImages(log, deadline, only === 'focus' ? 200 : 15);
      console.log(`  ${log.focus?.done || 0} görsel, ${log.focus?.failed || 0} bulunamadı`);
    }

    if (only === 'all' || only === 'news') {
      console.log('▶ Kaynaklar eşitleniyor...');
      const ids = await syncSources(SOURCES);
      console.log('▶ RSS akışları okunuyor...');
      await collect(SOURCES, ids, log);
      console.log(`  ${log.feeds.ok} akış okundu, ${log.feeds.failed.length} hata, ${log.items} haber`);
      const models = await initModels();
      console.log(`▶ Haberler yazılıyor (modeller: ${models.join(', ')})...`);
      console.log(`  mod: ${mode === 'flash' ? 'flaş (manşet)' : 'tam'}`);
      await writeStories(log, deadline, boost, mode);
      if (log.pending) console.log(`  bekleyen: ${log.pending.all} haber, ${log.pending.human} insan hikâyesi`);
      for (const g of log.groups || []) console.log(`  · ${g.key}: ${g.items} haber, ${g.clusters} küme, ${g.merged} birleşti, ${g.written} yazıldı`);
      for (const w of log.written) console.log(`  ✓ [${w.group}] ${w.title} (${w.langs.join(',')}, ${w.sources} kaynak)`);
    }

    // Kalan sürede Shorts başlıklarını çevir
    if ((only === 'all' && mode === 'full' && !night) || only === 'shorts') {
      if (only === 'shorts') await initModels();
      console.log('▶ Shorts başlıkları çevriliyor...');
      await translateShorts(log, deadline, chatJSON, boost > 1 ? 300 : 12); // saatte 12 başlık (~2 bin token) — kota haberlere kalsın
      console.log(`  ${log.shorts.translated || 0} başlık çevrildi`);
    }

    // Yeni haber adreslerini Bing / Yandex'e bildir (IndexNow)
    if (only === 'all' || only === 'news' || only === 'indexnow') {
      await pingIndexNow(log, only === 'indexnow' ? 60 * 24 * 3 : 45);
      console.log(`▶ IndexNow: ${log.indexnow?.sent || 0} adres bildirildi`);
    }

    // Tam metinler artık önceden yazılmıyor: okuyucu "Read full story"ye basınca yazılır (elle: --only=bodies)
    if (only === 'bodies') {
      console.log('▶ Tam metinler yazılıyor...');
      await writeBodies(log, deadline, only === 'bodies' ? Number(args.boost || 1) * 5 : 1);
      console.log(`  ${log.bodies?.written || 0} tam metin, ${log.bodies?.failed || 0} başarısız`);
    }

    // Günün şiirleri: her dilde 3 şiir, sabah 07:17 (TR) turunda (eksik kalırsa sonraki tam turlarda tamamlanır)
    if ((only === 'all' && mode === 'full' && !night && trHour() >= 7 && trHour() <= 12) || only === 'poems') {
      if (only === 'poems') await initModels();
      console.log('▶ Günün şiirleri...');
      await writeDailyPoems(log, deadline, chatJSON);
      console.log(`  ${JSON.stringify(log.poems?.written || {})}${log.poems?.failed.length ? ' · başarısız: ' + log.poems.failed.slice(0, 5).join('; ') : ''}`);
    }

    // Gündemdeki isimlerin biyografileri: dört saatte bir 1 kişi (Türkiye saatiyle 08, 12, 16, 20, 00)
    if ((only === 'all' && mode === 'full' && !night && trHour() % 4 === 0) || only === 'people') {
      if (only === 'people') await initModels();
      console.log('▶ Biyografiler yazılıyor...');
      await writePeople(log, deadline, chatJSON, Number(args.people || (only === 'people' ? args.boost || 1 : 1)));
      console.log(`  ${log.people?.written.length || 0} biyografi: ${(log.people?.written || []).join(', ')}`);
    }
  } catch (e) {
    log.errors.push(`genel: ${e.message}`);
  }

  const summary = { ...log, ai: usage };
  await db.update(`robot_runs?id=eq.${run.id}`, {
    finished_at: new Date().toISOString(),
    ok: log.errors.length === 0,
    summary,
  });

  if (log.feeds.failed.length) console.log('⚠ Okunamayan akışlar:\n  ' + log.feeds.failed.join('\n  '));
  if (log.shorts.failed.length) console.log('⚠ Bulunamayan kanallar:\n  ' + log.shorts.failed.join('\n  '));
  if (log.errors.length) console.log('⚠ Hatalar:\n  ' + log.errors.join('\n  '));
  if (usage.errors.length) console.log('⚠ Model hataları:\n  ' + usage.errors.slice(0, 12).join('\n  '));
  console.log(`Yapay zekâ: ${usage.calls} çağrı, ${usage.tokens} token`, usage.byModel);
}

main().catch((e) => {
  console.error('Robot durdu:', e.message);
  process.exit(1);
});

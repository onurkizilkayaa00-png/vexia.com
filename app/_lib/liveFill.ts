import { withFocus } from './focus';
// Robotun haberlerini sayfalardaki örnek kutuların yerine yerleştirir (sunucuda ve tarayıcıda çalışır).
// Kutular sırayla dolar; haber biterse kalan kutularda örnek içerik kalır.

import type { LiveShort, LiveStory } from './live';
import { storyTag } from './categoryHref';

export const LIVE_FALLBACK_IMG = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

export function firstSentence(text: string) {
  const m = text.match(/^.{40,220}?[.!?…؟。](?=\s|$)/);
  return m ? m[0] : text.length > 200 ? `${text.slice(0, 197).replace(/\s+\S*$/, '')}…` : text;
}

// Örnek kutulardaki alan adlarının hepsini karşılar (articleId, id, slug, tag, badge, label, alt, subtitle...)
export function storyFields(s: LiveStory) {
  const tag = storyTag(s);
  return {
    articleId: s.slug,
    slug: s.slug,
    date: s.publishedAt,
    title: s.title,
    tag,
    badge: tag,
    category: tag,
    img: s.image ? (s.hasFocus ? withFocus(s.image, s.focusX, s.focusY) : s.image) : LIVE_FALLBACK_IMG,
    image: s.image ? (s.hasFocus ? withFocus(s.image, s.focusX, s.focusY) : s.image) : LIVE_FALLBACK_IMG,
    alt: s.title,
    subtitle: firstSentence(s.summary),
    summary: s.summary,
    excerpt: firstSentence(s.summary),
    live: true,
  };
}

export function makeTaker(list: LiveStory[]) {
  let i = 0;
  const take = () => list[i++];
  return {
    // Tek kutu
    one<T extends object>(sample: T): T {
      const s = list[i];
      if (!s) return sample;
      i++;
      return { ...sample, ...pickFields(sample, s) } as T;
    },
    // Bir kutu listesi
    fill<T extends object>(samples: T[]): T[] {
      return samples.map((x) => {
        const s = list[i];
        if (!s) return x;
        i++;
        return { ...x, ...pickFields(x, s) } as T;
      });
    },
    take,
    get left() {
      return list.length - i;
    },
  };
}

// Yalnızca örnek kutuda zaten olan alanları değiştir (id gibi sayısal alanlar korunur, articleId/slug güncellenir)
function pickFields<T extends object>(sample: T, s: LiveStory) {
  const f = storyFields(s) as Record<string, unknown>;
  const out: Record<string, unknown> = { live: true };
  for (const k of Object.keys(sample)) {
    if (k in f) out[k] = f[k];
  }
  if (!('articleId' in sample) && !('slug' in sample)) out.articleId = s.slug;
  return out;
}

export function fillVideos<T extends { title: string; img: string; embedUrl: string; date?: string; badge?: string }>(samples: T[], shorts: LiveShort[]): T[] {
  if (!shorts.length) return samples;
  // Canlı videolar örneklerin yerine geçer; sayı örnek sayısıyla sınırlı değil (kategori sayfalarında 50'ye kadar)
  return shorts.map((v, i) => {
    const x = { ...samples[i % samples.length], id: i + 1 } as T;
    return {
      ...x,
      title: v.title,
      img: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      embedUrl: `https://www.youtube.com/shorts/${v.id}`,
      ...('date' in x ? { date: v.date } : {}),
      ...('badge' in x ? { badge: v.channel.toUpperCase() } : {}),
    };
  });
}

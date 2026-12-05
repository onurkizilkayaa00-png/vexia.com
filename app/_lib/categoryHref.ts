// Haber kategorisi -> sitedeki kategori sayfası
const CATEGORY_PAGE: Record<string, string> = {
  world: 'world', politics: 'politics', economy: 'economy', business: 'economy', tech: 'tech', ai: 'ai',
  science: 'tech', health: 'lifestyle', environment: 'world', entertainment: 'entertainment', movies: 'movies',
  'tv-series': 'tv-series', music: 'entertainment', celebrity: 'entertainment', culture: 'art-culture',
  lifestyle: 'lifestyle', travel: 'travel', sports: 'world', food: 'gastronomy', 'fashion-women': 'lifestyle', 'fashion-men': 'lifestyle',
};

export function categoryHref(category: string) {
  return `/category/${CATEGORY_PAGE[category] || 'world'}`;
}

// Kategori adları (robot etiketi İngilizce bıraktıysa sayfanın diline çevrilir)
const NAMES: Record<string, Record<string, string>> = {
  world: { en: 'WORLD', tr: 'DÜNYA', de: 'WELT', fr: 'MONDE', es: 'MUNDO', pt: 'MUNDO', ar: 'العالم' },
  politics: { en: 'POLITICS', tr: 'POLİTİKA', de: 'POLITIK', fr: 'POLITIQUE', es: 'POLÍTICA', pt: 'POLÍTICA', ar: 'سياسة' },
  economy: { en: 'ECONOMY', tr: 'EKONOMİ', de: 'WIRTSCHAFT', fr: 'ÉCONOMIE', es: 'ECONOMÍA', pt: 'ECONOMIA', ar: 'اقتصاد' },
  business: { en: 'BUSINESS', tr: 'İŞ DÜNYASI', de: 'UNTERNEHMEN', fr: 'ENTREPRISES', es: 'NEGOCIOS', pt: 'NEGÓCIOS', ar: 'أعمال' },
  tech: { en: 'TECH', tr: 'TEKNOLOJİ', de: 'TECHNIK', fr: 'TECH', es: 'TECNOLOGÍA', pt: 'TECNOLOGIA', ar: 'تقنية' },
  ai: { en: 'AI', tr: 'YAPAY ZEKÂ', de: 'KI', fr: 'IA', es: 'IA', pt: 'IA', ar: 'ذكاء اصطناعي' },
  science: { en: 'SCIENCE', tr: 'BİLİM', de: 'WISSENSCHAFT', fr: 'SCIENCES', es: 'CIENCIA', pt: 'CIÊNCIA', ar: 'علوم' },
  health: { en: 'HEALTH', tr: 'SAĞLIK', de: 'GESUNDHEIT', fr: 'SANTÉ', es: 'SALUD', pt: 'SAÚDE', ar: 'صحة' },
  environment: { en: 'ENVIRONMENT', tr: 'ÇEVRE', de: 'UMWELT', fr: 'ENVIRONNEMENT', es: 'MEDIO AMBIENTE', pt: 'MEIO AMBIENTE', ar: 'بيئة' },
  entertainment: { en: 'ENTERTAINMENT', tr: 'MAGAZİN', de: 'UNTERHALTUNG', fr: 'DIVERTISSEMENT', es: 'ENTRETENIMIENTO', pt: 'ENTRETENIMENTO', ar: 'ترفيه' },
  movies: { en: 'MOVIES', tr: 'SİNEMA', de: 'KINO', fr: 'CINÉMA', es: 'CINE', pt: 'CINEMA', ar: 'سينما' },
  'tv-series': { en: 'TV SERIES', tr: 'DİZİ', de: 'SERIEN', fr: 'SÉRIES', es: 'SERIES', pt: 'SÉRIES', ar: 'مسلسلات' },
  music: { en: 'MUSIC', tr: 'MÜZİK', de: 'MUSIK', fr: 'MUSIQUE', es: 'MÚSICA', pt: 'MÚSICA', ar: 'موسيقى' },
  celebrity: { en: 'CELEBRITY', tr: 'ÜNLÜLER', de: 'PROMIS', fr: 'PEOPLE', es: 'FAMOSOS', pt: 'FAMOSOS', ar: 'مشاهير' },
  culture: { en: 'CULTURE', tr: 'KÜLTÜR', de: 'KULTUR', fr: 'CULTURE', es: 'CULTURA', pt: 'CULTURA', ar: 'ثقافة' },
  lifestyle: { en: 'LIFESTYLE', tr: 'YAŞAM', de: 'LIFESTYLE', fr: 'STYLE DE VIE', es: 'ESTILO DE VIDA', pt: 'ESTILO DE VIDA', ar: 'أسلوب حياة' },
  travel: { en: 'TRAVEL', tr: 'SEYAHAT', de: 'REISEN', fr: 'VOYAGE', es: 'VIAJES', pt: 'VIAGEM', ar: 'سفر' },
  'fashion-women': { en: "WOMEN'S FASHION", tr: 'KADIN MODASI', de: 'DAMENMODE', fr: 'MODE FEMME', es: 'MODA MUJER', pt: 'MODA FEMININA', ar: 'أزياء نسائية' },
  'fashion-men': { en: "MEN'S FASHION", tr: 'ERKEK MODASI', de: 'HERRENMODE', fr: 'MODE HOMME', es: 'MODA HOMBRE', pt: 'MODA MASCULINA', ar: 'أزياء رجالية' },
  food: { en: 'FOOD', tr: 'YEMEK', de: 'ESSEN', fr: 'CUISINE', es: 'GASTRONOMÍA', pt: 'GASTRONOMIA', ar: 'طعام' },
  sports: { en: 'SPORTS', tr: 'SPOR', de: 'SPORT', fr: 'SPORT', es: 'DEPORTES', pt: 'ESPORTES', ar: 'رياضة' },
};
const EN_TAGS = new Set(Object.values(NAMES).map((n) => n.en));

export function categoryName(category: string, lang: string) {
  const n = NAMES[category];
  return n ? n[lang] || n.en : category.toUpperCase();
}

// Kutularda görünen etiket: robotun yazdığı etiket; İngilizce kaldıysa ya da yoksa kategori adı
export function storyTag(s: { tag: string | null; category: string; lang: string }) {
  const tag = (s.tag || '').trim();
  if (!tag) return categoryName(s.category, s.lang);
  if (s.lang !== 'en' && EN_TAGS.has(tag.toUpperCase())) {
    const key = Object.keys(NAMES).find((k) => NAMES[k].en === tag.toUpperCase());
    return categoryName(key || s.category, s.lang);
  }
  return tag;
}

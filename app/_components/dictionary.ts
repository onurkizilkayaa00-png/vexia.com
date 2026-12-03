// Sitenin sabit yazılarının (header, footer, menü) 7 dildeki karşılıkları.
// Bir yazıyı değiştirmek için ilgili dilin satırını düzenlemen yeterli.
// Yeni bir yazı eklerken her dile eklemeyi unutma (eksik kalırsa İngilizcesi gösterilir).

import { DEFAULT_LOCALE, isLocale, type Locale } from './i18n';

export type UIStrings = {
  popular: string;
  latest: string;
  signIn: string;
  followUs: string;
  searchPlaceholder: string;
  searchLabel: string;
  explore: string;
  watchListen: string;
  shortsVideo: string;
  aboutHeading: string;
  aboutUs: string;
  editorialStandards: string;
  contactUs: string;
  follow: string;
  privacyPolicy: string;
  termsOfService: string;
  cookiePreferences: string;
  tagline: string;
  established: string;
  rightsReserved: string;
  // Menüdeki kategori adları (anahtar: menüdeki İngilizce ad)
  categories: Record<string, string>;
};

const en: UIStrings = {
  popular: 'Popular',
  latest: 'Latest',
  signIn: 'Sign In',
  followUs: 'Follow us',
  searchPlaceholder: 'Search...',
  searchLabel: 'Search The Vexia',
  explore: 'Explore',
  watchListen: 'Watch & Listen',
  shortsVideo: 'Shorts Video',
  aboutHeading: 'About',
  aboutUs: 'About Us',
  editorialStandards: 'Editorial Standards',
  contactUs: 'Contact Us',
  follow: 'Follow',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
  cookiePreferences: 'Cookie Preferences',
  tagline: 'Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, culture, and innovation.',
  established: 'ESTABLISHED 2026 • GLOBAL EDITORIAL',
  rightsReserved: 'All Rights Reserved.',
  categories: {},
};

const tr: UIStrings = {
  popular: 'Popüler',
  latest: 'Son Haberler',
  signIn: 'Giriş Yap',
  followUs: 'Bizi Takip Edin',
  searchPlaceholder: 'Ara...',
  searchLabel: "The Vexia'da ara",
  explore: 'Keşfet',
  watchListen: 'İzle & Dinle',
  shortsVideo: 'Kısa Videolar',
  aboutHeading: 'Kurumsal',
  aboutUs: 'Hakkımızda',
  editorialStandards: 'Yayın İlkeleri',
  contactUs: 'İletişim',
  follow: 'Takip Et',
  privacyPolicy: 'Gizlilik Politikası',
  termsOfService: 'Kullanım Koşulları',
  cookiePreferences: 'Çerez Tercihleri',
  tagline: 'Dünya gündemi, kültür ve yenilik üzerine özenli analiz, titiz gazetecilik ve bağımsız bakış açısı.',
  established: 'KURULUŞ 2026 • KÜRESEL YAYIN',
  rightsReserved: 'Tüm hakları saklıdır.',
  categories: {
    World: 'Dünya', Politics: 'Siyaset', Tech: 'Teknoloji', Sports: 'Spor', Lifestyle: 'Yaşam',
    'Art-Culture': 'Sanat-Kültür', Biographies: 'Biyografiler', Economy: 'Ekonomi', 'Tv-series': 'Diziler',
    'Tv-shows': 'TV Programları', Entertainment: 'Eğlence', Poetry: 'Şiir', Gastronomy: 'Gastronomi',
    Travel: 'Seyahat', AI: 'Yapay Zekâ', 'Human-Stories': 'İnsan Hikâyeleri', Movies: 'Filmler',
    Poems: 'Şiirler', Poets: 'Şairler', 'The Feed': 'Akış',
  },
};

const de: UIStrings = {
  popular: 'Beliebt',
  latest: 'Neueste',
  signIn: 'Anmelden',
  followUs: 'Folgen Sie uns',
  searchPlaceholder: 'Suchen...',
  searchLabel: 'The Vexia durchsuchen',
  explore: 'Entdecken',
  watchListen: 'Sehen & Hören',
  shortsVideo: 'Kurzvideos',
  aboutHeading: 'Unternehmen',
  aboutUs: 'Über uns',
  editorialStandards: 'Redaktionelle Standards',
  contactUs: 'Kontakt',
  follow: 'Folgen',
  privacyPolicy: 'Datenschutzerklärung',
  termsOfService: 'Nutzungsbedingungen',
  cookiePreferences: 'Cookie-Einstellungen',
  tagline: 'Durchdachte Analysen, gründlicher Journalismus und unabhängige Perspektiven auf Weltgeschehen, Kultur und Innovation.',
  established: 'GEGRÜNDET 2026 • GLOBALE REDAKTION',
  rightsReserved: 'Alle Rechte vorbehalten.',
  categories: {
    World: 'Welt', Politics: 'Politik', Tech: 'Technik', Sports: 'Sport', Lifestyle: 'Lifestyle',
    'Art-Culture': 'Kunst & Kultur', Biographies: 'Biografien', Economy: 'Wirtschaft', 'Tv-series': 'Serien',
    'Tv-shows': 'TV-Shows', Entertainment: 'Unterhaltung', Poetry: 'Lyrik', Gastronomy: 'Gastronomie',
    Travel: 'Reisen', AI: 'KI', 'Human-Stories': 'Menschen & Geschichten', Movies: 'Filme',
    Poems: 'Gedichte', Poets: 'Dichter', 'The Feed': 'Der Feed',
  },
};

const fr: UIStrings = {
  popular: 'Populaire',
  latest: 'Dernières infos',
  signIn: 'Se connecter',
  followUs: 'Suivez-nous',
  searchPlaceholder: 'Rechercher...',
  searchLabel: 'Rechercher sur The Vexia',
  explore: 'Explorer',
  watchListen: 'Regarder & Écouter',
  shortsVideo: 'Vidéos courtes',
  aboutHeading: 'À propos',
  aboutUs: 'Qui sommes-nous',
  editorialStandards: 'Charte éditoriale',
  contactUs: 'Nous contacter',
  follow: 'Suivre',
  privacyPolicy: 'Politique de confidentialité',
  termsOfService: "Conditions d'utilisation",
  cookiePreferences: 'Préférences de cookies',
  tagline: "Des analyses réfléchies, un journalisme rigoureux et un regard indépendant sur l'actualité mondiale, la culture et l'innovation.",
  established: 'FONDÉ EN 2026 • RÉDACTION MONDIALE',
  rightsReserved: 'Tous droits réservés.',
  categories: {
    World: 'Monde', Politics: 'Politique', Tech: 'Tech', Sports: 'Sport', Lifestyle: 'Art de vivre',
    'Art-Culture': 'Art & Culture', Biographies: 'Biographies', Economy: 'Économie', 'Tv-series': 'Séries',
    'Tv-shows': 'Émissions TV', Entertainment: 'Divertissement', Poetry: 'Poésie', Gastronomy: 'Gastronomie',
    Travel: 'Voyage', AI: 'IA', 'Human-Stories': 'Histoires humaines', Movies: 'Films',
    Poems: 'Poèmes', Poets: 'Poètes', 'The Feed': 'Le Fil',
  },
};

const es: UIStrings = {
  popular: 'Popular',
  latest: 'Lo último',
  signIn: 'Iniciar sesión',
  followUs: 'Síguenos',
  searchPlaceholder: 'Buscar...',
  searchLabel: 'Buscar en The Vexia',
  explore: 'Explorar',
  watchListen: 'Ver y escuchar',
  shortsVideo: 'Vídeos cortos',
  aboutHeading: 'Nosotros',
  aboutUs: 'Quiénes somos',
  editorialStandards: 'Normas editoriales',
  contactUs: 'Contacto',
  follow: 'Seguir',
  privacyPolicy: 'Política de privacidad',
  termsOfService: 'Términos del servicio',
  cookiePreferences: 'Preferencias de cookies',
  tagline: 'Análisis rigurosos, periodismo exigente y una mirada independiente sobre la actualidad mundial, la cultura y la innovación.',
  established: 'FUNDADO EN 2026 • REDACCIÓN GLOBAL',
  rightsReserved: 'Todos los derechos reservados.',
  categories: {
    World: 'Mundo', Politics: 'Política', Tech: 'Tecnología', Sports: 'Deportes', Lifestyle: 'Estilo de vida',
    'Art-Culture': 'Arte y cultura', Biographies: 'Biografías', Economy: 'Economía', 'Tv-series': 'Series',
    'Tv-shows': 'Programas de TV', Entertainment: 'Entretenimiento', Poetry: 'Poesía', Gastronomy: 'Gastronomía',
    Travel: 'Viajes', AI: 'IA', 'Human-Stories': 'Historias humanas', Movies: 'Películas',
    Poems: 'Poemas', Poets: 'Poetas', 'The Feed': 'El Feed',
  },
};

const pt: UIStrings = {
  popular: 'Popular',
  latest: 'Últimas',
  signIn: 'Entrar',
  followUs: 'Siga-nos',
  searchPlaceholder: 'Pesquisar...',
  searchLabel: 'Pesquisar na The Vexia',
  explore: 'Explorar',
  watchListen: 'Ver e ouvir',
  shortsVideo: 'Vídeos curtos',
  aboutHeading: 'Sobre',
  aboutUs: 'Quem somos',
  editorialStandards: 'Normas editoriais',
  contactUs: 'Contato',
  follow: 'Seguir',
  privacyPolicy: 'Política de privacidade',
  termsOfService: 'Termos de serviço',
  cookiePreferences: 'Preferências de cookies',
  tagline: 'Análise criteriosa, jornalismo rigoroso e uma perspectiva independente sobre a atualidade mundial, a cultura e a inovação.',
  established: 'FUNDADO EM 2026 • REDAÇÃO GLOBAL',
  rightsReserved: 'Todos os direitos reservados.',
  categories: {
    World: 'Mundo', Politics: 'Política', Tech: 'Tecnologia', Sports: 'Esportes', Lifestyle: 'Estilo de vida',
    'Art-Culture': 'Arte e cultura', Biographies: 'Biografias', Economy: 'Economia', 'Tv-series': 'Séries',
    'Tv-shows': 'Programas de TV', Entertainment: 'Entretenimento', Poetry: 'Poesia', Gastronomy: 'Gastronomia',
    Travel: 'Viagens', AI: 'IA', 'Human-Stories': 'Histórias humanas', Movies: 'Filmes',
    Poems: 'Poemas', Poets: 'Poetas', 'The Feed': 'O Feed',
  },
};

const ar: UIStrings = {
  popular: 'الأكثر رواجًا',
  latest: 'الأحدث',
  signIn: 'تسجيل الدخول',
  followUs: 'تابعنا',
  searchPlaceholder: 'بحث...',
  searchLabel: 'ابحث في The Vexia',
  explore: 'استكشف',
  watchListen: 'شاهد واستمع',
  shortsVideo: 'فيديوهات قصيرة',
  aboutHeading: 'عن الموقع',
  aboutUs: 'من نحن',
  editorialStandards: 'المعايير التحريرية',
  contactUs: 'اتصل بنا',
  follow: 'تابع',
  privacyPolicy: 'سياسة الخصوصية',
  termsOfService: 'شروط الخدمة',
  cookiePreferences: 'تفضيلات ملفات تعريف الارتباط',
  tagline: 'تحليلات متأنية وصحافة رصينة ورؤية مستقلة لشؤون العالم والثقافة والابتكار.',
  established: 'تأسس عام 2026 • تحرير عالمي',
  rightsReserved: 'جميع الحقوق محفوظة.',
  categories: {
    World: 'العالم', Politics: 'السياسة', Tech: 'التكنولوجيا', Sports: 'الرياضة', Lifestyle: 'أسلوب الحياة',
    'Art-Culture': 'الفن والثقافة', Biographies: 'سير ذاتية', Economy: 'الاقتصاد', 'Tv-series': 'مسلسلات',
    'Tv-shows': 'برامج تلفزيونية', Entertainment: 'ترفيه', Poetry: 'الشعر', Gastronomy: 'فن الطهي',
    Travel: 'السفر', AI: 'الذكاء الاصطناعي', 'Human-Stories': 'قصص إنسانية', Movies: 'أفلام',
    Poems: 'قصائد', Poets: 'شعراء', 'The Feed': 'الموجز',
  },
};

const DICTIONARIES: Record<Locale, UIStrings> = { en, tr, de, fr, es, pt, ar };

export function getDictionary(locale: string | undefined): UIStrings {
  const base = DICTIONARIES[isLocale(locale) ? locale : DEFAULT_LOCALE];
  // Eksik yazılar İngilizceden tamamlanır
  return { ...en, ...base, categories: base.categories };
}

// Menüdeki kategori adını seçili dile çevirir; karşılığı yoksa İngilizce adı döner
// (Popular ve Latest bağlantıları da buradan çevrilir)
export function categoryLabel(t: UIStrings, label: string): string {
  if (label === 'Popular') return t.popular;
  if (label === 'Latest') return t.latest;
  return t.categories[label] || label;
}

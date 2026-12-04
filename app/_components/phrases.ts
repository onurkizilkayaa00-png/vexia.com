// Sayfalardaki sabit bölüm başlıkları, buton ve etiket yazılarının çevirileri.
// Anahtar: sayfada yazan özgün metin. Değer: dillere göre karşılığı.
// Bir dilde karşılık yoksa "en" değeri, o da yoksa özgün metin gösterilir.
// Sayfalarda <T k="..." /> bileşeniyle kullanılır (app/_components/T.tsx).

import type { Locale } from './i18n';

type Tr = Partial<Record<Locale, string>>;

export const PHRASES: Record<string, Tr> = {
  // ---------- Genel butonlar ----------
  'VIEW ALL': { tr: 'TÜMÜNÜ GÖR', de: 'ALLE ANZEIGEN', fr: 'TOUT VOIR', es: 'VER TODO', pt: 'VER TUDO', ar: 'عرض الكل' },
  'View All': { tr: 'Tümünü Gör', de: 'Alle anzeigen', fr: 'Tout voir', es: 'Ver todo', pt: 'Ver tudo', ar: 'عرض الكل' },
  'See All': { tr: 'Tümünü Gör', de: 'Alle ansehen', fr: 'Tout voir', es: 'Ver todo', pt: 'Ver tudo', ar: 'عرض الكل' },
  'More': { tr: 'Daha fazla', de: 'Mehr', fr: 'Plus', es: 'Más', pt: 'Mais', ar: 'المزيد' },
  'Load more': { tr: 'Daha fazla yükle', de: 'Mehr laden', fr: 'Charger plus', es: 'Cargar más', pt: 'Carregar mais', ar: 'تحميل المزيد' },
  'Load More News': { tr: 'Daha Fazla Haber Yükle', de: 'Weitere Nachrichten laden', fr: "Charger plus d'articles", es: 'Cargar más noticias', pt: 'Carregar mais notícias', ar: 'تحميل مزيد من الأخبار' },
  'READ': { tr: 'OKU', de: 'LESEN', fr: 'LIRE', es: 'LEER', pt: 'LER', ar: 'اقرأ' },
  'Read full story': { tr: 'Haberin tamamını oku', de: 'Ganzen Artikel lesen', fr: "Lire l'article complet", es: 'Leer la historia completa', pt: 'Ler a matéria completa', ar: 'اقرأ القصة كاملة' },
  'Read Biography': { tr: 'Biyografiyi Oku', de: 'Biografie lesen', fr: 'Lire la biographie', es: 'Leer biografía', pt: 'Ler biografia', ar: 'اقرأ السيرة' },
  'Read Profile': { tr: 'Profili Oku', de: 'Profil lesen', fr: 'Lire le profil', es: 'Leer perfil', pt: 'Ler perfil', ar: 'اقرأ الملف' },
  'View Profile': { tr: 'Profili Gör', de: 'Profil ansehen', fr: 'Voir le profil', es: 'Ver perfil', pt: 'Ver perfil', ar: 'عرض الملف' },
  'View profile': { tr: 'Profili gör', de: 'Profil ansehen', fr: 'Voir le profil', es: 'Ver perfil', pt: 'Ver perfil', ar: 'عرض الملف' },
  'VIEW PROFILE': { tr: 'PROFİLİ GÖR', de: 'PROFIL ANSEHEN', fr: 'VOIR LE PROFIL', es: 'VER PERFIL', pt: 'VER PERFIL', ar: 'عرض الملف' },
  'SHARE': { tr: 'PAYLAŞ', de: 'TEILEN', fr: 'PARTAGER', es: 'COMPARTIR', pt: 'COMPARTILHAR', ar: 'مشاركة' },
  'Share': { tr: 'Paylaş', de: 'Teilen', fr: 'Partager', es: 'Compartir', pt: 'Compartilhar', ar: 'مشاركة' },
  'SAVE': { tr: 'KAYDET', de: 'SPEICHERN', fr: 'ENREGISTRER', es: 'GUARDAR', pt: 'SALVAR', ar: 'حفظ' },
  'DISCUSS': { tr: 'TARTIŞ', de: 'DISKUTIEREN', fr: 'DISCUTER', es: 'DEBATIR', pt: 'DEBATER', ar: 'ناقش' },
  'COPY': { tr: 'KOPYALA', de: 'KOPIEREN', fr: 'COPIER', es: 'COPIAR', pt: 'COPIAR', ar: 'نسخ' },
  'Home': { tr: 'Ana Sayfa', de: 'Startseite', fr: 'Accueil', es: 'Inicio', pt: 'Início', ar: 'الرئيسية' },
  'By': { tr: 'Yazan', de: 'Von', fr: 'Par', es: 'Por', pt: 'Por', ar: 'بقلم' },
  'BY': { tr: 'YAZAN', de: 'VON', fr: 'PAR', es: 'POR', pt: 'POR', ar: 'بقلم' },
  'Last updated:': { tr: 'Son güncelleme:', de: 'Zuletzt aktualisiert:', fr: 'Dernière mise à jour :', es: 'Última actualización:', pt: 'Última atualização:', ar: 'آخر تحديث:' },
  'On this page': { tr: 'Bu sayfada', de: 'Auf dieser Seite', fr: 'Sur cette page', es: 'En esta página', pt: 'Nesta página', ar: 'في هذه الصفحة' },
  'Last 7 days': { tr: 'Son 7 gün', de: 'Letzte 7 Tage', fr: '7 derniers jours', es: 'Últimos 7 días', pt: 'Últimos 7 dias', ar: 'آخر 7 أيام' },

  // ---------- Video oynatıcı ----------
  "Bu video şu anda oynatılamıyor": { en: "This video can't be played right now", tr: 'Bu video şu anda oynatılamıyor', de: 'Dieses Video kann gerade nicht abgespielt werden', fr: 'Cette vidéo ne peut pas être lue pour le moment', es: 'Este vídeo no se puede reproducir ahora', pt: 'Este vídeo não pode ser reproduzido agora', ar: 'لا يمكن تشغيل هذا الفيديو الآن' },
  "This video can't be played right now": { tr: 'Bu video şu anda oynatılamıyor', de: 'Dieses Video kann gerade nicht abgespielt werden', fr: 'Cette vidéo ne peut pas être lue pour le moment', es: 'Este vídeo no se puede reproducir ahora', pt: 'Este vídeo não pode ser reproduzido agora', ar: 'لا يمكن تشغيل هذا الفيديو الآن' },
  'Oynatma hızı': { en: 'Playback speed', tr: 'Oynatma hızı', de: 'Wiedergabegeschwindigkeit', fr: 'Vitesse de lecture', es: 'Velocidad de reproducción', pt: 'Velocidade de reprodução', ar: 'سرعة التشغيل' },
  'Playback speed': { tr: 'Oynatma hızı', de: 'Wiedergabegeschwindigkeit', fr: 'Vitesse de lecture', es: 'Velocidad de reproducción', pt: 'Velocidade de reprodução', ar: 'سرعة التشغيل' },
  "YouTube'da aç": { en: 'Open on YouTube', tr: "YouTube'da aç", de: 'Auf YouTube öffnen', fr: 'Ouvrir sur YouTube', es: 'Abrir en YouTube', pt: 'Abrir no YouTube', ar: 'افتح على YouTube' },
  'Open on YouTube': { tr: "YouTube'da aç", de: 'Auf YouTube öffnen', fr: 'Ouvrir sur YouTube', es: 'Abrir en YouTube', pt: 'Abrir no YouTube', ar: 'افتح على YouTube' },
  'Autoplay': { tr: 'Otomatik oynat', de: 'Autoplay', fr: 'Lecture auto', es: 'Reproducción automática', pt: 'Reprodução automática', ar: 'تشغيل تلقائي' },
  'No more videos or shorts in this category yet.': { tr: 'Bu kategoride henüz başka video yok.', de: 'In dieser Kategorie gibt es noch keine weiteren Videos.', fr: "Il n'y a pas encore d'autres vidéos dans cette catégorie.", es: 'Todavía no hay más vídeos en esta categoría.', pt: 'Ainda não há mais vídeos nesta categoria.', ar: 'لا توجد مقاطع أخرى في هذا القسم بعد.' },
  'Shorts Video': { tr: 'Shorts', de: 'Shorts', fr: 'Shorts', es: 'Shorts', pt: 'Shorts', ar: 'Shorts' },
  'Watch': { tr: 'İzle', de: 'Ansehen', fr: 'Regarder', es: 'Ver', pt: 'Assistir', ar: 'شاهد' },
  'All videos': { tr: 'Tüm videolar', de: 'Alle Videos', fr: 'Toutes les vidéos', es: 'Todos los vídeos', pt: 'Todos os vídeos', ar: 'كل الفيديوهات' },

  // ---------- Ana sayfa bölümleri ----------
  'ENTERTAINMENT': { tr: 'EĞLENCE', de: 'UNTERHALTUNG', fr: 'DIVERTISSEMENT', es: 'ENTRETENIMIENTO', pt: 'ENTRETENIMENTO', ar: 'ترفيه' },
  'THE FEED': { tr: 'AKIŞ', de: 'DER FEED', fr: 'LE FIL', es: 'EL FEED', pt: 'O FEED', ar: 'الموجز' },
  'LIFESTYLE': { tr: 'YAŞAM', de: 'LIFESTYLE', fr: 'ART DE VIVRE', es: 'ESTILO DE VIDA', pt: 'ESTILO DE VIDA', ar: 'أسلوب الحياة' },
  'EXPLORE LIFESTYLE': { tr: 'YAŞAMI KEŞFET', de: 'LIFESTYLE ENTDECKEN', fr: "DÉCOUVRIR L'ART DE VIVRE", es: 'EXPLORAR ESTILO DE VIDA', pt: 'EXPLORAR ESTILO DE VIDA', ar: 'استكشف أسلوب الحياة' },
  'ECONOMY & MARKETS': { tr: 'EKONOMİ & PİYASALAR', de: 'WIRTSCHAFT & MÄRKTE', fr: 'ÉCONOMIE & MARCHÉS', es: 'ECONOMÍA Y MERCADOS', pt: 'ECONOMIA E MERCADOS', ar: 'الاقتصاد والأسواق' },
  'All Markets': { tr: 'Tüm Piyasalar', de: 'Alle Märkte', fr: 'Tous les marchés', es: 'Todos los mercados', pt: 'Todos os mercados', ar: 'كل الأسواق' },
  'Currencies': { tr: 'Döviz', de: 'Währungen', fr: 'Devises', es: 'Divisas', pt: 'Moedas', ar: 'العملات' },
  'Crypto': { tr: 'Kripto', de: 'Krypto', fr: 'Crypto', es: 'Cripto', pt: 'Cripto', ar: 'العملات المشفرة' },
  'Forex': { tr: 'Forex', de: 'Devisen', fr: 'Forex', es: 'Forex', pt: 'Forex', ar: 'الفوركس' },
  'Commodities': { tr: 'Emtia', de: 'Rohstoffe', fr: 'Matières premières', es: 'Materias primas', pt: 'Commodities', ar: 'السلع' },
  'POETRY': { tr: 'ŞİİR', de: 'LYRIK', fr: 'POÉSIE', es: 'POESÍA', pt: 'POESIA', ar: 'الشعر' },
  'ALL POEMS': { tr: 'TÜM ŞİİRLER', de: 'ALLE GEDICHTE', fr: 'TOUS LES POÈMES', es: 'TODOS LOS POEMAS', pt: 'TODOS OS POEMAS', ar: 'كل القصائد' },
  'HUMAN STORIES': { tr: 'İNSAN HİKÂYELERİ', de: 'MENSCHEN & GESCHICHTEN', fr: 'HISTOIRES HUMAINES', es: 'HISTORIAS HUMANAS', pt: 'HISTÓRIAS HUMANAS', ar: 'قصص إنسانية' },
  'Rankings': { tr: 'Sıralamalar', de: 'Ranglisten', fr: 'Classements', es: 'Rankings', pt: 'Rankings', ar: 'التصنيفات' },
  'Markets': { tr: 'Piyasalar', de: 'Märkte', fr: 'Marchés', es: 'Mercados', pt: 'Mercados', ar: 'الأسواق' },
  'Economy': { tr: 'Ekonomi', de: 'Wirtschaft', fr: 'Économie', es: 'Economía', pt: 'Economia', ar: 'الاقتصاد' },
  'Latest': { tr: 'Son Haberler', de: 'Neueste', fr: 'Dernières infos', es: 'Lo último', pt: 'Últimas', ar: 'الأحدث' },

  // ---------- Haber detay ----------
  'Sources': { tr: 'Kaynaklar', de: 'Quellen', fr: 'Sources', es: 'Fuentes', pt: 'Fontes', ar: 'المصادر' },
  'POEM OF THE MONTH': { tr: 'AYIN ŞİİRİ', de: 'GEDICHT DES MONATS', fr: 'POÈME DU MOIS', es: 'POEMA DEL MES', pt: 'POEMA DO MÊS', ar: 'قصيدة الشهر' },
  'FEATURED SELECTION': { tr: 'ÖNE ÇIKAN', de: 'AUSGEWÄHLT', fr: 'SÉLECTION', es: 'SELECCIÓN', pt: 'SELEÇÃO', ar: 'مختارات' },
  'CLASSIC VERSE': { tr: 'KLASİK DİZELER', de: 'KLASSIKER', fr: 'CLASSIQUE', es: 'CLÁSICO', pt: 'CLÁSSICO', ar: 'من الكلاسيكيات' },
  'Breaking': { tr: 'Son Dakika', de: 'Eilmeldung', fr: 'En direct', es: 'Última hora', pt: 'Última hora', ar: 'عاجل' },
  'All latest news': { tr: 'Tüm son haberler', de: 'Alle neuesten Nachrichten', fr: 'Toutes les dernières actualités', es: 'Todas las últimas noticias', pt: 'Todas as últimas notícias', ar: 'كل آخر الأخبار' },
  'THE BRIEF': { tr: 'ÖZET', de: 'KURZ GEFASST', fr: "L'ESSENTIEL", es: 'EN BREVE', pt: 'EM RESUMO', ar: 'باختصار' },
  'MOST POPULAR': { tr: 'EN ÇOK OKUNANLAR', de: 'MEISTGELESEN', fr: 'LES PLUS LUS', es: 'LO MÁS LEÍDO', pt: 'MAIS LIDAS', ar: 'الأكثر قراءة' },
  'View Discussion': { tr: 'Tartışmayı Gör', de: 'Diskussion ansehen', fr: 'Voir la discussion', es: 'Ver el debate', pt: 'Ver discussão', ar: 'عرض النقاش' },
  'Introducing Discussions': { tr: 'Tartışmalar geldi', de: 'Neu: Diskussionen', fr: 'Découvrez les discussions', es: 'Presentamos los debates', pt: 'Conheça as discussões', ar: 'تعرّف على النقاشات' },
  'Get started': { tr: 'Başla', de: 'Loslegen', fr: 'Commencer', es: 'Empezar', pt: 'Começar', ar: 'ابدأ' },
  'Subscribe to add your voice': { tr: 'Görüşünü eklemek için abone ol', de: 'Abonnieren und mitdiskutieren', fr: 'Abonnez-vous pour donner votre avis', es: 'Suscríbete para participar', pt: 'Assine para participar', ar: 'اشترك لتشارك برأيك' },

  // ---------- Eğlence / Film / Dizi ----------
  'ACTOR OF THE WEEK': { tr: 'HAFTANIN OYUNCUSU', de: 'SCHAUSPIELER DER WOCHE', fr: "L'ACTEUR DE LA SEMAINE", es: 'ACTOR DE LA SEMANA', pt: 'ATOR DA SEMANA', ar: 'ممثل الأسبوع' },
  'TV STAR OF THE WEEK': { tr: 'HAFTANIN DİZİ YILDIZI', de: 'SERIENSTAR DER WOCHE', fr: 'LA STAR TV DE LA SEMAINE', es: 'ESTRELLA DE TV DE LA SEMANA', pt: 'ESTRELA DE TV DA SEMANA', ar: 'نجم التلفزيون لهذا الأسبوع' },
  'Top Movies': { tr: 'En İyi Filmler', de: 'Top-Filme', fr: 'Meilleurs films', es: 'Mejores películas', pt: 'Melhores filmes', ar: 'أفضل الأفلام' },
  'Top TV Series': { tr: 'En İyi Diziler', de: 'Top-Serien', fr: 'Meilleures séries', es: 'Mejores series', pt: 'Melhores séries', ar: 'أفضل المسلسلات' },
  'Movies': { tr: 'Filmler', de: 'Filme', fr: 'Films', es: 'Películas', pt: 'Filmes', ar: 'أفلام' },
  'Series': { tr: 'Diziler', de: 'Serien', fr: 'Séries', es: 'Series', pt: 'Séries', ar: 'مسلسلات' },
  'IMDB Rankings': { tr: 'IMDb Sıralamaları', de: 'IMDb-Ranglisten', fr: 'Classements IMDb', es: 'Rankings de IMDb', pt: 'Rankings do IMDb', ar: 'تصنيفات IMDb' },
  'The most popular movies and TV series, ranked by IMDb.': { tr: "IMDb'ye göre en popüler filmler ve diziler.", de: 'Die beliebtesten Filme und Serien, gerankt von IMDb.', fr: 'Les films et séries les plus populaires, classés par IMDb.', es: 'Las películas y series más populares, según IMDb.', pt: 'Os filmes e séries mais populares, segundo o IMDb.', ar: 'أشهر الأفلام والمسلسلات وفق تصنيف IMDb.' },

  // ---------- Son haberler ----------
  'Latest News': { tr: 'Son Haberler', de: 'Neueste Nachrichten', fr: 'Dernières nouvelles', es: 'Últimas noticias', pt: 'Últimas notícias', ar: 'آخر الأخبار' },

  // ---------- Ekonomi ----------
  'View all markets': { tr: 'Tüm piyasaları gör', de: 'Alle Märkte anzeigen', fr: 'Voir tous les marchés', es: 'Ver todos los mercados', pt: 'Ver todos os mercados', ar: 'عرض كل الأسواق' },
  'More from Economy': { tr: 'Ekonomiden Daha Fazlası', de: 'Mehr aus Wirtschaft', fr: "Plus d'économie", es: 'Más de Economía', pt: 'Mais de Economia', ar: 'المزيد من الاقتصاد' },
  'All stories': { tr: 'Tüm haberler', de: 'Alle Artikel', fr: 'Tous les articles', es: 'Todas las noticias', pt: 'Todas as matérias', ar: 'كل القصص' },
  'Markets at a glance': { tr: 'Piyasalara bakış', de: 'Märkte im Überblick', fr: "Les marchés en un coup d'œil", es: 'Los mercados de un vistazo', pt: 'Mercados em resumo', ar: 'الأسواق في لمحة' },
  '30-day charts · hover for values': { tr: '30 günlük grafikler · değerler için üzerine gelin', de: '30-Tage-Charts · für Werte darüberfahren', fr: 'Graphiques sur 30 jours · survolez pour les valeurs', es: 'Gráficos de 30 días · pasa el cursor para ver valores', pt: 'Gráficos de 30 dias · passe o cursor para ver os valores', ar: 'رسوم 30 يومًا · مرّر المؤشر لرؤية القيم' },
  'Rates & inflation': { tr: 'Faiz & enflasyon', de: 'Zinsen & Inflation', fr: 'Taux & inflation', es: 'Tipos e inflación', pt: 'Juros e inflação', ar: 'الفائدة والتضخم' },
  'Policy rate': { tr: 'Politika faizi', de: 'Leitzins', fr: 'Taux directeur', es: 'Tipo oficial', pt: 'Taxa básica', ar: 'سعر الفائدة' },
  'Inflation': { tr: 'Enflasyon', de: 'Inflation', fr: 'Inflation', es: 'Inflación', pt: 'Inflação', ar: 'التضخم' },
  'Next meeting': { tr: 'Sonraki toplantı', de: 'Nächste Sitzung', fr: 'Prochaine réunion', es: 'Próxima reunión', pt: 'Próxima reunião', ar: 'الاجتماع القادم' },
  'Policy rate and consumer prices, % change on a year earlier': { tr: 'Politika faizi ve tüketici fiyatları, yıllık % değişim', de: 'Leitzins und Verbraucherpreise, % Veränderung zum Vorjahr', fr: 'Taux directeur et prix à la consommation, variation annuelle en %', es: 'Tipo oficial y precios al consumo, % de variación interanual', pt: 'Taxa básica e preços ao consumidor, variação % em 12 meses', ar: 'سعر الفائدة وأسعار المستهلك، نسبة التغير السنوي' },
  'Crypto & performance': { tr: 'Kripto & performans', de: 'Krypto & Performance', fr: 'Crypto & performance', es: 'Cripto y rendimiento', pt: 'Cripto e desempenho', ar: 'العملات المشفرة والأداء' },
  'Crypto and the year so far': { tr: 'Kripto ve yılbaşından bu yana', de: 'Krypto und das bisherige Jahr', fr: "La crypto et l'année jusqu'ici", es: 'Las cripto en lo que va de año', pt: 'Cripto e o ano até agora', ar: 'العملات المشفرة منذ بداية العام' },
  'Top crypto assets by market value': { tr: 'Piyasa değerine göre önde gelen kripto varlıklar', de: 'Die größten Kryptowerte nach Marktwert', fr: 'Principaux crypto-actifs par capitalisation', es: 'Principales criptoactivos por valor de mercado', pt: 'Principais criptoativos por valor de mercado', ar: 'أكبر الأصول المشفرة حسب القيمة السوقية' },
  'Asset': { tr: 'Varlık', de: 'Wert', fr: 'Actif', es: 'Activo', pt: 'Ativo', ar: 'الأصل' },
  'Price': { tr: 'Fiyat', de: 'Preis', fr: 'Prix', es: 'Precio', pt: 'Preço', ar: 'السعر' },
  'Year to date, by asset': { tr: 'Yılbaşından bu yana, varlık bazında', de: 'Seit Jahresbeginn, nach Wert', fr: "Depuis le début de l'année, par actif", es: 'En lo que va de año, por activo', pt: 'No acumulado do ano, por ativo', ar: 'منذ بداية العام، حسب الأصل' },

  // ---------- Piyasalar ----------
  'Day range': { tr: 'Gün aralığı', de: 'Tagesspanne', fr: 'Fourchette du jour', es: 'Rango del día', pt: 'Variação do dia', ar: 'نطاق اليوم' },
  'Local': { tr: 'Yerel', de: 'Lokal', fr: 'Local', es: 'Local', pt: 'Local', ar: 'محلي' },
  'World indices': { tr: 'Dünya endeksleri', de: 'Weltindizes', fr: 'Indices mondiaux', es: 'Índices mundiales', pt: 'Índices mundiais', ar: 'المؤشرات العالمية' },
  'The stories behind the numbers': { tr: 'Rakamların ardındaki haberler', de: 'Die Geschichten hinter den Zahlen', fr: 'Les histoires derrière les chiffres', es: 'Las historias detrás de las cifras', pt: 'As histórias por trás dos números', ar: 'القصص وراء الأرقام' },
  'Read Economy news': { tr: 'Ekonomi haberlerini oku', de: 'Wirtschaftsnachrichten lesen', fr: "Lire l'actualité économique", es: 'Leer noticias de economía', pt: 'Ler notícias de economia', ar: 'اقرأ أخبار الاقتصاد' },

  // ---------- Şiir ----------
  'Poetry': { tr: 'Şiir', de: 'Lyrik', fr: 'Poésie', es: 'Poesía', pt: 'Poesia', ar: 'الشعر' },
  'Poets': { tr: 'Şairler', de: 'Dichter', fr: 'Poètes', es: 'Poetas', pt: 'Poetas', ar: 'شعراء' },
  'Poet profile': { tr: 'Şair profili', de: 'Dichterprofil', fr: 'Profil du poète', es: 'Perfil del poeta', pt: 'Perfil do poeta', ar: 'ملف الشاعر' },
  'The Profile': { tr: 'Profil', de: 'Das Profil', fr: 'Le profil', es: 'El perfil', pt: 'O perfil', ar: 'الملف' },
  'This page features an excerpt from the poem.': { tr: 'Bu sayfada şiirden bir bölüm yer alıyor.', de: 'Diese Seite zeigt einen Auszug aus dem Gedicht.', fr: 'Cette page présente un extrait du poème.', es: 'Esta página muestra un fragmento del poema.', pt: 'Esta página traz um trecho do poema.', ar: 'تعرض هذه الصفحة مقتطفًا من القصيدة.' },
  'About the poem': { tr: 'Şiir hakkında', de: 'Über das Gedicht', fr: 'À propos du poème', es: 'Sobre el poema', pt: 'Sobre o poema', ar: 'عن القصيدة' },
  'About the poet': { tr: 'Şair hakkında', de: 'Über den Dichter', fr: 'À propos du poète', es: 'Sobre el poeta', pt: 'Sobre o poeta', ar: 'عن الشاعر' },
  'Previous poem': { tr: 'Önceki şiir', de: 'Vorheriges Gedicht', fr: 'Poème précédent', es: 'Poema anterior', pt: 'Poema anterior', ar: 'القصيدة السابقة' },
  'Next poem': { tr: 'Sonraki şiir', de: 'Nächstes Gedicht', fr: 'Poème suivant', es: 'Poema siguiente', pt: 'Próximo poema', ar: 'القصيدة التالية' },
  'Select a letter below to explore poets and their verses alphabetically.': { tr: 'Şairleri ve dizelerini alfabetik olarak keşfetmek için aşağıdan bir harf seçin.', de: 'Wählen Sie unten einen Buchstaben, um Dichter und ihre Verse alphabetisch zu entdecken.', fr: 'Choisissez une lettre ci-dessous pour découvrir les poètes et leurs vers par ordre alphabétique.', es: 'Elige una letra para explorar poetas y sus versos por orden alfabético.', pt: 'Escolha uma letra abaixo para explorar poetas e seus versos em ordem alfabética.', ar: 'اختر حرفًا أدناه لاستكشاف الشعراء وقصائدهم أبجديًا.' },
  'Role:': { tr: 'Rol:', de: 'Rolle:', fr: 'Rôle :', es: 'Rol:', pt: 'Função:', ar: 'الدور:' },
  'Born:': { tr: 'Doğum:', de: 'Geboren:', fr: 'Né(e) :', es: 'Nacimiento:', pt: 'Nascimento:', ar: 'الميلاد:' },
  'Words That Stay': { tr: 'Kalıcı Sözler', de: 'Worte, die bleiben', fr: 'Des mots qui restent', es: 'Palabras que permanecen', pt: 'Palavras que ficam', ar: 'كلمات تبقى' },
  'Poetry for a': { tr: 'Daha nazik bir dünya', de: 'Lyrik für eine', fr: 'De la poésie pour un', es: 'Poesía para un', pt: 'Poesia para um', ar: 'شعرٌ من أجل' },
  'kinder world.': { tr: 'için şiir.', de: 'freundlichere Welt.', fr: 'monde plus doux.', es: 'mundo más amable.', pt: 'mundo mais gentil.', ar: 'عالمٍ ألطف.' },

  // ---------- Biyografiler ----------
  'No biographies found matching your filter.': { tr: 'Filtrenize uygun biyografi bulunamadı.', de: 'Keine Biografien gefunden, die zu Ihrem Filter passen.', fr: 'Aucune biographie ne correspond à votre filtre.', es: 'No se encontraron biografías con ese filtro.', pt: 'Nenhuma biografia encontrada com esse filtro.', ar: 'لا توجد سير ذاتية تطابق التصفية.' },
  'Reset Filters': { tr: 'Filtreleri Sıfırla', de: 'Filter zurücksetzen', fr: 'Réinitialiser les filtres', es: 'Restablecer filtros', pt: 'Redefinir filtros', ar: 'إعادة ضبط التصفية' },

  // ---------- Arama ----------
  'Showing': { tr: 'Gösterilen:', de: 'Angezeigt:', fr: 'Affichage :', es: 'Mostrando', pt: 'Mostrando', ar: 'عرض' },
  'articles': { tr: 'haber', de: 'Artikel', fr: 'articles', es: 'artículos', pt: 'artigos', ar: 'مقالات' },
  'Sort:': { tr: 'Sırala:', de: 'Sortieren:', fr: 'Trier :', es: 'Ordenar:', pt: 'Ordenar:', ar: 'ترتيب:' },
  'Relevance': { tr: 'İlgililik', de: 'Relevanz', fr: 'Pertinence', es: 'Relevancia', pt: 'Relevância', ar: 'الأكثر صلة' },
  'Newest': { tr: 'En yeni', de: 'Neueste', fr: 'Plus récents', es: 'Más recientes', pt: 'Mais recentes', ar: 'الأحدث' },
  'Oldest': { tr: 'En eski', de: 'Älteste', fr: 'Plus anciens', es: 'Más antiguos', pt: 'Mais antigos', ar: 'الأقدم' },
  'Search The Vexia for news, analysis and biographies.': { tr: "The Vexia'da haber, analiz ve biyografi arayın.", de: 'Durchsuchen Sie The Vexia nach Nachrichten, Analysen und Biografien.', fr: 'Recherchez des actualités, analyses et biographies sur The Vexia.', es: 'Busca noticias, análisis y biografías en The Vexia.', pt: 'Pesquise notícias, análises e biografias na The Vexia.', ar: 'ابحث في The Vexia عن الأخبار والتحليلات والسير الذاتية.' },
  'Check the spelling or try a broader term.': { tr: 'Yazımı kontrol edin ya da daha genel bir kelime deneyin.', de: 'Prüfen Sie die Schreibweise oder versuchen Sie einen allgemeineren Begriff.', fr: "Vérifiez l'orthographe ou essayez un terme plus général.", es: 'Revisa la ortografía o prueba un término más general.', pt: 'Verifique a ortografia ou tente um termo mais amplo.', ar: 'تحقق من الإملاء أو جرّب كلمة أعم.' },
};

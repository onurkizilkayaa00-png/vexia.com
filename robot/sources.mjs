// Robotun takip ettiği haber kaynakları (RSS akışları).
//
// scope:
//   world          -> dünya gündemi (ana sayfa sol kutular, tüm dillerde yayınlanır)
//   entertainment  -> magazin / eğlence (ana sayfa sağ kutular, tüm dillerde yayınlanır)
//   local          -> o dilin ülke(ler)ine ait haber (büyük manşet; sadece o dilde yayınlanır)
// category: haberin varsayılan kategorisi (yapay zekâ gerekirse değiştirir)
//
// Kaynak eklemek / çıkarmak için bu listeyi düzenlemen yeterli.
// Bir akış çalışmazsa robot onu atlar ve çalışma kaydına (robot_runs) yazar.

// Robotun ASLA kullanmayacağı siteler (kaynak, görsel ya da link olarak).
// Bu alan adlarından ve alt alan adlarından gelen hiçbir haber alınmaz.
export const BLOCKED_DOMAINS = ['haberler.com', 'sondakika.com'];

export const SOURCES = [
  // ---------------- Dünya (İngilizce) ----------------
  { name: 'BBC News', site: 'https://www.bbc.com/news', feed: 'https://feeds.bbci.co.uk/news/world/rss.xml', lang: 'en', scope: 'world', category: 'world' },
  { name: 'The Guardian', site: 'https://www.theguardian.com', feed: 'https://www.theguardian.com/world/rss', lang: 'en', scope: 'world', category: 'world' },
  { name: 'Al Jazeera', site: 'https://www.aljazeera.com', feed: 'https://www.aljazeera.com/xml/rss/all.xml', lang: 'en', scope: 'world', category: 'world' },
  { name: 'NPR', site: 'https://www.npr.org', feed: 'https://feeds.npr.org/1004/rss.xml', lang: 'en', scope: 'world', category: 'world' },
  { name: 'DW', site: 'https://www.dw.com/en', feed: 'https://rss.dw.com/rdf/rss-en-all', lang: 'en', scope: 'world', category: 'world' },
  { name: 'France 24', site: 'https://www.france24.com/en', feed: 'https://www.france24.com/en/rss', lang: 'en', scope: 'world', category: 'world' },
  { name: 'The New York Times', site: 'https://www.nytimes.com', feed: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml', lang: 'en', scope: 'world', category: 'world' },
  { name: 'Sky News', site: 'https://news.sky.com', feed: 'https://feeds.skynews.com/feeds/rss/world.xml', lang: 'en', scope: 'world', category: 'world' },
  { name: 'BBC Business', site: 'https://www.bbc.com/news/business', feed: 'https://feeds.bbci.co.uk/news/business/rss.xml', lang: 'en', scope: 'world', category: 'economy' },
  { name: 'CNBC', site: 'https://www.cnbc.com', feed: 'https://www.cnbc.com/id/100727362/device/rss/rss.html', lang: 'en', scope: 'world', category: 'economy' },
  { name: 'BBC Technology', site: 'https://www.bbc.com/news/technology', feed: 'https://feeds.bbci.co.uk/news/technology/rss.xml', lang: 'en', scope: 'world', category: 'tech' },
  { name: 'The Verge', site: 'https://www.theverge.com', feed: 'https://www.theverge.com/rss/index.xml', lang: 'en', scope: 'world', category: 'tech' },
  { name: 'TechCrunch', site: 'https://techcrunch.com', feed: 'https://techcrunch.com/feed/', lang: 'en', scope: 'world', category: 'tech' },
  { name: 'Wired', site: 'https://www.wired.com', feed: 'https://www.wired.com/feed/rss', lang: 'en', scope: 'world', category: 'tech' },
  { name: 'CoinDesk', site: 'https://www.coindesk.com', feed: 'https://www.coindesk.com/arc/outboundfeeds/rss/', lang: 'en', scope: 'world', category: 'economy' },
  { name: 'BBC Science', site: 'https://www.bbc.com/news/science_and_environment', feed: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', lang: 'en', scope: 'world', category: 'science' },
  { name: 'BBC Health', site: 'https://www.bbc.com/news/health', feed: 'https://feeds.bbci.co.uk/news/health/rss.xml', lang: 'en', scope: 'world', category: 'health' },
  { name: 'The Guardian Travel', site: 'https://www.theguardian.com/travel', feed: 'https://www.theguardian.com/travel/rss', lang: 'en', scope: 'world', category: 'travel' },
  { name: 'The Guardian Life & Style', site: 'https://www.theguardian.com/lifeandstyle', feed: 'https://www.theguardian.com/lifeandstyle/rss', lang: 'en', scope: 'world', category: 'lifestyle' },

  // ---------------- İnsan hikâyeleri (günde toplam 5 tane yazılır) ----------------
  { name: 'The Guardian Experience', site: 'https://www.theguardian.com/lifeandstyle/series/experience', feed: 'https://www.theguardian.com/lifeandstyle/series/experience/rss', lang: 'en', scope: 'human', category: 'lifestyle' },
  { name: 'Good News Network', site: 'https://www.goodnewsnetwork.org', feed: 'https://www.goodnewsnetwork.org/feed/', lang: 'en', scope: 'human', category: 'lifestyle' },
  { name: 'Positive News', site: 'https://www.positive.news', feed: 'https://www.positive.news/feed/', lang: 'en', scope: 'human', category: 'lifestyle' },
  { name: 'BBC Stories', site: 'https://www.bbc.com/news/stories', feed: 'https://feeds.bbci.co.uk/news/stories/rss.xml', lang: 'en', scope: 'human', category: 'lifestyle' },
  { name: 'NPR Storycorps', site: 'https://www.npr.org/series/4516989/storycorps', feed: 'https://feeds.npr.org/4516989/rss.xml', lang: 'en', scope: 'human', category: 'lifestyle' },
  { name: 'Reasons to be Cheerful', site: 'https://reasonstobecheerful.world', feed: 'https://reasonstobecheerful.world/feed/', lang: 'en', scope: 'human', category: 'lifestyle' },

  // ---------------- Magazin / Eğlence (İngilizce) ----------------
  { name: 'BBC Entertainment', site: 'https://www.bbc.com/news/entertainment_and_arts', feed: 'https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml', lang: 'en', scope: 'entertainment', category: 'entertainment' },
  { name: 'Variety', site: 'https://variety.com', feed: 'https://variety.com/feed/', lang: 'en', scope: 'entertainment', category: 'entertainment' },
  { name: 'The Hollywood Reporter', site: 'https://www.hollywoodreporter.com', feed: 'https://www.hollywoodreporter.com/feed/', lang: 'en', scope: 'entertainment', category: 'entertainment' },
  { name: 'Deadline', site: 'https://deadline.com', feed: 'https://deadline.com/feed/', lang: 'en', scope: 'entertainment', category: 'entertainment' },
  { name: 'The Guardian Culture', site: 'https://www.theguardian.com/culture', feed: 'https://www.theguardian.com/culture/rss', lang: 'en', scope: 'entertainment', category: 'entertainment' },
  { name: 'E! News', site: 'https://www.eonline.com', feed: 'https://www.eonline.com/syndication/feeds/rssfeeds/topstories.xml', lang: 'en', scope: 'entertainment', category: 'entertainment' },

  // ---------------- Türkiye (Türkçe) ----------------
  { name: 'NTV', site: 'https://www.ntv.com.tr', feed: 'https://www.ntv.com.tr/gundem.rss', lang: 'tr', scope: 'local', category: 'world' },
  { name: 'Hürriyet', site: 'https://www.hurriyet.com.tr', feed: 'https://www.hurriyet.com.tr/rss/gundem', lang: 'tr', scope: 'local', category: 'world' },
  { name: 'BBC Türkçe', site: 'https://www.bbc.com/turkce', feed: 'https://feeds.bbci.co.uk/turkce/rss.xml', lang: 'tr', scope: 'local', category: 'world' },
  { name: 'DW Türkçe', site: 'https://www.dw.com/tr', feed: 'https://rss.dw.com/rdf/rss-tur-all', lang: 'tr', scope: 'local', category: 'world' },
  { name: 'CNN Türk', site: 'https://www.cnnturk.com', feed: 'https://www.cnnturk.com/feed/rss/all/news', lang: 'tr', scope: 'local', category: 'world' },
  { name: 'TRT Haber', site: 'https://www.trthaber.com', feed: 'https://www.trthaber.com/sondakika.rss', lang: 'tr', scope: 'local', category: 'world' },
  { name: 'Anadolu Ajansı', site: 'https://www.aa.com.tr/tr', feed: 'https://www.aa.com.tr/tr/rss/default?cat=guncel', lang: 'tr', scope: 'local', category: 'world' },

  // ---------------- Almanya (Almanca) ----------------
  { name: 'tagesschau', site: 'https://www.tagesschau.de', feed: 'https://www.tagesschau.de/xml/rss2/', lang: 'de', scope: 'local', category: 'world' },
  { name: 'DER SPIEGEL', site: 'https://www.spiegel.de', feed: 'https://www.spiegel.de/schlagzeilen/index.rss', lang: 'de', scope: 'local', category: 'world' },
  { name: 'ZEIT ONLINE', site: 'https://www.zeit.de', feed: 'https://newsfeed.zeit.de/index', lang: 'de', scope: 'local', category: 'world' },
  { name: 'DW Deutsch', site: 'https://www.dw.com/de', feed: 'https://rss.dw.com/rdf/rss-de-all', lang: 'de', scope: 'local', category: 'world' },
  { name: 'FAZ', site: 'https://www.faz.net', feed: 'https://www.faz.net/rss/aktuell/', lang: 'de', scope: 'local', category: 'world' },

  // ---------------- Fransa (Fransızca) ----------------
  { name: 'Le Monde', site: 'https://www.lemonde.fr', feed: 'https://www.lemonde.fr/rss/une.xml', lang: 'fr', scope: 'local', category: 'world' },
  { name: 'France 24', site: 'https://www.france24.com/fr', feed: 'https://www.france24.com/fr/rss', lang: 'fr', scope: 'local', category: 'world' },
  { name: 'Le Figaro', site: 'https://www.lefigaro.fr', feed: 'https://www.lefigaro.fr/rss/figaro_actualites.xml', lang: 'fr', scope: 'local', category: 'world' },
  { name: 'franceinfo', site: 'https://www.francetvinfo.fr', feed: 'https://www.francetvinfo.fr/titres.rss', lang: 'fr', scope: 'local', category: 'world' },

  // ---------------- İspanya / Latin Amerika (İspanyolca) ----------------
  { name: 'El País', site: 'https://elpais.com', feed: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada', lang: 'es', scope: 'local', category: 'world' },
  { name: 'BBC Mundo', site: 'https://www.bbc.com/mundo', feed: 'https://feeds.bbci.co.uk/mundo/rss.xml', lang: 'es', scope: 'local', category: 'world' },
  { name: 'El Mundo', site: 'https://www.elmundo.es', feed: 'https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml', lang: 'es', scope: 'local', category: 'world' },
  { name: '20minutos', site: 'https://www.20minutos.es', feed: 'https://www.20minutos.es/rss/', lang: 'es', scope: 'local', category: 'world' },

  // ---------------- Brezilya / Portekiz (Portekizce) ----------------
  { name: 'g1', site: 'https://g1.globo.com', feed: 'https://g1.globo.com/rss/g1/', lang: 'pt', scope: 'local', category: 'world' },
  { name: 'BBC News Brasil', site: 'https://www.bbc.com/portuguese', feed: 'https://feeds.bbci.co.uk/portuguese/rss.xml', lang: 'pt', scope: 'local', category: 'world' },
  { name: 'Folha de S.Paulo', site: 'https://www.folha.uol.com.br', feed: 'https://feeds.folha.uol.com.br/emcimadahora/rss091.xml', lang: 'pt', scope: 'local', category: 'world' },
  { name: 'RTP Notícias', site: 'https://www.rtp.pt/noticias', feed: 'https://www.rtp.pt/noticias/rss', lang: 'pt', scope: 'local', category: 'world' },

  // ---------------- Arap dünyası (Arapça) ----------------
  { name: 'BBC عربي', site: 'https://www.bbc.com/arabic', feed: 'https://feeds.bbci.co.uk/arabic/rss.xml', lang: 'ar', scope: 'local', category: 'world' },
  { name: 'DW عربية', site: 'https://www.dw.com/ar', feed: 'https://rss.dw.com/rdf/rss-ar-all', lang: 'ar', scope: 'local', category: 'world' },
  { name: 'فرانس 24', site: 'https://www.france24.com/ar', feed: 'https://www.france24.com/ar/rss', lang: 'ar', scope: 'local', category: 'world' },
  { name: 'سكاي نيوز عربية', site: 'https://www.skynewsarabia.com', feed: 'https://www.skynewsarabia.com/rss.xml', lang: 'ar', scope: 'local', category: 'world' },
];

// Yerel haberlerin hangi dilde yazılacağı = kaynağın dili.
// Ana sayfadaki büyük manşet için ülke -> dil eşleşmesi sitede (app/_components/i18n.ts) yapılır.
export const LOCAL_LANGS = ['tr', 'de', 'fr', 'es', 'pt', 'ar'];

// Dünya ve magazin haberleri bu dillerin hepsinde yazılır
export const ALL_LANGS = ['en', 'tr', 'de', 'fr', 'es', 'pt', 'ar'];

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
  // Kültür-sanat, seyahat, yemek ve bilim bölümleri (4 saatte bir)
  { name: 'The Guardian Culture', site: 'https://www.theguardian.com/culture', feed: 'https://www.theguardian.com/uk/culture/rss', lang: 'en', scope: 'world', category: 'culture' },
  { name: 'BBC Entertainment & Arts', site: 'https://www.bbc.com/news/entertainment_and_arts', feed: 'https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml', lang: 'en', scope: 'world', category: 'culture' },
  { name: 'Smithsonian Arts & Culture', site: 'https://www.smithsonianmag.com/arts-culture/', feed: 'https://www.smithsonianmag.com/rss/arts-culture/', lang: 'en', scope: 'world', category: 'culture' },
  { name: 'Artnet News', site: 'https://news.artnet.com', feed: 'https://news.artnet.com/feed', lang: 'en', scope: 'world', category: 'culture' },
  { name: 'Condé Nast Traveler', site: 'https://www.cntraveler.com', feed: 'https://www.cntraveler.com/feed/rss', lang: 'en', scope: 'world', category: 'travel' },
  { name: 'BBC Travel', site: 'https://www.bbc.com/travel', feed: 'https://www.bbc.com/travel/feed.rss', lang: 'en', scope: 'world', category: 'travel' },
  { name: 'The Guardian Food', site: 'https://www.theguardian.com/food', feed: 'https://www.theguardian.com/food/rss', lang: 'en', scope: 'world', category: 'food' },
  { name: 'Eater', site: 'https://www.eater.com', feed: 'https://www.eater.com/rss/index.xml', lang: 'en', scope: 'world', category: 'food' },
  { name: 'Bon Appétit', site: 'https://www.bonappetit.com', feed: 'https://www.bonappetit.com/feed/rss', lang: 'en', scope: 'world', category: 'food' },
  { name: 'The Guardian Science', site: 'https://www.theguardian.com/science', feed: 'https://www.theguardian.com/science/rss', lang: 'en', scope: 'world', category: 'science' },
  { name: 'ScienceDaily', site: 'https://www.sciencedaily.com', feed: 'https://www.sciencedaily.com/rss/top/science.xml', lang: 'en', scope: 'world', category: 'science' },
  { name: 'The Guardian Travel', site: 'https://www.theguardian.com/travel', feed: 'https://www.theguardian.com/travel/rss', lang: 'en', scope: 'world', category: 'travel' },
  { name: 'The Guardian Life & Style', site: 'https://www.theguardian.com/lifeandstyle', feed: 'https://www.theguardian.com/lifeandstyle/rss', lang: 'en', scope: 'world', category: 'lifestyle' },

  // ---------------- İngiltere gündemi (İngiltere'den girenlerin manşeti) ----------------
  { name: 'BBC News UK', site: 'https://www.bbc.co.uk/news/uk', feed: 'https://feeds.bbci.co.uk/news/uk/rss.xml', lang: 'en', country: 'gb', scope: 'local', category: 'world' },
  { name: 'The Guardian UK', site: 'https://www.theguardian.com/uk-news', feed: 'https://www.theguardian.com/uk-news/rss', lang: 'en', country: 'gb', scope: 'local', category: 'world' },
  { name: 'Sky News UK', site: 'https://news.sky.com/uk', feed: 'https://feeds.skynews.com/feeds/rss/uk.xml', lang: 'en', country: 'gb', scope: 'local', category: 'world' },
  { name: 'The Independent UK', site: 'https://www.independent.co.uk/news/uk', feed: 'https://www.independent.co.uk/news/uk/rss', lang: 'en', country: 'gb', scope: 'local', category: 'world' },

  // ---------------- ABD gündemi (ABD'den girenlerin manşeti) ----------------
  { name: 'NPR National', site: 'https://www.npr.org/sections/national', feed: 'https://feeds.npr.org/1003/rss.xml', lang: 'en', country: 'us', scope: 'local', category: 'world' },
  { name: 'CBS News US', site: 'https://www.cbsnews.com/us', feed: 'https://www.cbsnews.com/latest/rss/us', lang: 'en', country: 'us', scope: 'local', category: 'world' },
  { name: 'ABC News US', site: 'https://abcnews.go.com/US', feed: 'https://abcnews.go.com/abcnews/usheadlines', lang: 'en', country: 'us', scope: 'local', category: 'world' },
  { name: 'The New York Times US', site: 'https://www.nytimes.com/section/us', feed: 'https://rss.nytimes.com/services/xml/rss/nyt/US.xml', lang: 'en', country: 'us', scope: 'local', category: 'world' },

  // ---------------- Moda (Yaşam bölümündeki kadın / erkek kutuları) ----------------
  { name: 'Vogue', site: 'https://www.vogue.com', feed: 'https://www.vogue.com/feed/rss', lang: 'en', scope: 'world', category: 'fashion-women' },
  { name: "Harper's Bazaar", site: 'https://www.harpersbazaar.com', feed: 'https://www.harpersbazaar.com/rss/all.xml/', lang: 'en', scope: 'world', category: 'fashion-women' },
  { name: 'ELLE', site: 'https://www.elle.com', feed: 'https://www.elle.com/rss/all.xml/', lang: 'en', scope: 'world', category: 'fashion-women' },
  { name: 'The Guardian Fashion', site: 'https://www.theguardian.com/fashion', feed: 'https://www.theguardian.com/fashion/rss', lang: 'en', scope: 'world', category: 'fashion-women' },
  { name: 'GQ', site: 'https://www.gq.com', feed: 'https://www.gq.com/feed/rss', lang: 'en', scope: 'world', category: 'fashion-men' },
  { name: 'Esquire', site: 'https://www.esquire.com', feed: 'https://www.esquire.com/rss/all.xml/', lang: 'en', scope: 'world', category: 'fashion-men' },
  { name: 'Highsnobiety', site: 'https://www.highsnobiety.com', feed: 'https://www.highsnobiety.com/feed/', lang: 'en', scope: 'world', category: 'fashion-men' },
  { name: 'The Guardian Menswear', site: 'https://www.theguardian.com/fashion/mens-fashion', feed: 'https://www.theguardian.com/fashion/mens-fashion/rss', lang: 'en', scope: 'world', category: 'fashion-men' },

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

// Yerel manşet sürümleri: ülke + yazıldığı dil. İngiltere ve ABD İngilizce yazılır.
export const LOCAL_EDITIONS = [
  ...LOCAL_LANGS.map((l) => ({ country: l, lang: l })),
  { country: 'gb', lang: 'en' },
  { country: 'us', lang: 'en' },
];

// Dünya ve magazin haberleri bu dillerin hepsinde yazılır
export const ALL_LANGS = ['en', 'tr', 'de', 'fr', 'es', 'pt', 'ar'];

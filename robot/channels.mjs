// Ana sayfadaki "Shorts Video" bölümü için YouTube kanalları.
// handle: kanal adresindeki @ ile başlayan isim (youtube.com/@BlacktipH -> 'BlacktipH').
// Robot kanal kimliğini kendisi bulur; bir kanal bulunamazsa atlanır ve çalışma kaydına yazılır.
// Ana sayfada her kategoriden en yeni videolar karışık sırayla gösterilir.

export const CHANNELS = [
  // Sinema (fragmanlar, film haberleri)
  { handle: 'RottenTomatoesTRAILERS', category: 'movies' },
  { handle: 'Fandango', category: 'movies' },
  { handle: 'ScreenRant', category: 'movies' },

  // Dizi / TV
  { handle: 'Netflix', category: 'tv' },
  { handle: 'hbomax', category: 'tv' },
  { handle: 'PrimeVideo', category: 'tv' },

  // Magazin / eğlence
  { handle: 'Variety', category: 'entertainment' },
  { handle: 'enews', category: 'entertainment' },

  // Seyahat
  { handle: 'BeautifulDestinations', category: 'travel' },
  { handle: 'LostLeBlanc', category: 'travel' },

  // Sanat ve kültür
  { handle: 'GreatArtExplained', category: 'culture' },
  { handle: 'TEDEd', category: 'culture' },

  // Balık avı: büyük, gerçek balıklar (ana sayfada en az 5 video)
  { handle: 'BlacktipH', category: 'fishing' },
  { handle: 'AddictiveFishing', category: 'fishing' },
  { handle: 'JigginWithJordan', category: 'fishing' },

  // Dünya haberleri
  { handle: 'BBCNews', category: 'news' },
  { handle: 'Reuters', category: 'news' },

  // Spor
  { handle: 'ESPN', category: 'sports' },
  { handle: 'houseofhighlights', category: 'sports' },

  // Finans ve piyasalar
  { handle: 'CNBC', category: 'finance' },
  { handle: 'markets', category: 'finance' }, // Bloomberg Television

  // Bitcoin ve kripto
  { handle: 'CoinBureau', category: 'crypto' },
  { handle: 'CoinDesk', category: 'crypto' },

  // Teknoloji
  { handle: 'mkbhd', category: 'tech' },
  { handle: 'Mrwhosetheboss', category: 'tech' },

  // Bilim ve uzay
  { handle: 'NASA', category: 'science' },
  { handle: 'veritasium', category: 'science' },

  // Doğa ve hayvanlar
  { handle: 'NatGeo', category: 'nature' },
  { handle: 'bbcearth', category: 'nature' },

  // Yemek
  { handle: 'gordonramsay', category: 'food' },
  { handle: 'JoshuaWeissman', category: 'food' },

  // Arabalar
  { handle: 'TopGear', category: 'cars' },

  // Makyaj ve güzellik
  { handle: 'NikkieTutorials', category: 'beauty' },
  { handle: 'sephora', category: 'beauty' },

  // ---------------- Dile özel kanallar (o dildeki sayfada önce bunlar gösterilir) ----------------
  // Türkçe
  { handle: 'cnnturk', category: 'news', lang: 'tr' },
  { handle: 'trthaber', category: 'news', lang: 'tr' },
  { handle: 'ntv', category: 'news', lang: 'tr' },
  { handle: 'beINSPORTSTurkiye', category: 'sports', lang: 'tr' },
  { handle: 'refikaninmutfagi', category: 'food', lang: 'tr' },
  { handle: 'ShiftDeleteNet', category: 'tech', lang: 'tr' },
  { handle: 'EvrimAgaci', category: 'science', lang: 'tr' },
  // Deutsch
  { handle: 'tagesschau', category: 'news', lang: 'de' },
  { handle: 'ZDFheute', category: 'news', lang: 'de' },
  { handle: 'sportschau', category: 'sports', lang: 'de' },
  { handle: 'galileo', category: 'science', lang: 'de' },
  { handle: 'MrWissen2go', category: 'news', lang: 'de' },
  { handle: 'chefkoch', category: 'food', lang: 'de' },
  // Français
  { handle: 'franceinfo', category: 'news', lang: 'fr' },
  { handle: 'BFMTV', category: 'news', lang: 'fr' },
  { handle: 'lemondefr', category: 'news', lang: 'fr' },
  { handle: 'lequipe', category: 'sports', lang: 'fr' },
  { handle: 'Micode', category: 'tech', lang: 'fr' },
  // Español
  { handle: 'elpais', category: 'news', lang: 'es' },
  { handle: 'rtvenoticias', category: 'news', lang: 'es' },
  { handle: 'marca', category: 'sports', lang: 'es' },
  { handle: 'CuriosaMente', category: 'science', lang: 'es' },
  { handle: 'DotCSV', category: 'tech', lang: 'es' },
  // Português
  { handle: 'jovempannews', category: 'news', lang: 'pt' },
  { handle: 'CNNBrasil', category: 'news', lang: 'pt' },
  { handle: 'geglobo', category: 'sports', lang: 'pt' },
  { handle: 'ManualdoMundo', category: 'science', lang: 'pt' },
  { handle: 'canaltech', category: 'tech', lang: 'pt' },
  // العربية
  { handle: 'aljazeera', category: 'news', lang: 'ar' },
  { handle: 'AlArabiya', category: 'news', lang: 'ar' },
  { handle: 'skynewsarabia', category: 'news', lang: 'ar' },
  { handle: 'ajplusarabi', category: 'news', lang: 'ar' },
  { handle: 'Daheeh', category: 'science', lang: 'ar' },
];

// Ana sayfadaki 50 kutunun kategorilere dağılımı (toplam 50)
export const SHORTS_MIX = {
  fishing: 6, news: 4, sports: 5, finance: 4, crypto: 4, tech: 5,
  science: 4, nature: 5, food: 4, cars: 4, beauty: 5,
};

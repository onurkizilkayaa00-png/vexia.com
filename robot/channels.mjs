// Ana sayfadaki "Shorts Video" bölümü için YouTube kanalları.
// handle: kanal adresindeki @ ile başlayan isim (youtube.com/@BlacktipH -> 'BlacktipH').
// Robot kanal kimliğini kendisi bulur; bir kanal bulunamazsa atlanır ve çalışma kaydına yazılır.
// Ana sayfada her kategoriden en yeni videolar karışık sırayla gösterilir.

export const CHANNELS = [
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
  { handle: 'mikaylanogueira', category: 'beauty' },
];

// Ana sayfadaki 50 kutunun kategorilere dağılımı (toplam 50)
export const SHORTS_MIX = {
  fishing: 6, news: 4, sports: 5, finance: 4, crypto: 4, tech: 5,
  science: 4, nature: 5, food: 4, cars: 4, beauty: 5,
};

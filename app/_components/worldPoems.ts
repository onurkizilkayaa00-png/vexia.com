// Ana sayfadaki Poetry kutuları: her dilde o dilin telifsiz (1929 öncesi) klasik şiirleri.
// Detay sayfaları /poem/[slug] adresinde açılır (poetryData.ts bu listeyi de okur).

export type WorldPoem = {
  id: string;
  title: string;
  poet: string;
  lines: string;
  slug: string;
  theme: string;
  readTime: string;
  fullText?: string;
};

export const WORLD_POEMS: WorldPoem[] = [
  // ---------------- Türkçe ----------------
  {
    id: 'w-tr-1', title: 'Bana Seni Gerek Seni', poet: 'Yunus Emre', slug: 'bana-seni-gerek-seni', theme: 'Aşk', readTime: '1 dk',
    lines: 'Aşkın aldı benden beni\nBana seni gerek seni\nBen yanarım dün ü günü\nBana seni gerek seni',
  },
  {
    id: 'w-tr-2', title: 'İstiklal Marşı', poet: 'Mehmet Âkif Ersoy', slug: 'istiklal-marsi', theme: 'Vatan', readTime: '3 dk',
    lines: 'Korkma, sönmez bu şafaklarda yüzen al sancak;\nSönmeden yurdumun üstünde tüten en son ocak.\nO benim milletimin yıldızıdır, parlayacak;\nO benimdir, o benim milletimindir ancak.',
  },
  {
    id: 'w-tr-3', title: 'Dertli Dolap', poet: 'Yunus Emre', slug: 'dertli-dolap', theme: 'Tasavvuf', readTime: '2 dk',
    lines: 'Dolap niçin inilersin\nDerdim vardır inilerim\nBen Mevlâ’ya âşık oldum\nOnun için inilerim',
  },

  // ---------------- Deutsch ----------------
  {
    id: 'w-de-1', title: 'Wandrers Nachtlied', poet: 'Johann Wolfgang von Goethe', slug: 'wandrers-nachtlied', theme: 'Natur', readTime: '1 Min.',
    lines: 'Über allen Gipfeln\nIst Ruh,\nIn allen Wipfeln\nSpürest du',
    fullText: 'Über allen Gipfeln\nIst Ruh,\nIn allen Wipfeln\nSpürest du\nKaum einen Hauch;\nDie Vögelein schweigen im Walde.\nWarte nur, balde\nRuhest du auch.',
  },
  {
    id: 'w-de-2', title: 'Der Panther', poet: 'Rainer Maria Rilke', slug: 'der-panther', theme: 'Freiheit', readTime: '1 Min.',
    lines: 'Sein Blick ist vom Vorübergehn der Stäbe\nso müd geworden, daß er nichts mehr hält.\nIhm ist, als ob es tausend Stäbe gäbe\nund hinter tausend Stäben keine Welt.',
  },
  {
    id: 'w-de-3', title: 'Die Lorelei', poet: 'Heinrich Heine', slug: 'die-lorelei', theme: 'Sage', readTime: '2 Min.',
    lines: 'Ich weiß nicht, was soll es bedeuten,\nDaß ich so traurig bin;\nEin Märchen aus alten Zeiten,\nDas kommt mir nicht aus dem Sinn.',
  },

  // ---------------- Français ----------------
  {
    id: 'w-fr-1', title: 'Chanson d’automne', poet: 'Paul Verlaine', slug: 'chanson-d-automne', theme: 'Mélancolie', readTime: '1 min',
    lines: 'Les sanglots longs\nDes violons\nDe l’automne\nBlessent mon cœur',
    fullText: 'Les sanglots longs\nDes violons\nDe l’automne\nBlessent mon cœur\nD’une langueur\nMonotone.\n\nTout suffocant\nEt blême, quand\nSonne l’heure,\nJe me souviens\nDes jours anciens\nEt je pleure ;\n\nEt je m’en vais\nAu vent mauvais\nQui m’emporte\nDeçà, delà,\nPareil à la\nFeuille morte.',
  },
  {
    id: 'w-fr-2', title: 'L’Albatros', poet: 'Charles Baudelaire', slug: 'l-albatros', theme: 'Poète', readTime: '2 min',
    lines: 'Souvent, pour s’amuser, les hommes d’équipage\nPrennent des albatros, vastes oiseaux des mers,\nQui suivent, indolents compagnons de voyage,\nLe navire glissant sur les gouffres amers.',
  },
  {
    id: 'w-fr-3', title: 'Le Dormeur du val', poet: 'Arthur Rimbaud', slug: 'le-dormeur-du-val', theme: 'Guerre', readTime: '1 min',
    lines: 'C’est un trou de verdure où chante une rivière,\nAccrochant follement aux herbes des haillons\nD’argent ; où le soleil, de la montagne fière,\nLuit : c’est un petit val qui mousse de rayons.',
  },

  // ---------------- Español ----------------
  {
    id: 'w-es-1', title: 'Caminante, no hay camino', poet: 'Antonio Machado', slug: 'caminante-no-hay-camino', theme: 'Vida', readTime: '1 min',
    lines: 'Caminante, son tus huellas\nel camino y nada más;\ncaminante, no hay camino,\nse hace camino al andar.',
    fullText: 'Caminante, son tus huellas\nel camino y nada más;\ncaminante, no hay camino,\nse hace camino al andar.\nAl andar se hace camino,\ny al volver la vista atrás\nse ve la senda que nunca\nse ha de volver a pisar.\nCaminante, no hay camino,\nsino estelas en la mar.',
  },
  {
    id: 'w-es-2', title: 'Rima LIII', poet: 'Gustavo Adolfo Bécquer', slug: 'rima-liii', theme: 'Amor', readTime: '2 min',
    lines: 'Volverán las oscuras golondrinas\nen tu balcón sus nidos a colgar,\ny otra vez con el ala a sus cristales\njugando llamarán.',
  },
  {
    id: 'w-es-3', title: 'Lo fatal', poet: 'Rubén Darío', slug: 'lo-fatal', theme: 'Existencia', readTime: '1 min',
    lines: 'Dichoso el árbol, que es apenas sensitivo,\ny más la piedra dura porque esa ya no siente,\npues no hay dolor más grande que el dolor de ser vivo,\nni mayor pesadumbre que la vida consciente.',
  },

  // ---------------- Português ----------------
  {
    id: 'w-pt-1', title: 'Canção do Exílio', poet: 'Gonçalves Dias', slug: 'cancao-do-exilio', theme: 'Saudade', readTime: '2 min',
    lines: 'Minha terra tem palmeiras,\nOnde canta o Sabiá;\nAs aves, que aqui gorjeiam,\nNão gorjeiam como lá.',
  },
  {
    id: 'w-pt-2', title: 'Amor é fogo que arde sem se ver', poet: 'Luís de Camões', slug: 'amor-e-fogo-que-arde-sem-se-ver', theme: 'Amor', readTime: '1 min',
    lines: 'Amor é fogo que arde sem se ver,\né ferida que dói, e não se sente;\né um contentamento descontente,\né dor que desatina sem doer.',
  },
  {
    id: 'w-pt-3', title: 'Ouvir Estrelas', poet: 'Olavo Bilac', slug: 'ouvir-estrelas', theme: 'Amor', readTime: '1 min',
    lines: '"Ora (direis) ouvir estrelas! Certo\nPerdeste o senso!" E eu vos direi, no entanto,\nQue, para ouvi-las, muita vez desperto\nE abro as janelas, pálido de espanto...',
  },

  // ---------------- العربية ----------------
  {
    id: 'w-ar-1', title: 'أعطني الناي وغنِّ', poet: 'جبران خليل جبران', slug: 'aatini-al-nay', theme: 'الوجود', readTime: '٢ د',
    lines: 'أعطني الناي وغنِّ\nفالغنا سرُّ الوجودْ\nوأنينُ الناي يبقى\nبعد أن يفنى الوجودْ',
  },
  {
    id: 'w-ar-2', title: 'الخيل والليل', poet: 'المتنبي', slug: 'al-khayl-wal-layl', theme: 'الفخر', readTime: '١ د',
    lines: 'أَنا الَّذي نَظَرَ الأَعمى إِلى أَدَبي\nوَأَسمَعَت كَلِماتي مَن بِهِ صَمَمُ\nالخَيلُ وَاللَيلُ وَالبَيداءُ تَعرِفُني\nوَالسَيفُ وَالرُمحُ وَالقِرطاسُ وَالقَلَمُ',
  },
  {
    id: 'w-ar-3', title: 'قفا نبك', poet: 'امرؤ القيس', slug: 'qifa-nabki', theme: 'المعلقات', readTime: '٣ د',
    lines: 'قِفا نَبكِ مِن ذِكرى حَبيبٍ وَمَنزِلِ\nبِسِقطِ اللِوى بَينَ الدَخولِ فَحَومَلِ',
  },
];

// Her dilde ana sayfada gösterilecek 3 şiir (İngilizce mevcut seçki HomeClient.tsx içinde)
export const HOME_POEMS_BY_LANG: Record<string, string[]> = {
  tr: ['bana-seni-gerek-seni', 'istiklal-marsi', 'dertli-dolap'],
  de: ['wandrers-nachtlied', 'der-panther', 'die-lorelei'],
  fr: ['chanson-d-automne', 'l-albatros', 'le-dormeur-du-val'],
  es: ['caminante-no-hay-camino', 'rima-liii', 'lo-fatal'],
  pt: ['cancao-do-exilio', 'amor-e-fogo-que-arde-sem-se-ver', 'ouvir-estrelas'],
  ar: ['aatini-al-nay', 'al-khayl-wal-layl', 'qifa-nabki'],
};

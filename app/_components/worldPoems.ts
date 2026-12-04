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
  // ---------------- 2. set (günlük dönüşümlü) ----------------
  {
    id: 'w-tr-4', title: 'Aşk Neyledi', poet: 'Yunus Emre', slug: 'ask-neyledi', theme: 'Aşk', readTime: '1 dk',
    lines: 'Ben yürürüm yane yane\nAşk boyadı beni kane\nNe âkilem ne divane\nGel gör beni aşk neyledi',
  },
  {
    id: 'w-tr-5', title: 'Çanakkale Şehitlerine', poet: 'Mehmet Âkif Ersoy', slug: 'canakkale-sehitlerine', theme: 'Vatan', readTime: '4 dk',
    lines: 'Şu Boğaz Harbi nedir? Var mı ki dünyada eşi?\nEn kesif orduların yükleniyor dördü beşi,\nTepeden yol bularak geçmek için Marmara’ya\nKaç donanmayla sarılmış ufacık bir karaya.',
  },
  {
    id: 'w-tr-6', title: 'Sordum Sarı Çiçeğe', poet: 'Yunus Emre', slug: 'sordum-sari-cicege', theme: 'Ölüm', readTime: '1 dk',
    lines: 'Sordum sarı çiçeğe\nAnnen baban var mıdır\nÇiçek eydür derviş baba\nAnnem babam topraktır',
  },
  {
    id: 'w-de-4', title: 'Erlkönig', poet: 'Johann Wolfgang von Goethe', slug: 'erlkoenig', theme: 'Ballade', readTime: '2 Min.',
    lines: 'Wer reitet so spät durch Nacht und Wind?\nEs ist der Vater mit seinem Kind;\nEr hat den Knaben wohl in dem Arm,\nEr faßt ihn sicher, er hält ihn warm.',
  },
  {
    id: 'w-de-5', title: 'Mondnacht', poet: 'Joseph von Eichendorff', slug: 'mondnacht', theme: 'Natur', readTime: '1 Min.',
    lines: 'Es war, als hätt’ der Himmel\nDie Erde still geküßt,\nDaß sie im Blütenschimmer\nVon ihm nun träumen müßt’.',
  },
  {
    id: 'w-de-6', title: 'An die Freude', poet: 'Friedrich Schiller', slug: 'an-die-freude', theme: 'Freude', readTime: '3 Min.',
    lines: 'Freude, schöner Götterfunken,\nTochter aus Elysium,\nWir betreten feuertrunken,\nHimmlische, dein Heiligtum!',
  },
  {
    id: 'w-fr-4', title: 'Demain, dès l’aube', poet: 'Victor Hugo', slug: 'demain-des-l-aube', theme: 'Deuil', readTime: '1 min',
    lines: 'Demain, dès l’aube, à l’heure où blanchit la campagne,\nJe partirai. Vois-tu, je sais que tu m’attends.\nJ’irai par la forêt, j’irai par la montagne.\nJe ne puis demeurer loin de toi plus longtemps.',
  },
  {
    id: 'w-fr-5', title: 'Le Pont Mirabeau', poet: 'Guillaume Apollinaire', slug: 'le-pont-mirabeau', theme: 'Amour', readTime: '1 min',
    lines: 'Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu’il m’en souvienne\nLa joie venait toujours après la peine',
  },
  {
    id: 'w-fr-6', title: 'Mignonne, allons voir si la rose', poet: 'Pierre de Ronsard', slug: 'mignonne-allons-voir-si-la-rose', theme: 'Jeunesse', readTime: '1 min',
    lines: 'Mignonne, allons voir si la rose\nQui ce matin avait déclose\nSa robe de pourpre au soleil,\nA point perdu cette vesprée',
  },
  {
    id: 'w-es-4', title: 'Romance sonámbulo', poet: 'Federico García Lorca', slug: 'romance-sonambulo', theme: 'Sueño', readTime: '3 min',
    lines: 'Verde que te quiero verde.\nVerde viento. Verdes ramas.\nEl barco sobre la mar\ny el caballo en la montaña.',
  },
  {
    id: 'w-es-5', title: 'Rima XXI', poet: 'Gustavo Adolfo Bécquer', slug: 'rima-xxi', theme: 'Amor', readTime: '1 min',
    lines: '¿Qué es poesía?, dices mientras clavas\nen mi pupila tu pupila azul.\n¿Qué es poesía? ¿Y tú me lo preguntas?\nPoesía... eres tú.',
  },
  {
    id: 'w-es-6', title: 'Canción de otoño en primavera', poet: 'Rubén Darío', slug: 'cancion-de-otono-en-primavera', theme: 'Juventud', readTime: '2 min',
    lines: 'Juventud, divino tesoro,\n¡ya te vas para no volver!\nCuando quiero llorar, no lloro...\ny a veces lloro sin querer...',
  },
  {
    id: 'w-pt-4', title: 'Os Lusíadas', poet: 'Luís de Camões', slug: 'os-lusiadas', theme: 'Epopeia', readTime: '2 min',
    lines: 'As armas e os barões assinalados,\nQue da ocidental praia Lusitana,\nPor mares nunca de antes navegados,\nPassaram ainda além da Taprobana,',
  },
  {
    id: 'w-pt-5', title: 'Meus Oito Anos', poet: 'Casimiro de Abreu', slug: 'meus-oito-anos', theme: 'Saudade', readTime: '2 min',
    lines: 'Oh! que saudades que tenho\nDa aurora da minha vida,\nDa minha infância querida\nQue os anos não trazem mais!',
  },
  {
    id: 'w-pt-6', title: 'O Navio Negreiro', poet: 'Castro Alves', slug: 'o-navio-negreiro', theme: 'Liberdade', readTime: '4 min',
    lines: '’Stamos em pleno mar... Doudo no espaço\nBrinca o luar — dourada borboleta;\nE as vagas após ele correm... cansam\nComo turba de infantes inquieta.',
  },
  {
    id: 'w-ar-4', title: 'على قدر أهل العزم', poet: 'المتنبي', slug: 'ala-qadr-ahl-al-azm', theme: 'الحكمة', readTime: '١ د',
    lines: 'عَلى قَدرِ أَهلِ العَزمِ تَأتي العَزائِمُ\nوَتَأتي عَلى قَدرِ الكِرامِ المَكارِمُ\nوَتَعظُمُ في عَينِ الصَغيرِ صِغارُها\nوَتَصغُرُ في عَينِ العَظيمِ العَظائِمُ',
  },
  {
    id: 'w-ar-5', title: 'قم للمعلم', poet: 'أحمد شوقي', slug: 'qum-lil-muallim', theme: 'العلم', readTime: '١ د',
    lines: 'قُم لِلمُعَلِّمِ وَفِّهِ التَبجيلا\nكادَ المُعَلِّمُ أَن يَكونَ رَسولا',
  },
  {
    id: 'w-ar-6', title: 'اللغة العربية تنعى حظها', poet: 'حافظ إبراهيم', slug: 'al-lugha-al-arabiya', theme: 'اللغة', readTime: '٢ د',
    lines: 'أَنا البَحرُ في أَحشائِهِ الدُرُّ كامِنٌ\nفَهَل سَأَلوا الغَوّاصَ عَن صَدَفاتي',
  },
];

// Her dilde ana sayfada gösterilecek 3 şiir (İngilizce mevcut seçki HomeClient.tsx içinde)
// 3'erli setler halinde; ana sayfa her gün sonraki sete geçer
export const HOME_POEMS_BY_LANG: Record<string, string[]> = {
  tr: ['bana-seni-gerek-seni', 'istiklal-marsi', 'dertli-dolap', 'ask-neyledi', 'canakkale-sehitlerine', 'sordum-sari-cicege'],
  de: ['wandrers-nachtlied', 'der-panther', 'die-lorelei', 'erlkoenig', 'mondnacht', 'an-die-freude'],
  fr: ['chanson-d-automne', 'l-albatros', 'le-dormeur-du-val', 'demain-des-l-aube', 'le-pont-mirabeau', 'mignonne-allons-voir-si-la-rose'],
  es: ['caminante-no-hay-camino', 'rima-liii', 'lo-fatal', 'romance-sonambulo', 'rima-xxi', 'cancion-de-otono-en-primavera'],
  pt: ['cancao-do-exilio', 'amor-e-fogo-que-arde-sem-se-ver', 'ouvir-estrelas', 'os-lusiadas', 'meus-oito-anos', 'o-navio-negreiro'],
  ar: ['aatini-al-nay', 'al-khayl-wal-layl', 'qifa-nabki', 'ala-qadr-ahl-al-azm', 'qum-lil-muallim', 'al-lugha-al-arabiya'],
};

// Günlük dönem numarası: şiirler 24 saatte bir değişir (sunucuda hesaplanır, sayfaya verilir)
export function poemPeriod(now = Date.now()) {
  return Math.floor(now / (24 * 3600000));
}

// Ana sayfadaki 3 şiir: diğer dillerde setler sırayla, İngilizcede koleksiyondan sırayla
export function homePoemSlugs(lang: string, period: number, englishSlugs: string[]): string[] {
  const list = HOME_POEMS_BY_LANG[lang];
  if (list && list.length >= 3) {
    const sets = Math.floor(list.length / 3);
    const k = period % sets;
    return list.slice(k * 3, k * 3 + 3);
  }
  if (!englishSlugs.length) return [];
  return [0, 1, 2].map((i) => englishSlugs[(period * 3 + i) % englishSlugs.length]);
}

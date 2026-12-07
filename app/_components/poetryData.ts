import { WORLD_POEMS, HOME_POEMS_BY_LANG } from './worldPoems';
// Şiir bölümünün ortak verisi: Poetry, Poems, Poets sayfaları + şiir detay (/poem/[slug]) + şair profili (/poet/[slug])
// Bu dosya: app/_components/poetryData.ts
// Yeni şiir eklemek için POETRY_COLLECTION'a, yeni şair eklemek için POETS_DIRECTORY'ye kayıt ekle.
// Şiirin tam metni varsa "fullText" alanına yaz; yoksa detay sayfasında "lines" (alıntı) gösterilir.

// Bölüm adresleri (header'daki Poems / Poets bağlantıları buradan gelir)
export const POETRY_HREF = '/category/poetry';
export const POEMS_HREF = '/category/poems';
export const POETS_HREF = '/category/poets';

export const poemHref = (slug: string) => `/poem/${slug}`;
export const poetHref = (slug: string) => `/poet/${slug}`;

// "Atillâ İlhan" -> "atilla-ilhan"
export function poetrySlugify(s: string): string {
  return s
    .replace(/İ/g, 'i').replace(/I/g, 'i').replace(/ı/g, 'i')
    .replace(/ğ/gi, 'g').replace(/ü/gi, 'u').replace(/ş/gi, 's').replace(/ö/gi, 'o').replace(/ç/gi, 'c')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ---------------------------------------------------------------------
// ŞAİRLER (Poets sayfası). "slug" = şairin öne çıkan şiirinin adresi.
// ---------------------------------------------------------------------
export type PoetEntry = {
  id: string;
  poetName: string;
  letter: string;
  born: string;
  country: string;
  role: string;
  poemTitle: string;
  poemLines: string;
  readTime: string;
  slug: string;
};

export const POETS_DIRECTORY: PoetEntry[] = [
  { id: "p1", poetName: "Ahmet Hamdi Tanpınar", letter: "A", born: "1901", country: "Turkey", role: "Novelist & Poet", poemTitle: "Peace", poemLines: "In the silence of the night, between the shadows of an ancient city, a soul lost in thought...", readTime: "3 min read", slug: "peace" },
  { id: "p2", poetName: "Ahmet Haşim", letter: "A", born: "1884", country: "Turkey", role: "Symbolist Poet", poemTitle: "The Ladder", poemLines: "A ladder, a shadow, and a lonely dusk... And you again, far away...", readTime: "5 min read", slug: "the-ladder" },
  { id: "p3", poetName: "Atillâ İlhan", letter: "A", born: "1925", country: "Turkey", role: "Poet & Journalist", poemTitle: "I Am Bound To You", poemLines: "I am bound to you because I am human, because I loved you, because I will love...", readTime: "3 min read", slug: "i-am-bound-to-you" },
  { id: "p4", poetName: "Arthur Rimbaud", letter: "A", born: "1854", country: "France", role: "Avant-garde Poet", poemTitle: "The Drunken Boat", poemLines: "As I was descending down impassable Rivers, I no longer felt myself guided by haulers...", readTime: "6 min read", slug: "the-drunken-boat" },
  { id: "p5", poetName: "Anna Akhmatova", letter: "A", born: "1889", country: "Russia", role: "Modernist Poet", poemTitle: "Requiem", poemLines: "No, not under a foreign sky, and not under foreign wings—I was with my people then...", readTime: "4 min read", slug: "requiem" },
  { id: "p6", poetName: "Audre Lorde", letter: "A", born: "1934", country: "USA", role: "Intersection Poet", poemTitle: "A Litany for Survival", poemLines: "For those of us who live at the shoreline standing upon the salt of rages...", readTime: "4 min read", slug: "a-litany-for-survival" },
  { id: "p7", poetName: "Aristophanes", letter: "A", born: "446 BC", country: "Greece", role: "Classical Playwright", poemTitle: "Chorus of Clouds", poemLines: "Eternal clouds, arise from the deep-resounding sea, to our crests of leafy woods...", readTime: "5 min read", slug: "chorus-of-clouds" },
  { id: "p8", poetName: "Adonis", letter: "A", born: "1930", country: "Syria", role: "Essayist & Poet", poemTitle: "A Grave for New York", poemLines: "Cities of asphalt, towering steel, and the endless march of human ambition...", readTime: "5 min read", slug: "grave-for-new-york" },
  { id: "p9", poetName: "Baudelaire", letter: "B", born: "1821", country: "France", role: "Decadent Poet", poemTitle: "The Flowers of Evil", poemLines: "Folly and error, sin and stingy greed, occupy our minds and work our souls...", readTime: "4 min read", slug: "flowers-of-evil" },
  { id: "p10", poetName: "Bedri Rahmi Eyüboğlu", letter: "B", born: "1911", country: "Turkey", role: "Painter & Poet", poemTitle: "Black Tutu", poemLines: "Let me hold your hands, my love, let the world spin faster...", readTime: "3 min read", slug: "black-tutu" },
  { id: "p11", poetName: "Cemal Süreya", letter: "C", born: "1931", country: "Turkey", role: "Modernist Poet", poemTitle: "Üvercinka", poemLines: "Love comes riding on the wing of a bird, and that very moment, everything begins anew...", readTime: "4 min read", slug: "uvercinka" },
  { id: "p12", poetName: "Cahit Sıtkı Tarancı", letter: "C", born: "1910", country: "Turkey", role: "Lyric Poet", poemTitle: "Age Thirty-Five", poemLines: "Thirty-five is the middle of the road! Dante leaves us halfway...", readTime: "3 min read", slug: "age-thirty-five" },
  { id: "p13", poetName: "Dante Alighieri", letter: "D", born: "1265", country: "Italy", role: "Epic Poet", poemTitle: "The Divine Comedy", poemLines: "Midway upon the journey of our life I found myself within a forest dark...", readTime: "7 min read", slug: "divine-comedy" },
  { id: "p14", poetName: "Dylan Thomas", letter: "D", born: "1914", country: "Wales", role: "Lyric Poet", poemTitle: "Do Not Go Gentle", poemLines: "Do not go gentle into that good night, old age should burn and rave at close of day...", readTime: "3 min read", slug: "do-not-go-gentle" },
  { id: "p15", poetName: "Emily Dickinson", letter: "E", born: "1830", country: "USA", role: "Recluse Poet", poemTitle: "Hope is the thing", poemLines: "Hope is the thing with feathers that perches in the soul...", readTime: "2 min read", slug: "hope-is-the-thing-with-feathers" },
  { id: "p16", poetName: "Edgar Allan Poe", letter: "E", born: "1809", country: "USA", role: "Gothic Poet", poemTitle: "The Raven", poemLines: "Once upon a midnight dreary, while I pondered, weak and weary...", readTime: "6 min read", slug: "the-raven" },
  { id: "p17", poetName: "Friedrich Hölderlin", letter: "F", born: "1770", country: "Germany", role: "Romantic Poet", poemTitle: "The Half of Life", poemLines: "With yellow pears dowsed and full of wild roses hangs the land into the lake...", readTime: "4 min read", slug: "half-of-life" },
  { id: "p18", poetName: "Federico García Lorca", letter: "F", born: "1898", country: "Spain", role: "Playwright & Poet", poemTitle: "Ballad of the Spanish Guard", poemLines: "Their horses are black, their horses are black...", readTime: "4 min read", slug: "spanish-guard" },
  { id: "p19", poetName: "Goethe", letter: "G", born: "1749", country: "Germany", role: "Polymath & Poet", poemTitle: "Wanderer's Nightsong", poemLines: "Over all the peaks is peace, in all the treetops you feel...", readTime: "3 min read", slug: "wanderers-nightsong" },
  { id: "p20", poetName: "George Gordon Byron", letter: "G", born: "1788", country: "United Kingdom", role: "Romantic Poet", poemTitle: "She Walks in Beauty", poemLines: "She walks in beauty, like the night of cloudless climes and starry skies...", readTime: "3 min read", slug: "she-walks-in-beauty" },
  { id: "p21", poetName: "Homer", letter: "H", born: "8th BC", country: "Greece", role: "Epic Bard", poemTitle: "The Odyssey", poemLines: "Tell me, O muse, of that ingenious hero who travelled far and wide...", readTime: "8 min read", slug: "the-odyssey" },
  { id: "p22", poetName: "Heinrich Heine", letter: "H", born: "1797", country: "Germany", role: "Lyric Poet", poemTitle: "Lorelei", poemLines: "I know not what it should augur that I am so sorrowful...", readTime: "4 min read", slug: "lorelei" },
  { id: "p23", poetName: "İsmet Özel", letter: "İ", born: "1944", country: "Turkey", role: "Modernist Poet", poemTitle: "A Wayfarer", poemLines: "A wayfarer knows the roads are long and mountains are steep...", readTime: "4 min read", slug: "a-wayfarer" },
  { id: "p24", poetName: "John Keats", letter: "J", born: "1795", country: "United Kingdom", role: "Romantic Poet", poemTitle: "Ode on a Grecian Urn", poemLines: "Thou still unravished bride of quietness, thou foster-child of silence...", readTime: "5 min read", slug: "grecian-urn" }
];

// ---------------------------------------------------------------------
// ŞİİRLER (Poetry ve Poems sayfaları)
// ---------------------------------------------------------------------
export type CollectionPoem = {
  id: string;
  title: string;
  poet: string;
  lines: string;      // kartlarda ve alıntı olarak gösterilen dizeler
  slug: string;
  theme: string;
  readTime: string;
  fullText?: string;  // varsa detay sayfasında şiirin tamamı gösterilir
};

export const POETRY_COLLECTION: CollectionPoem[] = [
  { id: "p1", title: "The Wild Swans at Coole", poet: "W. B. Yeats", lines: "The trees are in their autumn beauty,\nThe woodland paths are dry,\nUnder the October twilight the water\nMirrors a still sky...", slug: "the-wild-swans-at-coole", theme: "Nature", readTime: "3 min read" },
  { id: "p2", title: "Tonight I Can Write", poet: "Pablo Neruda", lines: "Tonight I can write the saddest lines.\nWrite, for example: 'The night is starry\nand the blue wind shakes the window...'", slug: "tonight-i-can-write", theme: "Melancholy", readTime: "4 min read" },
  { id: "p3", title: "Wild Geese", poet: "Mary Oliver", lines: "You do not have to be good.\nYou do not have to walk on your knees\nfor a hundred miles through the desert...", slug: "wild-geese", theme: "Self-Reflection", readTime: "3 min read" },
  { id: "p4", title: "Hope is the thing with feathers", poet: "Emily Dickinson", lines: "Hope is the thing with feathers\nThat perches in the soul,\nAnd sings the tune without the words...", slug: "hope-is-the-thing-with-feathers", theme: "Hope", readTime: "2 min read" },
  { id: "p5", title: "Do Not Go Gentle Into That Good Night", poet: "Dylan Thomas", lines: "Do not go gentle into that good night,\nOld age should burn and rave at close of day;\nRage, rage against the dying of the light.", slug: "do-not-go-gentle", theme: "Mortality", readTime: "3 min read" },
  { id: "p6", title: "The Road Not Taken", poet: "Robert Frost", lines: "Two roads diverged in a yellow wood,\nAnd sorry I could not travel both\nAnd be one traveler, long I stood...", slug: "the-road-not-taken", theme: "Choices", readTime: "3 min read" },
  { id: "p7", title: "Ozymandias", poet: "Percy Bysshe Shelley", lines: "I met a traveller from an antique land,\nWho said—'Two vast and trunkless legs of stone\nStand in the desert...'", slug: "ozymandias", theme: "Legacy", readTime: "4 min read" },
  { id: "p8", title: "Sonnet 18", poet: "William Shakespeare", lines: "Shall I compare thee to a summer's day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May...", slug: "sonnet-18", theme: "Love", readTime: "3 min read" },
  { id: "p9", title: "Phenomenal Woman", poet: "Maya Angelou", lines: "Pretty women wonder where my secret lies.\nI'm not cute or built to suit a fashion model's size\nBut when I start to tell them...", slug: "phenomenal-woman", theme: "Empowerment", readTime: "4 min read" },
  { id: "p10", title: "The Love Song of J. Alfred Prufrock", poet: "T. S. Eliot", lines: "Let us go then, you and I,\nWhen the evening is spread out against the sky\nLike a patient etherized upon a table...", slug: "prufrock", theme: "Modernism", readTime: "5 min read" },
  { id: "p11", title: "If—", poet: "Rudyard Kipling", lines: "If you can keep your head when all about you\nAre losing theirs and blaming it on you,\nIf you can trust yourself when all men doubt you...", slug: "if-kipling", theme: "Wisdom", readTime: "4 min read" },
  { id: "p12", title: "A Red, Red Rose", poet: "Robert Burns", lines: "O my Luve is like a red, red rose\nThat’s newly sprung in June;\nO my Luve is like the melodie\nThat’s sweetly played in tune.", slug: "a-red-red-rose", theme: "Romance", readTime: "3 min read" },
  { id: "p13", title: "Kubla Khan", poet: "Samuel Taylor Coleridge", lines: "In Xanadu did Kubla Khan\nA stately pleasure-dome decree:\nWhere Alph, the sacred river, ran\nThrough caverns measureless to man...", slug: "kubla-khan", theme: "Imagination", readTime: "5 min read" },
  { id: "p14", title: "The Raven", poet: "Edgar Allan Poe", lines: "Once upon a midnight dreary, while I pondered, weak and weary,\nOver many a quaint and curious volume of forgotten lore—\nWhile I nodded, nearly napping, suddenly there came a tapping...", slug: "the-raven", theme: "Gothic", readTime: "6 min read" },
  { id: "p15", title: "Annabel Lee", poet: "Edgar Allan Poe", lines: "It was many and many a year ago,\nIn a kingdom by the sea,\nThat a maiden there lived whom you may know\nBy the name of Annabel Lee...", slug: "annabel-lee", theme: "Devotion", readTime: "4 min read" },
  { id: "p16", title: "Stop all the clocks", poet: "W. H. Auden", lines: "Stop all the clocks, cut off the telephone,\nPrevent the dog from barking with a juicy bone,\nSilence the pianos and with muffled drum\nBring out the coffin, let the mourners come.", slug: "stop-all-the-clocks", theme: "Grief", readTime: "3 min read" },
  { id: "p17", title: "Invictus", poet: "William Ernest Henley", lines: "Out of the night that covers me,\nBlack as the pit from pole to pole,\nI thank whatever gods may be\nFor my unconquerable soul.", slug: "invictus", theme: "Resilience", readTime: "3 min read" },
  { id: "p18", title: "Still I Rise", poet: "Maya Angelou", lines: "You may write me down in history\nWith your bitter, twisted lies,\nYou may trod me in the very dirt\nBut still, like dust, I'll rise.", slug: "still-i-rise", theme: "Strength", readTime: "4 min read" },
  { id: "p19", title: "She Walks in Beauty", poet: "Lord Byron", lines: "She walks in beauty, like the night\nOf cloudless climes and starry skies;\nAnd all that’s best of dark and bright\nMeet in her aspect and her eyes...", slug: "she-walks-in-beauty", theme: "Beauty", readTime: "3 min read" },
  { id: "p20", title: "Fire and Ice", poet: "Robert Frost", lines: "Some say the world will end in fire,\nSome say in ice.\nFrom what I’ve tasted of desire\nI hold with those who favor fire.", slug: "fire-and-ice", theme: "Passions", readTime: "2 min read" },
  { id: "p21", title: "Harlem", poet: "Langston Hughes", lines: "What happens to a dream deferred?\n\nDoes it dry up\nlike a raisin in the sun?\nOr fester like a sore—\nAnd then run?", slug: "harlem", theme: "Dreams", readTime: "3 min read" },
  { id: "p22", title: "Daffodils", poet: "William Wordsworth", lines: "I wandered lonely as a cloud\nThat floats on high o'er vales and hills,\nWhen all at once I saw a crowd,\nA host, of golden daffodils...", slug: "daffodils", theme: "Nature", readTime: "3 min read" },
  { id: "p23", title: "Jabberwocky", poet: "Lewis Carroll", lines: "’Twas brillig, and the slithy toves\nDid gyre and gimble in the wabe:\nAll mimsy were the borogoves,\nAnd the mome raths outgrabe.", slug: "jabberwocky", theme: "Whimsy", readTime: "3 min read" },
  { id: "p24", title: "Carry", poet: "Linda Hogan", lines: "From water’s depths, we come forth,\nCarrying memory of the ancient tide,\nSilent waters holding secrets,\nWhere spirit and world collide...", slug: "carry", theme: "Solitude", readTime: "3 min read" }
];

// Telif süresi dolmuş (kamu malı) şiirlerin tam metinleri
const FULL_TEXTS: Record<string, string> = {
  "sonnet-18": `Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date;
Sometime too hot the eye of heaven shines,
And often is his gold complexion dimm'd;
And every fair from fair sometime declines,
By chance or nature's changing course untrimm'd;
But thy eternal summer shall not fade,
Nor lose possession of that fair thou ow'st;
Nor shall death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st:
So long as men can breathe or eyes can see,
So long lives this, and this gives life to thee.`,
  "ozymandias": `I met a traveller from an antique land,
Who said—"Two vast and trunkless legs of stone
Stand in the desert. . . . Near them, on the sand,
Half sunk a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them, and the heart that fed;
And on the pedestal, these words appear:
My name is Ozymandias, King of Kings;
Look on my Works, ye Mighty, and despair!
Nothing beside remains. Round the decay
Of that colossal Wreck, boundless and bare
The lone and level sands stretch far away."`,
  "fire-and-ice": `Some say the world will end in fire,
Some say in ice.
From what I've tasted of desire
I hold with those who favor fire.
But if it had to perish twice,
I think I know enough of hate
To say that for destruction ice
Is also great
And would suffice.`,
  "hope-is-the-thing-with-feathers": `"Hope" is the thing with feathers -
That perches in the soul -
And sings the tune without the words -
And never stops - at all -

And sweetest - in the Gale - is heard -
And sore must be the storm -
That could abash the little Bird
That kept so many warm -

I've heard it in the chillest land -
And on the strangest Sea -
Yet - never - in Extremity,
It asked a crumb - of me.`,
  "invictus": `Out of the night that covers me,
Black as the pit from pole to pole,
I thank whatever gods may be
For my unconquerable soul.

In the fell clutch of circumstance
I have not winced nor cried aloud.
Under the bludgeonings of chance
My head is bloody, but unbowed.

Beyond this place of wrath and tears
Looms but the Horror of the shade,
And yet the menace of the years
Finds and shall find me unafraid.

It matters not how strait the gate,
How charged with punishments the scroll,
I am the master of my fate,
I am the captain of my soul.`,
  "she-walks-in-beauty": `She walks in beauty, like the night
Of cloudless climes and starry skies;
And all that's best of dark and bright
Meet in her aspect and her eyes;
Thus mellowed to that tender light
Which heaven to gaudy day denies.

One shade the more, one ray the less,
Had half impaired the nameless grace
Which waves in every raven tress,
Or softly lightens o'er her face;
Where thoughts serenely sweet express,
How pure, how dear their dwelling-place.

And on that cheek, and o'er that brow,
So soft, so calm, yet eloquent,
The smiles that win, the tints that glow,
But tell of days in goodness spent,
A mind at peace with all below,
A heart whose love is innocent!`,
  "the-road-not-taken": `Two roads diverged in a yellow wood,
And sorry I could not travel both
And be one traveler, long I stood
And looked down one as far as I could
To where it bent in the undergrowth;

Then took the other, as just as fair,
And having perhaps the better claim,
Because it was grassy and wanted wear;
Though as for that the passing there
Had worn them really about the same,

And both that morning equally lay
In leaves no step had trodden black.
Oh, I kept the first for another day!
Yet knowing how way leads on to way,
I doubted if I should ever come back.

I shall be telling this with a sigh
Somewhere ages and ages hence:
Two roads diverged in a wood, and I—
I took the one less traveled by,
And that has made all the difference.`
};

// Aynı şairin farklı yazılışları tek profilde toplanır
const POET_ALIASES: Record<string, string> = {
  "Lord Byron": "George Gordon Byron"
};

export const poetSlugFor = (name: string) => poetrySlugify(POET_ALIASES[name] || name);

// ---------------------------------------------------------------------
// BİRLEŞİK LİSTELER (detay sayfaları ve arama bunları kullanır)
// ---------------------------------------------------------------------
export type Poem = {
  slug: string;
  title: string;
  poet: string;
  poetSlug: string;
  lines: string;
  fullText?: string;
  theme: string;
  readTime: string;
};

export type Poet = {
  slug: string;
  name: string;
  role: string;
  born?: string;
  country?: string;
  letter: string;
};

export const ALL_POEMS: Poem[] = (() => {
  const list: Poem[] = [];
  const seen = new Set<string>();
  for (const p of [...POETRY_COLLECTION, ...WORLD_POEMS]) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    list.push({
      slug: p.slug,
      title: p.title,
      poet: p.poet,
      poetSlug: poetSlugFor(p.poet),
      lines: p.lines,
      fullText: p.fullText || FULL_TEXTS[p.slug],
      theme: p.theme,
      readTime: p.readTime
    });
  }
  for (const d of POETS_DIRECTORY) {
    if (seen.has(d.slug)) continue;
    seen.add(d.slug);
    list.push({
      slug: d.slug,
      title: d.poemTitle,
      poet: d.poetName,
      poetSlug: poetSlugFor(d.poetName),
      lines: d.poemLines,
      fullText: FULL_TEXTS[d.slug],
      theme: "Featured Verse",
      readTime: d.readTime
    });
  }
  return list;
})();

export const ALL_POETS: Poet[] = (() => {
  const map = new Map<string, Poet>();
  for (const d of POETS_DIRECTORY) {
    const slug = poetSlugFor(d.poetName);
    map.set(slug, { slug, name: d.poetName, role: d.role, born: d.born, country: d.country, letter: d.letter });
  }
  for (const p of ALL_POEMS) {
    if (map.has(p.poetSlug)) continue;
    map.set(p.poetSlug, { slug: p.poetSlug, name: p.poet, role: "Poet", letter: p.poet.charAt(0).toLocaleUpperCase('tr') });
  }
  return Array.from(map.values());
})();

export const getPoem = (slug: string) => ALL_POEMS.find((p) => p.slug === slug) || null;
export const getPoet = (slug: string) => ALL_POETS.find((p) => p.slug === slug) || null;
export const poemsByPoet = (poetSlug: string) => ALL_POEMS.filter((p) => p.poetSlug === poetSlug);

// "Ahmet Hamdi Tanpınar" -> "AT"
export function poetInitials(name: string) {
  const parts = name.split(/\s+/).filter((w) => /^[A-Za-zÀ-ÿÇĞİÖŞÜçğıöşü]/.test(w));
  const first = parts[0]?.charAt(0) || '';
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return (first + last).toLocaleUpperCase('tr');
}

// ---------------------------------------------------------------- Dile göre şiir ve şair listeleri
// Türkçe, Almanca... sayfalarda önce o dilin şiirleri ve şairleri, ardından genel seçki gelir.
const POET_INFO: Record<string, [string, string]> = {
  'Yunus Emre': ['1238', 'Turkey'], 'Mehmet Âkif Ersoy': ['1873', 'Turkey'],
  'Johann Wolfgang von Goethe': ['1749', 'Germany'], 'Rainer Maria Rilke': ['1875', 'Austria'], 'Heinrich Heine': ['1797', 'Germany'],
  'Joseph von Eichendorff': ['1788', 'Germany'], 'Friedrich Schiller': ['1759', 'Germany'],
  'Paul Verlaine': ['1844', 'France'], 'Charles Baudelaire': ['1821', 'France'], 'Arthur Rimbaud': ['1854', 'France'],
  'Victor Hugo': ['1802', 'France'], 'Guillaume Apollinaire': ['1880', 'France'], 'Pierre de Ronsard': ['1524', 'France'],
  'Antonio Machado': ['1875', 'Spain'], 'Gustavo Adolfo Bécquer': ['1836', 'Spain'], 'Rubén Darío': ['1867', 'Nicaragua'],
  'Federico García Lorca': ['1898', 'Spain'], 'Gonçalves Dias': ['1823', 'Brazil'], 'Luís de Camões': ['1524', 'Portugal'],
  'Olavo Bilac': ['1865', 'Brazil'], 'Casimiro de Abreu': ['1839', 'Brazil'], 'Castro Alves': ['1847', 'Brazil'],
  'جبران خليل جبران': ['1883', 'Lebanon'], 'المتنبي': ['915', 'Iraq'], 'امرؤ القيس': ['500', 'Arabia'],
  'أحمد شوقي': ['1868', 'Egypt'], 'حافظ إبراهيم': ['1872', 'Egypt'],
};

function ownPoems(lang: string): CollectionPoem[] {
  const slugs = HOME_POEMS_BY_LANG[lang];
  if (!slugs) return [];
  return slugs.map((s) => WORLD_POEMS.find((p) => p.slug === s)).filter(Boolean) as unknown as CollectionPoem[];
}

export function collectionFor(lang: string): CollectionPoem[] {
  const own = ownPoems(lang);
  return own.length ? [...own, ...POETRY_COLLECTION] : POETRY_COLLECTION;
}

export function poetsFor(lang: string): PoetEntry[] {
  const own = ownPoems(lang);
  if (!own.length) return POETS_DIRECTORY;
  const seen = new Set<string>();
  const entries: PoetEntry[] = [];
  for (const p of own) {
    if (seen.has(p.poet)) continue;
    seen.add(p.poet);
    const [born, country] = POET_INFO[p.poet] || ['', ''];
    entries.push({
      id: `w-${p.slug}`,
      poetName: p.poet,
      letter: p.poet.charAt(0).toLocaleUpperCase(lang),
      born,
      country,
      role: 'Poet',
      poemTitle: p.title,
      poemLines: p.lines.split('\n').slice(0, 2).join(' '),
      readTime: p.readTime,
      slug: p.slug,
    });
  }
  return [...entries, ...POETS_DIRECTORY.filter((d) => !seen.has(d.poetName))];
}


// Şiirin / şairin asıl dili: Google'a yalnızca bu dildeki adres açılır (diğer dillerdeki kopyalar noindex)
const NATIVE: Record<string, string> = Object.fromEntries(
  Object.entries(HOME_POEMS_BY_LANG).flatMap(([lang, slugs]) => slugs.map((sl) => [sl, lang]))
);
export const poemLang = (slug: string) => NATIVE[slug] || 'en';
export const poetLang = (poetSlug: string) => {
  const first = poemsByPoet(poetSlug)[0];
  return first ? poemLang(first.slug) : 'en';
};

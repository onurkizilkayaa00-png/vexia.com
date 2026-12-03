// About Us içeriği (7 dil). Sayfa: app/[lang]/about/page.tsx
import type { Locale } from '@/app/_components/i18n';
import type { LegalDoc } from './render';

const MAIL = '[info@thevexia.com](mailto:info@thevexia.com)';

export const ABOUT: Record<Locale, LegalDoc> = {
  en: {
    metaTitle: 'About Us | The Vexia',
    metaDescription: 'The Vexia summarizes the most important stories from the world’s leading news sites, fast and accurately, with the full story one click away.',
    eyebrow: 'About The Vexia',
    title: 'The world’s biggest stories, in minutes.',
    intro: 'We bring together the most important news from the world’s leading sites, summarize it for you, and let you read the longer version whenever you want.',
    sections: [
      { id: 'mission', title: 'Our mission', blocks: [
        { p: 'There is more news than anyone can read. The Vexia exists to close that gap: we take the most important stories from the world’s biggest and most trusted news sites, summarize them for you, and share them with our readers, fast. If a story grabs you, you can read the longer version right here.' },
        { p: 'Our promise is simple: the fastest and most accurate news summaries, so you can stay informed without spending your whole day doing it.' },
      ] },
      { id: 'how-it-works', title: 'How it works', blocks: [
        { steps: [
          { n: '01', title: 'Select', text: 'We follow the world’s leading news outlets and pick the stories that matter most, not the ones that merely trend.' },
          { n: '02', title: 'Summarize', text: 'Each story is condensed into a clear, fact-first summary that you can read in under a minute.' },
          { n: '03', title: 'Go deeper', text: 'Want the whole picture? Open the longer version, or follow the link to the original reporting.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'What we cover', blocks: [
        { p: 'From breaking world news to culture, we cover the topics our readers care about most. Pick a section to start reading:' },
        { categories: true },
      ] },
      { id: 'principles', title: 'What we stand for', blocks: [
        { ul: [
          '**Speed with care.** We aim to be first to summarize, but never at the cost of getting the facts wrong.',
          '**Accuracy.** Names, numbers, dates and quotes in a summary must match what the original source reported.',
          '**Transparency.** We always credit the original source and link to it. We say when a story is still developing.',
          '**Respect for original journalism.** We point readers to the reporters and publishers who did the work.',
          '**Clarity.** Plain language, neutral wording, no clickbait.',
        ] },
        { p: 'The details are on our [Editorial Standards](/editorial-standards) page, including how we handle corrections.' },
      ] },
      { id: 'transparency', title: 'A note on how we work', blocks: [
        { p: 'The Vexia is a summary service, not an original newsroom. We do not claim the original reporting as our own: our stories are summaries based on reporting by other publishers, and we link back to them. We use automated and AI-assisted tools to help us select and summarize stories at speed, and we explain this openly in our Editorial Standards.' },
      ] },
      { id: 'get-in-touch', title: 'Get in touch', blocks: [
        { p: `Found a mistake, have a story tip, or want to work with us? We would love to hear from you at ${MAIL} or on our [Contact](/contact) page.` },
      ] },
    ],
  },
  tr: {
    metaTitle: 'Hakkımızda | The Vexia',
    metaDescription: 'The Vexia, dünyanın önde gelen haber sitelerindeki en önemli haberleri hızlı ve doğru biçimde özetler; haberin tamamı bir tık uzağınızda.',
    eyebrow: 'The Vexia hakkında',
    title: 'Dünyanın en büyük haberleri, dakikalar içinde.',
    intro: 'Dünyanın önde gelen sitelerindeki en önemli haberleri bir araya getiriyor, sizin için özetliyor ve dilediğinizde uzun versiyonunu okumanızı sağlıyoruz.',
    sections: [
      { id: 'mission', title: 'Misyonumuz', blocks: [
        { p: 'Kimsenin okuyabileceğinden çok daha fazla haber var. The Vexia bu açığı kapatmak için var: dünyanın en büyük ve en güvenilir haber sitelerindeki en önemli haberleri alıyor, sizin için özetliyor ve okurlarımızla hızla paylaşıyoruz. Bir haber ilginizi çekerse uzun versiyonunu hemen burada okuyabilirsiniz.' },
        { p: 'Sözümüz basit: en hızlı ve en doğru haber özetleri; böylece bütün gününüzü buna ayırmadan gündemi takip edebilirsiniz.' },
      ] },
      { id: 'how-it-works', title: 'Nasıl çalışıyor', blocks: [
        { steps: [
          { n: '01', title: 'Seçiyoruz', text: 'Dünyanın önde gelen haber kuruluşlarını takip ediyor, yalnızca gündemde olanları değil, gerçekten önemli olan haberleri seçiyoruz.' },
          { n: '02', title: 'Özetliyoruz', text: 'Her haber, bir dakikadan kısa sürede okuyabileceğiniz, olguları öne çıkaran açık bir özete dönüşüyor.' },
          { n: '03', title: 'Derine iniyoruz', text: 'Resmin tamamını mı görmek istiyorsunuz? Uzun versiyonu açın ya da asıl habere giden bağlantıyı takip edin.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'Neleri haberleştiriyoruz', blocks: [
        { p: 'Son dakika dünya haberlerinden kültüre, okurlarımızın en çok önem verdiği konuları ele alıyoruz. Okumaya başlamak için bir bölüm seçin:' },
        { categories: true },
      ] },
      { id: 'principles', title: 'Neyi savunuyoruz', blocks: [
        { ul: [
          '**Özenli hız.** İlk özetleyen olmayı hedefliyoruz, ama asla olguları yanlış aktarma pahasına değil.',
          '**Doğruluk.** Bir özetteki isimler, rakamlar, tarihler ve alıntılar asıl kaynağın aktardığıyla birebir örtüşmelidir.',
          '**Şeffaflık.** Asıl kaynağı her zaman belirtiyor ve bağlantı veriyoruz. Bir haberin hâlâ gelişmekte olduğunu açıkça söylüyoruz.',
          '**Özgün gazeteciliğe saygı.** Okurları emeği veren muhabirlere ve yayıncılara yönlendiriyoruz.',
          '**Açıklık.** Sade dil, tarafsız ifade, tık tuzağı yok.',
        ] },
        { p: 'Düzeltmeleri nasıl yaptığımız dahil tüm ayrıntılar [Yayın İlkeleri](/editorial-standards) sayfamızda.' },
      ] },
      { id: 'transparency', title: 'Nasıl çalıştığımıza dair bir not', blocks: [
        { p: 'The Vexia özgün haber üreten bir haber merkezi değil, bir özet hizmetidir. Asıl haberciliği kendimize mal etmiyoruz: haberlerimiz başka yayıncıların haberlerine dayanan özetlerdir ve onlara bağlantı veririz. Haberleri hızla seçip özetlemek için otomatik ve yapay zekâ destekli araçlar kullanıyor, bunu Yayın İlkeleri’mizde açıkça anlatıyoruz.' },
      ] },
      { id: 'get-in-touch', title: 'Bize ulaşın', blocks: [
        { p: `Bir hata mı fark ettiniz, bir haber ipucunuz mu var ya da bizimle çalışmak mı istiyorsunuz? ${MAIL} adresinden veya [İletişim](/contact) sayfamızdan size kulak vermekten mutluluk duyarız.` },
      ] },
    ],
  },
  de: {
    metaTitle: 'Über uns | The Vexia',
    metaDescription: 'The Vexia fasst die wichtigsten Meldungen der führenden Nachrichtenseiten der Welt schnell und genau zusammen – die ganze Geschichte nur einen Klick entfernt.',
    eyebrow: 'Über The Vexia',
    title: 'Die größten Geschichten der Welt – in Minuten.',
    intro: 'Wir bündeln die wichtigsten Nachrichten der führenden Websites der Welt, fassen sie für Sie zusammen und lassen Sie die lange Fassung lesen, wann immer Sie möchten.',
    sections: [
      { id: 'mission', title: 'Unser Auftrag', blocks: [
        { p: 'Es gibt mehr Nachrichten, als irgendjemand lesen kann. The Vexia schließt diese Lücke: Wir nehmen die wichtigsten Meldungen der größten und vertrauenswürdigsten Nachrichtenseiten der Welt, fassen sie für Sie zusammen und teilen sie schnell mit unseren Lesern. Fesselt Sie eine Geschichte, lesen Sie die lange Fassung direkt hier.' },
        { p: 'Unser Versprechen ist einfach: die schnellsten und genauesten Nachrichtenzusammenfassungen, damit Sie informiert bleiben, ohne Ihren ganzen Tag damit zu verbringen.' },
      ] },
      { id: 'how-it-works', title: 'So funktioniert es', blocks: [
        { steps: [
          { n: '01', title: 'Auswählen', text: 'Wir verfolgen die führenden Nachrichtenmedien der Welt und wählen die Meldungen, die wirklich zählen – nicht bloß die, die gerade trenden.' },
          { n: '02', title: 'Zusammenfassen', text: 'Jede Meldung wird zu einer klaren, faktenorientierten Zusammenfassung, die Sie in weniger als einer Minute lesen.' },
          { n: '03', title: 'Vertiefen', text: 'Sie möchten das ganze Bild? Öffnen Sie die lange Fassung oder folgen Sie dem Link zum Originalbericht.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'Worüber wir berichten', blocks: [
        { p: 'Von aktuellen Weltnachrichten bis zur Kultur behandeln wir die Themen, die unseren Lesern am wichtigsten sind. Wählen Sie ein Ressort:' },
        { categories: true },
      ] },
      { id: 'principles', title: 'Wofür wir stehen', blocks: [
        { ul: [
          '**Tempo mit Sorgfalt.** Wir wollen als Erste zusammenfassen, aber nie auf Kosten korrekter Fakten.',
          '**Genauigkeit.** Namen, Zahlen, Daten und Zitate müssen mit dem übereinstimmen, was die Originalquelle berichtet hat.',
          '**Transparenz.** Wir nennen und verlinken immer die Originalquelle und sagen, wenn sich eine Geschichte noch entwickelt.',
          '**Respekt vor originärem Journalismus.** Wir verweisen unsere Leser auf die Reporter und Verlage, die die Arbeit geleistet haben.',
          '**Klarheit.** Einfache Sprache, neutrale Formulierungen, kein Clickbait.',
        ] },
        { p: 'Die Details, auch zum Umgang mit Korrekturen, finden Sie auf unserer Seite [Redaktionelle Standards](/editorial-standards).' },
      ] },
      { id: 'transparency', title: 'Ein Hinweis zu unserer Arbeitsweise', blocks: [
        { p: 'The Vexia ist ein Zusammenfassungsdienst, keine eigene Nachrichtenredaktion. Wir geben Originalberichte nicht als unsere eigenen aus: Unsere Meldungen sind Zusammenfassungen auf Grundlage der Berichte anderer Verlage, und wir verlinken auf sie. Wir nutzen automatisierte und KI-gestützte Werkzeuge, um Meldungen schnell auszuwählen und zusammenzufassen, und erklären das offen in unseren Redaktionellen Standards.' },
      ] },
      { id: 'get-in-touch', title: 'Kontakt', blocks: [
        { p: `Einen Fehler entdeckt, einen Hinweis auf eine Geschichte oder Interesse an einer Zusammenarbeit? Wir freuen uns auf Ihre Nachricht an ${MAIL} oder über unsere [Kontaktseite](/contact).` },
      ] },
    ],
  },
  fr: {
    metaTitle: 'Qui sommes-nous | The Vexia',
    metaDescription: 'The Vexia résume rapidement et fidèlement les informations les plus importantes des grands sites d’actualité du monde, avec l’article complet à un clic.',
    eyebrow: 'À propos de The Vexia',
    title: 'Les plus grandes infos du monde, en quelques minutes.',
    intro: 'Nous rassemblons l’essentiel de l’actualité des plus grands sites du monde, la résumons pour vous et vous laissons lire la version longue quand vous le souhaitez.',
    sections: [
      { id: 'mission', title: 'Notre mission', blocks: [
        { p: 'Il y a plus d’actualités que quiconque ne peut en lire. The Vexia existe pour combler cet écart : nous sélectionnons les informations les plus importantes des sites d’actualité les plus grands et les plus fiables, les résumons pour vous et les partageons rapidement. Si un sujet vous intéresse, lisez la version longue directement ici.' },
        { p: 'Notre promesse est simple : les résumés d’actualité les plus rapides et les plus exacts, pour rester informé sans y passer la journée.' },
      ] },
      { id: 'how-it-works', title: 'Comment ça marche', blocks: [
        { steps: [
          { n: '01', title: 'Sélectionner', text: 'Nous suivons les grands médias du monde et retenons les sujets qui comptent vraiment, pas seulement ceux qui buzzent.' },
          { n: '02', title: 'Résumer', text: 'Chaque information devient un résumé clair et factuel, à lire en moins d’une minute.' },
          { n: '03', title: 'Approfondir', text: 'Envie d’en savoir plus ? Ouvrez la version longue ou suivez le lien vers l’article d’origine.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'Nos rubriques', blocks: [
        { p: 'De l’actualité internationale à la culture, nous couvrons les sujets qui comptent le plus pour nos lecteurs. Choisissez une rubrique :' },
        { categories: true },
      ] },
      { id: 'principles', title: 'Nos valeurs', blocks: [
        { ul: [
          '**La rapidité, avec soin.** Nous voulons être les premiers à résumer, mais jamais au détriment de l’exactitude.',
          '**L’exactitude.** Les noms, chiffres, dates et citations d’un résumé doivent correspondre à ce que la source d’origine a publié.',
          '**La transparence.** Nous citons toujours la source d’origine et y renvoyons. Nous signalons quand une information est encore en évolution.',
          '**Le respect du journalisme d’origine.** Nous orientons nos lecteurs vers les journalistes et éditeurs qui ont fait le travail.',
          '**La clarté.** Un langage simple, des formulations neutres, pas de pièges à clics.',
        ] },
        { p: 'Tous les détails, y compris notre façon de corriger les erreurs, figurent dans notre [Charte éditoriale](/editorial-standards).' },
      ] },
      { id: 'transparency', title: 'Notre façon de travailler', blocks: [
        { p: 'The Vexia est un service de résumés, pas une rédaction qui produit ses propres enquêtes. Nous ne nous approprions pas le travail d’autrui : nos articles sont des résumés fondés sur les publications d’autres éditeurs, vers lesquels nous renvoyons. Nous utilisons des outils automatisés et assistés par l’IA pour sélectionner et résumer rapidement, et nous l’expliquons ouvertement dans notre Charte éditoriale.' },
      ] },
      { id: 'get-in-touch', title: 'Nous écrire', blocks: [
        { p: `Vous avez repéré une erreur, avez une info à nous signaler ou souhaitez travailler avec nous ? Écrivez-nous à ${MAIL} ou passez par notre page [Contact](/contact).` },
      ] },
    ],
  },
  es: {
    metaTitle: 'Quiénes somos | The Vexia',
    metaDescription: 'The Vexia resume con rapidez y precisión las noticias más importantes de los principales sitios del mundo, con la historia completa a un clic.',
    eyebrow: 'Sobre The Vexia',
    title: 'Las grandes noticias del mundo, en minutos.',
    intro: 'Reunimos las noticias más importantes de los principales sitios del mundo, las resumimos para ti y te dejamos leer la versión larga cuando quieras.',
    sections: [
      { id: 'mission', title: 'Nuestra misión', blocks: [
        { p: 'Hay más noticias de las que nadie puede leer. The Vexia existe para cerrar esa brecha: tomamos las historias más importantes de los sitios de noticias más grandes y fiables del mundo, las resumimos para ti y las compartimos rápidamente con nuestros lectores. Si una historia te atrapa, puedes leer la versión larga aquí mismo.' },
        { p: 'Nuestra promesa es sencilla: los resúmenes de noticias más rápidos y precisos, para que estés informado sin dedicarle todo el día.' },
      ] },
      { id: 'how-it-works', title: 'Cómo funciona', blocks: [
        { steps: [
          { n: '01', title: 'Seleccionamos', text: 'Seguimos a los principales medios del mundo y elegimos las noticias que de verdad importan, no solo las que son tendencia.' },
          { n: '02', title: 'Resumimos', text: 'Cada noticia se convierte en un resumen claro y centrado en los hechos que puedes leer en menos de un minuto.' },
          { n: '03', title: 'Profundizas', text: '¿Quieres el panorama completo? Abre la versión larga o sigue el enlace a la información original.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'Qué cubrimos', blocks: [
        { p: 'Desde la última hora internacional hasta la cultura, cubrimos los temas que más importan a nuestros lectores. Elige una sección para empezar:' },
        { categories: true },
      ] },
      { id: 'principles', title: 'Lo que defendemos', blocks: [
        { ul: [
          '**Rapidez con cuidado.** Queremos ser los primeros en resumir, pero nunca a costa de equivocarnos en los hechos.',
          '**Precisión.** Los nombres, cifras, fechas y citas de un resumen deben coincidir con lo que publicó la fuente original.',
          '**Transparencia.** Siempre citamos y enlazamos la fuente original. Avisamos cuando una noticia sigue en desarrollo.',
          '**Respeto por el periodismo original.** Dirigimos a los lectores a los periodistas y medios que hicieron el trabajo.',
          '**Claridad.** Lenguaje sencillo, redacción neutral y sin ciberanzuelos.',
        ] },
        { p: 'Encontrarás todos los detalles, incluido cómo gestionamos las correcciones, en nuestras [Normas editoriales](/editorial-standards).' },
      ] },
      { id: 'transparency', title: 'Una nota sobre cómo trabajamos', blocks: [
        { p: 'The Vexia es un servicio de resúmenes, no una redacción que produce información propia. No nos atribuimos el trabajo original: nuestras noticias son resúmenes basados en la información de otros medios, a los que enlazamos. Usamos herramientas automatizadas y con apoyo de IA para seleccionar y resumir noticias con rapidez, y lo explicamos abiertamente en nuestras Normas editoriales.' },
      ] },
      { id: 'get-in-touch', title: 'Escríbenos', blocks: [
        { p: `¿Has encontrado un error, tienes una pista sobre una noticia o quieres trabajar con nosotros? Nos encantará saber de ti en ${MAIL} o en nuestra página de [Contacto](/contact).` },
      ] },
    ],
  },
  pt: {
    metaTitle: 'Quem somos | The Vexia',
    metaDescription: 'A The Vexia resume com rapidez e precisão as notícias mais importantes dos principais sites do mundo, com a matéria completa a um clique.',
    eyebrow: 'Sobre a The Vexia',
    title: 'As maiores notícias do mundo, em minutos.',
    intro: 'Reunimos as notícias mais importantes dos principais sites do mundo, resumimos para você e deixamos você ler a versão longa quando quiser.',
    sections: [
      { id: 'mission', title: 'Nossa missão', blocks: [
        { p: 'Há mais notícias do que qualquer pessoa consegue ler. A The Vexia existe para fechar essa lacuna: pegamos as histórias mais importantes dos maiores e mais confiáveis sites de notícias do mundo, resumimos para você e compartilhamos rapidamente com nossos leitores. Se uma história chamar sua atenção, leia a versão longa aqui mesmo.' },
        { p: 'Nossa promessa é simples: os resumos de notícias mais rápidos e precisos, para você se manter informado sem gastar o dia inteiro nisso.' },
      ] },
      { id: 'how-it-works', title: 'Como funciona', blocks: [
        { steps: [
          { n: '01', title: 'Selecionamos', text: 'Acompanhamos os principais veículos do mundo e escolhemos as notícias que realmente importam, não apenas as que viralizam.' },
          { n: '02', title: 'Resumimos', text: 'Cada notícia vira um resumo claro e focado nos fatos, para ler em menos de um minuto.' },
          { n: '03', title: 'Aprofunde', text: 'Quer o quadro completo? Abra a versão longa ou siga o link para a reportagem original.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'O que cobrimos', blocks: [
        { p: 'Das notícias internacionais urgentes à cultura, cobrimos os temas que mais importam aos nossos leitores. Escolha uma seção para começar:' },
        { categories: true },
      ] },
      { id: 'principles', title: 'Nossos valores', blocks: [
        { ul: [
          '**Rapidez com cuidado.** Queremos ser os primeiros a resumir, mas nunca à custa de errar os fatos.',
          '**Precisão.** Nomes, números, datas e citações de um resumo devem corresponder ao que a fonte original publicou.',
          '**Transparência.** Sempre damos crédito e link para a fonte original. Avisamos quando uma notícia ainda está em desenvolvimento.',
          '**Respeito ao jornalismo original.** Direcionamos os leitores aos repórteres e veículos que fizeram o trabalho.',
          '**Clareza.** Linguagem simples, redação neutra, nada de caça-cliques.',
        ] },
        { p: 'Os detalhes, inclusive como lidamos com correções, estão na página [Normas editoriais](/editorial-standards).' },
      ] },
      { id: 'transparency', title: 'Uma nota sobre como trabalhamos', blocks: [
        { p: 'A The Vexia é um serviço de resumos, não uma redação que produz reportagens próprias. Não tomamos para nós o trabalho original: nossas notícias são resumos baseados em reportagens de outros veículos, aos quais damos o link. Usamos ferramentas automatizadas e com apoio de IA para selecionar e resumir notícias com rapidez, e explicamos isso abertamente em nossas Normas editoriais.' },
      ] },
      { id: 'get-in-touch', title: 'Fale com a gente', blocks: [
        { p: `Encontrou um erro, tem uma pauta para sugerir ou quer trabalhar conosco? Adoraríamos ouvir você pelo ${MAIL} ou pela nossa página de [Contato](/contact).` },
      ] },
    ],
  },
  ar: {
    metaTitle: 'من نحن | The Vexia',
    metaDescription: 'تلخص The Vexia أهم الأخبار من أبرز المواقع الإخبارية في العالم بسرعة ودقة، والقصة الكاملة على بُعد نقرة واحدة.',
    eyebrow: 'عن The Vexia',
    title: 'أكبر أخبار العالم، في دقائق.',
    intro: 'نجمع أهم الأخبار من أبرز المواقع في العالم، ونلخصها لك، ونتيح لك قراءة النسخة الأطول متى شئت.',
    sections: [
      { id: 'mission', title: 'مهمتنا', blocks: [
        { p: 'الأخبار أكثر مما يستطيع أي شخص قراءته. وُجدت The Vexia لسد هذه الفجوة: نأخذ أهم القصص من أكبر المواقع الإخبارية وأكثرها موثوقية في العالم، ونلخصها لك، ونشاركها مع قرائنا بسرعة. وإذا شدّتك قصة ما، يمكنك قراءة نسختها الأطول هنا مباشرة.' },
        { p: 'وعدنا بسيط: أسرع ملخصات الأخبار وأدقها، لتبقى على اطلاع دون أن تقضي يومك كله في ذلك.' },
      ] },
      { id: 'how-it-works', title: 'كيف نعمل', blocks: [
        { steps: [
          { n: '01', title: 'نختار', text: 'نتابع أبرز المؤسسات الإخبارية في العالم ونختار القصص الأهم فعلًا، لا تلك الرائجة فقط.' },
          { n: '02', title: 'نلخص', text: 'تتحول كل قصة إلى ملخص واضح يركز على الوقائع، تقرؤه في أقل من دقيقة.' },
          { n: '03', title: 'تتعمق', text: 'تريد الصورة كاملة؟ افتح النسخة الأطول أو اتبع الرابط إلى التقرير الأصلي.' },
        ] },
      ] },
      { id: 'what-we-cover', title: 'ما نغطيه', blocks: [
        { p: 'من الأخبار العالمية العاجلة إلى الثقافة، نغطي الموضوعات الأهم لقرائنا. اختر قسمًا لتبدأ القراءة:' },
        { categories: true },
      ] },
      { id: 'principles', title: 'مبادئنا', blocks: [
        { ul: [
          '**سرعة مع عناية.** نسعى لأن نكون أول من يلخص، لكن ليس على حساب دقة الوقائع أبدًا.',
          '**الدقة.** يجب أن تطابق الأسماء والأرقام والتواريخ والاقتباسات في الملخص ما نشره المصدر الأصلي.',
          '**الشفافية.** نذكر المصدر الأصلي دائمًا ونضع رابطه، ونوضح عندما تكون القصة لا تزال في طور التطور.',
          '**احترام الصحافة الأصلية.** نوجّه القراء إلى الصحفيين والناشرين الذين قاموا بالعمل.',
          '**الوضوح.** لغة بسيطة، وصياغة محايدة، ولا عناوين مضللة.',
        ] },
        { p: 'تجد التفاصيل، بما فيها طريقة تعاملنا مع التصحيحات، في صفحة [المعايير التحريرية](/editorial-standards).' },
      ] },
      { id: 'transparency', title: 'ملاحظة حول طريقة عملنا', blocks: [
        { p: 'The Vexia خدمة تلخيص وليست غرفة أخبار تنتج تقاريرها الخاصة. لا ننسب التقارير الأصلية إلى أنفسنا: قصصنا ملخصات تستند إلى تقارير ناشرين آخرين، ونضع روابطها. ونستخدم أدوات آلية ومدعومة بالذكاء الاصطناعي لاختيار القصص وتلخيصها بسرعة، ونوضح ذلك صراحة في معاييرنا التحريرية.' },
      ] },
      { id: 'get-in-touch', title: 'تواصل معنا', blocks: [
        { p: `هل وجدت خطأً، أو لديك معلومة عن خبر، أو تريد العمل معنا؟ يسعدنا أن نسمع منك على ${MAIL} أو عبر صفحة [اتصل بنا](/contact).` },
      ] },
    ],
  },
};

// Editorial Standards içeriği (7 dil). Sayfa: app/[lang]/editorial-standards/page.tsx
import type { Locale } from '@/app/_components/i18n';
import type { LegalDoc } from './render';

const MAIL = '[info@thevexia.com](mailto:info@thevexia.com)';
const MAIL_CORR = '[info@thevexia.com](mailto:info@thevexia.com?subject=Correction%20request)';

export const EDITORIAL: Record<Locale, LegalDoc> = {
  en: {
    metaTitle: 'Editorial Standards | The Vexia',
    metaDescription: 'How The Vexia selects sources, summarizes and verifies stories, discloses automation, and corrects mistakes.',
    eyebrow: 'Editorial',
    title: 'Editorial Standards',
    intro: 'Fast does not have to mean careless. These are the rules we follow to select, summarize, verify and correct the stories we share with you.',
    updated: 'November 19, 2026',
    sections: [
      { id: 'purpose', title: 'Our purpose', blocks: [
        { p: 'The Vexia exists to give readers the most important news from the world’s leading sites in the fastest, clearest and most accurate form possible, a short summary first, the long version if you want it, and a link to the original reporting. These standards describe the rules we hold ourselves to. They apply to every story we publish, whoever or whatever prepares it.' },
      ] },
      { id: 'what-we-publish', title: 'What we publish: a summary-first model', blocks: [
        { p: 'We are a summary service, not an original newsroom. That shapes how we work:' },
        { ul: [
          'Every story is based on reporting by one or more identifiable, named sources, which we credit.',
          'We do not present other outlets’ original reporting, interviews or investigations as our own.',
          'Each story includes a short summary and, where available, a longer version. Both link back to the original source.',
          'We keep analysis and opinion clearly separate from factual summaries, and we label them when they appear.',
        ] },
      ] },
      { id: 'sources', title: 'How we choose sources', blocks: [
        { p: 'We only summarize stories from sources that meet these criteria:' },
        { ul: [
          '**Established reputation:** a long-standing record of accurate reporting, or an official body or primary source for the facts concerned.',
          '**Editorial accountability:** a named publisher, visible editorial standards and a public corrections process.',
          '**Transparency:** clear authorship, dates and attribution of facts to people, documents or data.',
          '**Diversity:** for major or contested stories we draw on more than one source, and on sources with different editorial perspectives where possible.',
        ] },
        { p: 'Primary documents, such as official statements, court filings, company filings and datasets, are preferred over secondhand accounts. We stop using sources that repeatedly publish inaccurate or unaccountable material.' },
      ] },
      { id: 'summarization', title: 'How we summarize', blocks: [
        { p: 'Every summary follows the same workflow. Its aim is to shorten a story without changing what it says.' },
        { ol: [
          '**Select.** Identify significant stories and group reports about the same event so that we do not publish duplicates.',
          '**Extract.** Pull out the key facts: who, what, when, where, why and how, with exact names, numbers, dates and places.',
          '**Draft.** Write a neutral, plain-language summary that leads with the most important fact and adds no claims that are not in the sources.',
          '**Check.** Compare the draft against the source text: figures, names, quotations, attribution and the strength of each claim.',
          '**Attribute and link.** Credit the source and link to the original report.',
          '**Publish and monitor.** Timestamp the story and update it as the situation changes.',
        ] },
        { callout: { title: 'Rules for summaries', text: 'Summaries must not add facts, speculate, exaggerate or change the certainty of a claim. “Alleged”, “reportedly” and “according to” stay in when the source uses them. Quotations are reproduced exactly or paraphrased clearly, never altered.' } },
      ] },
      { id: 'verification', title: 'Accuracy and verification', blocks: [
        { p: 'Speed matters, but a fast wrong story is worse than a slightly later correct one. For significant claims we apply these principles:' },
        { ul: [
          '**Cross-check:** important or surprising claims are compared against at least one additional reliable source, or a primary document, where available.',
          '**Distinguish certainty:** we separate what is confirmed from what is reported, claimed, alleged or disputed, and we say so.',
          '**Flag the unconfirmed:** single-source, unverified or fast-changing information is labeled as such, or held back until more is known.',
          '**Numbers in context:** statistics are accompanied by their source, the date, and the units or base that make them meaningful.',
          '**Images and video:** we do not present media as showing an event unless its source and context are credible.',
        ] },
      ] },
      { id: 'automation', title: 'Use of automation and AI', blocks: [
        { p: 'We use automated and AI-assisted tools to help us scan sources, group related reports and draft summaries at the speed our readers expect. We want you to know that, and to know where the limits are.' },
        { ul: [
          'Automated drafting is bound by the same rules as every other part of this page: attribution, no invented facts, and verification of key details.',
          'AI tools can make mistakes, including misreading a source or stating something with more certainty than it deserves. That is why we publish a corrections process and why every story links to its original source.',
          'We do not use AI to fabricate quotes, people, sources, images or events, and we do not present AI-generated imagery as real photography.',
          'We review and improve our processes regularly based on errors that are reported to us.',
        ] },
      ] },
      { id: 'attribution', title: 'Attribution and copyright', blocks: [
        { p: 'We respect the work of the journalists and publishers whose reporting our summaries are based on. We credit our sources, link to the original article, keep any quotation short, and write summaries in our own words rather than copying text. If a publisher asks us to change or remove a summary, we will review the request promptly. See our [Terms of Service](/terms-of-service#intellectual-property) for how to submit a content removal request.' },
      ] },
      { id: 'speed', title: 'Breaking news and updates', blocks: [
        { p: 'When a story is developing, we publish what is confirmed, say what is not yet known, and update as new information arrives. Updated stories carry a visible timestamp. We would rather publish a short, accurate summary and expand it than publish a long one that turns out to be wrong.' },
      ] },
      { id: 'language', title: 'Neutrality, headlines and language', blocks: [
        { ul: [
          'Headlines must accurately reflect the story. We do not use clickbait, misleading framing or exaggeration to attract attention.',
          'We use neutral, precise language and avoid loaded terms unless they appear in a quotation, in which case they are attributed.',
          'We aim to give fair weight to the main perspectives in a story and do not advocate for political parties, candidates or causes in news summaries.',
          'We take extra care with stories involving minors, victims of crime or violence, and graphic content, and avoid publishing material that is gratuitously distressing.',
        ] },
      ] },
      { id: 'independence', title: 'Independence and conflicts of interest', blocks: [
        { p: 'Story selection and wording are not for sale. If we ever publish sponsored or promotional content, it will be clearly labeled and kept separate from news summaries, and it will never influence what we cover or how we describe it. We aim to avoid conflicts of interest and to disclose them when they cannot be avoided.' },
      ] },
      { id: 'corrections', title: 'Corrections policy', blocks: [
        { p: 'We make mistakes, and when we do we fix them openly and quickly.' },
        { h3: 'How to report an error' },
        { p: `Email ${MAIL_CORR} with the subject “Correction request”, the link to the page, what you believe is wrong, and, if possible, a source that shows the correct information.` },
        { h3: 'What happens next' },
        { ul: [
          'We review each report and aim to respond within 3–5 business days. Serious factual errors are prioritized.',
          '**Minor errors**, such as typos and formatting, are corrected quietly.',
          '**Factual errors** are corrected in the story, and a dated correction note explains what changed.',
          '**Significant errors** are corrected prominently. If a story cannot be supported, we will retract it and say why.',
          'We do not delete errors silently when they have materially affected what readers were told.',
        ] },
      ] },
      { id: 'review', title: 'Reviewing these standards', blocks: [
        { p: `These standards are a living document. We review them regularly as our tools, our sources and our readers’ needs change, and we post the date of the latest update at the top of this page. Suggestions are welcome at ${MAIL}.` },
      ] },
    ],
  },

  tr: {
    metaTitle: 'Yayın İlkeleri | The Vexia',
    metaDescription: 'The Vexia’nın kaynakları nasıl seçtiği, haberleri nasıl özetleyip doğruladığı, otomasyon kullanımını nasıl açıkladığı ve hataları nasıl düzelttiği.',
    eyebrow: 'Yayın',
    title: 'Yayın İlkeleri',
    intro: 'Hızlı olmak özensiz olmak demek değildir. Sizinle paylaştığımız haberleri seçerken, özetlerken, doğrularken ve düzeltirken uyduğumuz kurallar bunlardır.',
    updated: '19 Kasım 2026',
    sections: [
      { id: 'purpose', title: 'Amacımız', blocks: [
        { p: 'The Vexia, dünyanın önde gelen sitelerindeki en önemli haberleri okurlara mümkün olan en hızlı, en açık ve en doğru şekilde sunmak için var: önce kısa bir özet, isterseniz uzun versiyon ve asıl habere bağlantı. Bu ilkeler kendimize koyduğumuz kuralları anlatır ve kim ya da ne hazırlarsa hazırlasın yayımladığımız her haber için geçerlidir.' },
      ] },
      { id: 'what-we-publish', title: 'Ne yayımlıyoruz: önce özet modeli', blocks: [
        { p: 'Biz özgün haber üreten bir haber merkezi değil, bir özet hizmetiyiz. Bu, çalışma biçimimizi şöyle belirler:' },
        { ul: [
          'Her haber, adı belli ve kaynak olarak gösterdiğimiz bir veya daha fazla kuruluşun haberine dayanır.',
          'Başka kuruluşların özgün haberlerini, röportajlarını veya araştırmalarını kendimizinmiş gibi sunmayız.',
          'Her haberde kısa bir özet ve mümkün olduğunda daha uzun bir versiyon bulunur; ikisi de asıl kaynağa bağlantı verir.',
          'Analiz ve yorumu olgusal özetlerden açıkça ayırır, yer aldıklarında etiketleriz.',
        ] },
      ] },
      { id: 'sources', title: 'Kaynakları nasıl seçiyoruz', blocks: [
        { p: 'Yalnızca şu ölçütleri karşılayan kaynaklardaki haberleri özetleriz:' },
        { ul: [
          '**Köklü itibar:** Uzun süredir doğru habercilik yapmış olmak ya da ilgili olgular için resmî kurum veya birincil kaynak olmak.',
          '**Yayın sorumluluğu:** Adı belli bir yayıncı, görünür yayın ilkeleri ve kamuya açık bir düzeltme süreci.',
          '**Şeffaflık:** Açık yazar ve tarih bilgisi, olguların kişilere, belgelere veya verilere dayandırılması.',
          '**Çeşitlilik:** Önemli veya tartışmalı haberlerde birden fazla kaynağa ve mümkünse farklı yayın çizgisindeki kaynaklara başvururuz.',
        ] },
        { p: 'Resmî açıklamalar, mahkeme kayıtları, şirket bildirimleri ve veri setleri gibi birincil belgeler, ikinci elden aktarımlara tercih edilir. Tekrar tekrar yanlış veya hesap vermeyen içerik yayımlayan kaynakları kullanmayı bırakırız.' },
      ] },
      { id: 'summarization', title: 'Nasıl özetliyoruz', blocks: [
        { p: 'Her özet aynı iş akışını izler. Amaç, haberin söylediğini değiştirmeden onu kısaltmaktır.' },
        { ol: [
          '**Seç.** Önemli haberleri belirle, aynı olayla ilgili haberleri grupla ki aynı haberi iki kez yayımlamayalım.',
          '**Ayıkla.** Temel olguları çıkar: kim, ne, ne zaman, nerede, neden ve nasıl; isimler, rakamlar, tarihler ve yerler tam olarak.',
          '**Yaz.** En önemli olguyla başlayan, kaynaklarda olmayan hiçbir iddia eklemeyen, tarafsız ve sade bir özet yaz.',
          '**Kontrol et.** Taslağı kaynak metinle karşılaştır: rakamlar, isimler, alıntılar, atıflar ve her iddianın kesinlik derecesi.',
          '**Kaynak göster ve bağla.** Kaynağı belirt ve asıl habere bağlantı ver.',
          '**Yayımla ve takip et.** Habere zaman damgası ekle ve gelişmelere göre güncelle.',
        ] },
        { callout: { title: 'Özet kuralları', text: 'Özetler olgu eklemez, spekülasyon yapmaz, abartmaz ve bir iddianın kesinlik derecesini değiştirmez. Kaynak “iddia edilen”, “bildirildiğine göre” ve “… göre” gibi ifadeler kullanıyorsa bunlar korunur. Alıntılar aynen aktarılır ya da açıkça başka sözcüklerle ifade edilir; asla değiştirilmez.' } },
      ] },
      { id: 'verification', title: 'Doğruluk ve doğrulama', blocks: [
        { p: 'Hız önemlidir, ama hızlı ve yanlış bir haber, biraz gecikmiş doğru bir haberden daha kötüdür. Önemli iddialarda şu ilkeleri uygularız:' },
        { ul: [
          '**Çapraz kontrol:** Önemli veya şaşırtıcı iddialar, mümkün olduğunda en az bir ek güvenilir kaynak veya birincil belgeyle karşılaştırılır.',
          '**Kesinliği ayırt et:** Doğrulanmış olanı; bildirilen, iddia edilen veya tartışmalı olandan ayırır ve bunu açıkça belirtiriz.',
          '**Doğrulanmamışı işaretle:** Tek kaynaklı, doğrulanmamış veya hızla değişen bilgiler bu şekilde etiketlenir ya da daha fazlası öğrenilene kadar bekletilir.',
          '**Bağlamıyla rakamlar:** İstatistikler; kaynağı, tarihi ve onları anlamlı kılan birim veya baz ile birlikte verilir.',
          '**Görsel ve video:** Kaynağı ve bağlamı güvenilir olmadıkça bir görüntüyü bir olayı gösteriyormuş gibi sunmayız.',
        ] },
      ] },
      { id: 'automation', title: 'Otomasyon ve yapay zekâ kullanımı', blocks: [
        { p: 'Kaynakları taramak, ilgili haberleri gruplamak ve özetleri okurlarımızın beklediği hızda taslak hâline getirmek için otomatik ve yapay zekâ destekli araçlar kullanıyoruz. Bunu bilmenizi ve sınırların nerede olduğunu görmenizi istiyoruz.' },
        { ul: [
          'Otomatik taslaklar da bu sayfadaki diğer tüm kurallara tabidir: kaynak gösterme, uydurma olgu olmaması ve temel ayrıntıların doğrulanması.',
          'Yapay zekâ araçları bir kaynağı yanlış okumak veya bir şeyi hak ettiğinden daha kesin ifade etmek gibi hatalar yapabilir. Bu yüzden bir düzeltme süreci yayımlıyor ve her haberde asıl kaynağa bağlantı veriyoruz.',
          'Yapay zekâyı alıntı, kişi, kaynak, görsel veya olay uydurmak için kullanmayız; yapay zekâ ile üretilmiş görselleri gerçek fotoğraf gibi sunmayız.',
          'Bize bildirilen hatalara göre süreçlerimizi düzenli olarak gözden geçirir ve iyileştiririz.',
        ] },
      ] },
      { id: 'attribution', title: 'Kaynak gösterme ve telif hakkı', blocks: [
        { p: 'Özetlerimizin dayandığı gazetecilerin ve yayıncıların emeğine saygı duyuyoruz. Kaynaklarımızı belirtir, asıl habere bağlantı verir, alıntıları kısa tutar ve metni kopyalamak yerine özetleri kendi cümlelerimizle yazarız. Bir yayıncı bir özeti değiştirmemizi veya kaldırmamızı isterse talebi hızla inceleriz. İçerik kaldırma talebinin nasıl yapılacağını [Kullanım Koşulları](/terms-of-service#intellectual-property) sayfasında bulabilirsiniz.' },
      ] },
      { id: 'speed', title: 'Son dakika haberleri ve güncellemeler', blocks: [
        { p: 'Bir haber gelişmeye devam ederken doğrulanmış olanı yayımlar, henüz bilinmeyeni belirtir ve yeni bilgi geldikçe güncelleriz. Güncellenen haberlerde görünür bir zaman damgası bulunur. Uzun ama sonradan yanlış çıkan bir özet yerine kısa ve doğru bir özet yayımlayıp genişletmeyi tercih ederiz.' },
      ] },
      { id: 'language', title: 'Tarafsızlık, başlıklar ve dil', blocks: [
        { ul: [
          'Başlıklar haberi doğru yansıtmalıdır. Dikkat çekmek için tık tuzağı, yanıltıcı çerçeveleme veya abartı kullanmayız.',
          'Tarafsız ve kesin bir dil kullanır, yüklü ifadelerden kaçınırız; bir alıntıda geçiyorlarsa kime ait olduklarını belirtiriz.',
          'Haberdeki başlıca bakış açılarına adil yer vermeyi hedefler, haber özetlerinde siyasi partileri, adayları veya davaları savunmayız.',
          'Çocuklar, suç ya da şiddet mağdurları ve sarsıcı içerik barındıran haberlerde ekstra özen gösterir, gereksiz yere rahatsız edici içerik yayımlamaktan kaçınırız.',
        ] },
      ] },
      { id: 'independence', title: 'Bağımsızlık ve çıkar çatışmaları', blocks: [
        { p: 'Haber seçimi ve ifadeler satılık değildir. Sponsorlu veya tanıtım amaçlı bir içerik yayımlarsak bu açıkça etiketlenir, haber özetlerinden ayrı tutulur ve neyi nasıl haberleştirdiğimizi asla etkilemez. Çıkar çatışmalarından kaçınmayı, kaçınılamadığında ise bunları açıklamayı hedefleriz.' },
      ] },
      { id: 'corrections', title: 'Düzeltme politikası', blocks: [
        { p: 'Hata yaparız; yaptığımızda bunu açıkça ve hızla düzeltiriz.' },
        { h3: 'Bir hatayı nasıl bildirirsiniz' },
        { p: `“Correction request” konu başlığıyla ${MAIL_CORR} adresine; sayfanın bağlantısını, neyin yanlış olduğunu düşündüğünüzü ve mümkünse doğru bilgiyi gösteren bir kaynağı içeren bir e-posta gönderin.` },
        { h3: 'Sonrasında ne olur' },
        { ul: [
          'Her bildirimi inceler, 3–5 iş günü içinde yanıt vermeyi hedefleriz. Ciddi olgusal hatalara öncelik verilir.',
          'Yazım ve biçim hataları gibi **küçük hatalar** sessizce düzeltilir.',
          '**Olgusal hatalar** haberde düzeltilir ve neyin değiştiğini açıklayan tarihli bir düzeltme notu eklenir.',
          '**Önemli hatalar** görünür biçimde düzeltilir. Bir haber desteklenemiyorsa onu geri çeker ve nedenini açıklarız.',
          'Okurlara aktarılan bilgiyi önemli ölçüde etkileyen hataları sessizce silmeyiz.',
        ] },
      ] },
      { id: 'review', title: 'Bu ilkelerin gözden geçirilmesi', blocks: [
        { p: `Bu ilkeler yaşayan bir belgedir. Araçlarımız, kaynaklarımız ve okurlarımızın ihtiyaçları değiştikçe onları düzenli olarak gözden geçirir, son güncelleme tarihini bu sayfanın üstünde paylaşırız. Önerilerinizi ${MAIL} adresine bekleriz.` },
      ] },
    ],
  },

  de: {
    metaTitle: 'Redaktionelle Standards | The Vexia',
    metaDescription: 'Wie The Vexia Quellen auswählt, Meldungen zusammenfasst und prüft, Automatisierung offenlegt und Fehler korrigiert.',
    eyebrow: 'Redaktion',
    title: 'Redaktionelle Standards',
    intro: 'Schnell muss nicht nachlässig heißen. Nach diesen Regeln wählen wir Meldungen aus, fassen sie zusammen, prüfen und korrigieren sie.',
    updated: '19. November 2026',
    sections: [
      { id: 'purpose', title: 'Unser Anspruch', blocks: [
        { p: 'The Vexia bringt Leserinnen und Lesern die wichtigsten Nachrichten der führenden Websites der Welt so schnell, klar und genau wie möglich: zuerst eine kurze Zusammenfassung, auf Wunsch die lange Fassung und ein Link zum Originalbericht. Diese Standards beschreiben die Regeln, an die wir uns halten. Sie gelten für jede veröffentlichte Meldung, wer oder was sie auch erstellt.' },
      ] },
      { id: 'what-we-publish', title: 'Was wir veröffentlichen: Zusammenfassung zuerst', blocks: [
        { p: 'Wir sind ein Zusammenfassungsdienst, keine eigene Nachrichtenredaktion. Das prägt unsere Arbeit:' },
        { ul: [
          'Jede Meldung beruht auf Berichten einer oder mehrerer namentlich genannter Quellen, die wir angeben.',
          'Wir geben Originalberichte, Interviews oder Recherchen anderer Medien nicht als unsere eigenen aus.',
          'Jede Meldung enthält eine kurze Zusammenfassung und, falls verfügbar, eine längere Fassung. Beide verlinken auf die Originalquelle.',
          'Analyse und Meinung trennen wir klar von Tatsachenzusammenfassungen und kennzeichnen sie entsprechend.',
        ] },
      ] },
      { id: 'sources', title: 'Wie wir Quellen auswählen', blocks: [
        { p: 'Wir fassen nur Meldungen aus Quellen zusammen, die diese Kriterien erfüllen:' },
        { ul: [
          '**Etablierter Ruf:** eine lange Geschichte genauer Berichterstattung oder eine offizielle Stelle bzw. Primärquelle für die betreffenden Fakten.',
          '**Redaktionelle Verantwortung:** ein namentlich bekannter Herausgeber, sichtbare redaktionelle Standards und ein öffentliches Korrekturverfahren.',
          '**Transparenz:** klare Autorschaft, Datumsangaben und Zuordnung von Fakten zu Personen, Dokumenten oder Daten.',
          '**Vielfalt:** Bei wichtigen oder umstrittenen Themen ziehen wir mehr als eine Quelle heran und, wo möglich, Quellen mit unterschiedlichen redaktionellen Perspektiven.',
        ] },
        { p: 'Primärdokumente wie offizielle Erklärungen, Gerichtsakten, Unternehmensmeldungen und Datensätze haben Vorrang vor Berichten aus zweiter Hand. Quellen, die wiederholt Ungenaues oder Unverantwortliches veröffentlichen, nutzen wir nicht mehr.' },
      ] },
      { id: 'summarization', title: 'Wie wir zusammenfassen', blocks: [
        { p: 'Jede Zusammenfassung folgt demselben Ablauf. Ziel ist es, eine Meldung zu kürzen, ohne ihre Aussage zu verändern.' },
        { ol: [
          '**Auswählen.** Wichtige Meldungen erkennen und Berichte zum selben Ereignis bündeln, damit nichts doppelt erscheint.',
          '**Herausfiltern.** Die Kernfakten erfassen: wer, was, wann, wo, warum und wie, mit exakten Namen, Zahlen, Daten und Orten.',
          '**Entwerfen.** Eine neutrale, verständliche Zusammenfassung schreiben, die mit dem wichtigsten Fakt beginnt und nichts hinzufügt, was nicht in den Quellen steht.',
          '**Prüfen.** Den Entwurf mit dem Quelltext abgleichen: Zahlen, Namen, Zitate, Zuordnungen und die Gewissheit jeder Aussage.',
          '**Quelle nennen und verlinken.** Die Quelle angeben und auf den Originalbericht verlinken.',
          '**Veröffentlichen und beobachten.** Die Meldung mit Zeitstempel versehen und bei neuen Entwicklungen aktualisieren.',
        ] },
        { callout: { title: 'Regeln für Zusammenfassungen', text: 'Zusammenfassungen dürfen keine Fakten hinzufügen, nicht spekulieren, nicht übertreiben und die Gewissheit einer Aussage nicht verändern. Formulierungen wie „mutmaßlich“, „Berichten zufolge“ und „laut“ bleiben erhalten, wenn die Quelle sie verwendet. Zitate werden exakt wiedergegeben oder klar umschrieben, nie verändert.' } },
      ] },
      { id: 'verification', title: 'Genauigkeit und Überprüfung', blocks: [
        { p: 'Tempo zählt, aber eine schnelle falsche Meldung ist schlechter als eine etwas spätere richtige. Bei wichtigen Aussagen gelten diese Grundsätze:' },
        { ul: [
          '**Gegenprüfung:** Wichtige oder überraschende Aussagen werden, wo möglich, mit mindestens einer weiteren verlässlichen Quelle oder einem Primärdokument abgeglichen.',
          '**Gewissheit unterscheiden:** Wir trennen Bestätigtes von Berichtetem, Behauptetem, Mutmaßlichem oder Umstrittenem und sagen das auch.',
          '**Unbestätigtes kennzeichnen:** Informationen aus nur einer Quelle, ungeprüfte oder sich schnell ändernde Angaben werden entsprechend gekennzeichnet oder zurückgehalten.',
          '**Zahlen im Kontext:** Statistiken werden mit Quelle, Datum und den Einheiten oder Bezugsgrößen angegeben, die sie aussagekräftig machen.',
          '**Bilder und Videos:** Wir zeigen Medien nur dann als Abbild eines Ereignisses, wenn Quelle und Kontext glaubwürdig sind.',
        ] },
      ] },
      { id: 'automation', title: 'Einsatz von Automatisierung und KI', blocks: [
        { p: 'Wir nutzen automatisierte und KI-gestützte Werkzeuge, um Quellen zu sichten, zusammengehörige Berichte zu bündeln und Zusammenfassungen in dem Tempo zu entwerfen, das unsere Leser erwarten. Das sollen Sie wissen – ebenso wie die Grenzen.' },
        { ul: [
          'Automatisierte Entwürfe unterliegen denselben Regeln wie alles auf dieser Seite: Quellenangabe, keine erfundenen Fakten und Prüfung wichtiger Details.',
          'KI-Werkzeuge können Fehler machen, etwa eine Quelle falsch lesen oder etwas sicherer darstellen, als es ist. Deshalb veröffentlichen wir ein Korrekturverfahren und verlinken jede Meldung auf ihre Originalquelle.',
          'Wir nutzen KI nicht, um Zitate, Personen, Quellen, Bilder oder Ereignisse zu erfinden, und geben KI-generierte Bilder nicht als echte Fotos aus.',
          'Wir überprüfen und verbessern unsere Abläufe regelmäßig anhand gemeldeter Fehler.',
        ] },
      ] },
      { id: 'attribution', title: 'Quellenangabe und Urheberrecht', blocks: [
        { p: 'Wir respektieren die Arbeit der Journalistinnen, Journalisten und Verlage, auf deren Berichten unsere Zusammenfassungen beruhen. Wir nennen unsere Quellen, verlinken den Originalartikel, halten Zitate kurz und schreiben Zusammenfassungen in eigenen Worten, statt Text zu kopieren. Bittet ein Verlag uns, eine Zusammenfassung zu ändern oder zu entfernen, prüfen wir das umgehend. Wie Sie eine Entfernung beantragen, steht in unseren [Nutzungsbedingungen](/terms-of-service#intellectual-property).' },
      ] },
      { id: 'speed', title: 'Eilmeldungen und Aktualisierungen', blocks: [
        { p: 'Entwickelt sich eine Geschichte noch, veröffentlichen wir das Bestätigte, sagen, was noch unbekannt ist, und aktualisieren bei neuen Informationen. Aktualisierte Meldungen tragen einen sichtbaren Zeitstempel. Lieber veröffentlichen wir eine kurze, genaue Zusammenfassung und erweitern sie, als eine lange, die sich als falsch erweist.' },
      ] },
      { id: 'language', title: 'Neutralität, Überschriften und Sprache', blocks: [
        { ul: [
          'Überschriften müssen die Meldung zutreffend wiedergeben. Wir nutzen kein Clickbait, keine irreführende Rahmung und keine Übertreibung.',
          'Wir verwenden neutrale, präzise Sprache und meiden wertende Begriffe, es sei denn, sie stehen in einem Zitat – dann werden sie zugeordnet.',
          'Wir geben den wichtigsten Perspektiven einer Geschichte fair Raum und werben in Nachrichtenzusammenfassungen nicht für Parteien, Kandidaten oder Anliegen.',
          'Bei Meldungen über Minderjährige, Opfer von Kriminalität oder Gewalt und drastische Inhalte sind wir besonders sorgfältig und vermeiden unnötig verstörendes Material.',
        ] },
      ] },
      { id: 'independence', title: 'Unabhängigkeit und Interessenkonflikte', blocks: [
        { p: 'Themenauswahl und Formulierungen sind nicht käuflich. Sollten wir gesponserte oder werbliche Inhalte veröffentlichen, werden sie klar gekennzeichnet, von Nachrichtenzusammenfassungen getrennt und beeinflussen nie, worüber und wie wir berichten. Wir vermeiden Interessenkonflikte und legen sie offen, wenn sie unvermeidbar sind.' },
      ] },
      { id: 'corrections', title: 'Korrekturrichtlinie', blocks: [
        { p: 'Wir machen Fehler, und wenn das passiert, korrigieren wir sie offen und schnell.' },
        { h3: 'So melden Sie einen Fehler' },
        { p: `Schreiben Sie an ${MAIL_CORR} mit dem Betreff „Correction request“, dem Link zur Seite, dem, was Ihrer Meinung nach falsch ist, und, wenn möglich, einer Quelle mit der richtigen Information.` },
        { h3: 'Wie es weitergeht' },
        { ul: [
          'Wir prüfen jede Meldung und antworten in der Regel innerhalb von 3–5 Werktagen. Schwerwiegende sachliche Fehler haben Vorrang.',
          '**Kleine Fehler** wie Tippfehler oder Formatierung werden stillschweigend korrigiert.',
          '**Sachliche Fehler** werden in der Meldung korrigiert; ein datierter Korrekturhinweis erklärt die Änderung.',
          '**Gravierende Fehler** werden deutlich sichtbar korrigiert. Lässt sich eine Meldung nicht halten, ziehen wir sie zurück und erklären warum.',
          'Fehler, die die Information unserer Leser wesentlich beeinflusst haben, löschen wir nicht stillschweigend.',
        ] },
      ] },
      { id: 'review', title: 'Überprüfung dieser Standards', blocks: [
        { p: `Diese Standards sind ein lebendiges Dokument. Wir überprüfen sie regelmäßig, wenn sich unsere Werkzeuge, Quellen oder die Bedürfnisse unserer Leser ändern, und nennen oben auf dieser Seite das Datum der letzten Aktualisierung. Vorschläge nehmen wir gerne unter ${MAIL} entgegen.` },
      ] },
    ],
  },

  fr: {
    metaTitle: 'Charte éditoriale | The Vexia',
    metaDescription: 'Comment The Vexia choisit ses sources, résume et vérifie les informations, signale l’automatisation et corrige ses erreurs.',
    eyebrow: 'Rédaction',
    title: 'Charte éditoriale',
    intro: 'Aller vite ne veut pas dire bâcler. Voici les règles que nous suivons pour sélectionner, résumer, vérifier et corriger les informations que nous partageons.',
    updated: '19 novembre 2026',
    sections: [
      { id: 'purpose', title: 'Notre mission', blocks: [
        { p: 'The Vexia existe pour offrir aux lecteurs l’essentiel de l’actualité des plus grands sites du monde, sous la forme la plus rapide, la plus claire et la plus exacte possible : d’abord un court résumé, la version longue si vous le souhaitez, et un lien vers l’article d’origine. Cette charte décrit les règles que nous nous imposons. Elle s’applique à chaque article publié, quel que soit celui ou ce qui le prépare.' },
      ] },
      { id: 'what-we-publish', title: 'Ce que nous publions : le résumé d’abord', blocks: [
        { p: 'Nous sommes un service de résumés, pas une rédaction qui produit ses propres enquêtes. Cela détermine notre façon de travailler :' },
        { ul: [
          'Chaque article repose sur le travail d’une ou plusieurs sources identifiées et nommées, que nous citons.',
          'Nous ne présentons pas comme nôtres les reportages, entretiens ou enquêtes d’autres médias.',
          'Chaque article comporte un court résumé et, si possible, une version longue, qui renvoient tous deux à la source d’origine.',
          'Nous séparons clairement l’analyse et l’opinion des résumés factuels, et les signalons lorsqu’elles apparaissent.',
        ] },
      ] },
      { id: 'sources', title: 'Comment nous choisissons nos sources', blocks: [
        { p: 'Nous ne résumons que des articles issus de sources qui répondent à ces critères :' },
        { ul: [
          '**Réputation établie :** un long historique d’informations exactes, ou un organisme officiel ou une source primaire pour les faits concernés.',
          '**Responsabilité éditoriale :** un éditeur identifié, une charte éditoriale visible et un processus public de correction.',
          '**Transparence :** des auteurs et dates clairs, et des faits attribués à des personnes, documents ou données.',
          '**Diversité :** pour les sujets majeurs ou controversés, nous croisons plusieurs sources, si possible de lignes éditoriales différentes.',
        ] },
        { p: 'Les documents primaires (déclarations officielles, décisions de justice, publications d’entreprises, jeux de données) sont préférés aux récits de seconde main. Nous cessons d’utiliser les sources qui publient régulièrement des contenus inexacts ou non assumés.' },
      ] },
      { id: 'summarization', title: 'Comment nous résumons', blocks: [
        { p: 'Chaque résumé suit la même méthode. Son but : raccourcir un article sans changer ce qu’il dit.' },
        { ol: [
          '**Sélectionner.** Repérer les informations importantes et regrouper les articles sur un même événement pour éviter les doublons.',
          '**Extraire.** Dégager les faits clés : qui, quoi, quand, où, pourquoi et comment, avec noms, chiffres, dates et lieux exacts.',
          '**Rédiger.** Écrire un résumé neutre et clair qui commence par le fait le plus important et n’ajoute rien qui ne figure dans les sources.',
          '**Vérifier.** Comparer le brouillon au texte source : chiffres, noms, citations, attributions et degré de certitude de chaque affirmation.',
          '**Citer et renvoyer.** Mentionner la source et renvoyer à l’article d’origine.',
          '**Publier et suivre.** Horodater l’article et le mettre à jour au fil des évolutions.',
        ] },
        { callout: { title: 'Règles des résumés', text: 'Un résumé n’ajoute pas de faits, ne spécule pas, n’exagère pas et ne modifie pas le degré de certitude d’une affirmation. « Présumé », « selon » ou « d’après » sont conservés lorsque la source les emploie. Les citations sont reproduites à l’identique ou clairement paraphrasées, jamais modifiées.' } },
      ] },
      { id: 'verification', title: 'Exactitude et vérification', blocks: [
        { p: 'La rapidité compte, mais une information rapide et fausse est pire qu’une information juste un peu plus tardive. Pour les affirmations importantes, nous appliquons ces principes :' },
        { ul: [
          '**Recouper :** les affirmations importantes ou surprenantes sont comparées à au moins une autre source fiable ou à un document primaire, lorsque c’est possible.',
          '**Distinguer le degré de certitude :** nous séparons ce qui est confirmé de ce qui est rapporté, affirmé, présumé ou contesté, et nous le disons.',
          '**Signaler le non-confirmé :** les informations à source unique, non vérifiées ou évolutives sont signalées comme telles, ou retenues jusqu’à en savoir plus.',
          '**Des chiffres en contexte :** les statistiques sont accompagnées de leur source, de leur date et des unités ou bases qui leur donnent du sens.',
          '**Images et vidéos :** nous ne présentons un contenu comme montrant un événement que si sa source et son contexte sont crédibles.',
        ] },
      ] },
      { id: 'automation', title: 'Recours à l’automatisation et à l’IA', blocks: [
        { p: 'Nous utilisons des outils automatisés et assistés par l’IA pour parcourir les sources, regrouper les articles liés et rédiger des résumés à la vitesse attendue par nos lecteurs. Nous tenons à ce que vous le sachiez, et à ce que vous en connaissiez les limites.' },
        { ul: [
          'Les brouillons automatisés obéissent aux mêmes règles que le reste de cette page : citation des sources, aucun fait inventé et vérification des détails clés.',
          'Les outils d’IA peuvent se tromper, par exemple en lisant mal une source ou en affirmant quelque chose avec trop de certitude. C’est pourquoi nous publions un processus de correction et renvoyons chaque article à sa source d’origine.',
          'Nous n’utilisons pas l’IA pour inventer des citations, des personnes, des sources, des images ou des événements, et ne présentons pas d’images générées par IA comme de vraies photos.',
          'Nous revoyons et améliorons régulièrement nos processus à partir des erreurs qui nous sont signalées.',
        ] },
      ] },
      { id: 'attribution', title: 'Citation des sources et droit d’auteur', blocks: [
        { p: 'Nous respectons le travail des journalistes et éditeurs sur lesquels reposent nos résumés. Nous citons nos sources, renvoyons à l’article d’origine, gardons les citations courtes et rédigeons nos résumés avec nos propres mots plutôt que de copier des textes. Si un éditeur nous demande de modifier ou de retirer un résumé, nous examinons la demande rapidement. La procédure de retrait est décrite dans nos [Conditions d’utilisation](/terms-of-service#intellectual-property).' },
      ] },
      { id: 'speed', title: 'Actualité chaude et mises à jour', blocks: [
        { p: 'Lorsqu’une information évolue, nous publions ce qui est confirmé, disons ce qui n’est pas encore connu et mettons à jour au fur et à mesure. Les articles mis à jour portent un horodatage visible. Nous préférons publier un résumé court et exact puis l’enrichir, plutôt qu’un long résumé qui s’avérerait faux.' },
      ] },
      { id: 'language', title: 'Neutralité, titres et langage', blocks: [
        { ul: [
          'Les titres doivent refléter fidèlement l’article. Pas de pièges à clics, de cadrage trompeur ni d’exagération pour attirer l’attention.',
          'Nous employons un langage neutre et précis et évitons les termes connotés, sauf dans une citation, auquel cas ils sont attribués.',
          'Nous accordons une place équitable aux principales perspectives et ne défendons ni partis, ni candidats, ni causes dans nos résumés d’actualité.',
          'Nous redoublons de prudence pour les sujets impliquant des mineurs, des victimes de crimes ou de violences et des contenus choquants, et évitons toute publication inutilement éprouvante.',
        ] },
      ] },
      { id: 'independence', title: 'Indépendance et conflits d’intérêts', blocks: [
        { p: 'Le choix des sujets et leur formulation ne sont pas à vendre. Si nous publions un jour un contenu sponsorisé ou promotionnel, il sera clairement signalé, séparé des résumés d’actualité et n’influencera jamais ce que nous couvrons ni la manière dont nous le décrivons. Nous évitons les conflits d’intérêts et les signalons lorsqu’ils sont inévitables.' },
      ] },
      { id: 'corrections', title: 'Politique de correction', blocks: [
        { p: 'Il nous arrive de nous tromper ; nous corrigeons alors ouvertement et rapidement.' },
        { h3: 'Signaler une erreur' },
        { p: `Écrivez à ${MAIL_CORR} avec l’objet « Correction request », le lien de la page, ce qui vous semble erroné et, si possible, une source présentant l’information exacte.` },
        { h3: 'La suite' },
        { ul: [
          'Nous examinons chaque signalement et nous efforçons de répondre sous 3 à 5 jours ouvrés. Les erreurs factuelles graves sont prioritaires.',
          'Les **erreurs mineures** (coquilles, mise en forme) sont corrigées discrètement.',
          'Les **erreurs factuelles** sont corrigées dans l’article, avec une note datée expliquant la modification.',
          'Les **erreurs importantes** sont corrigées de manière visible. Si un article ne peut être étayé, nous le retirons en expliquant pourquoi.',
          'Nous ne supprimons pas discrètement les erreurs qui ont sensiblement influencé l’information donnée aux lecteurs.',
        ] },
      ] },
      { id: 'review', title: 'Révision de cette charte', blocks: [
        { p: `Cette charte évolue. Nous la revoyons régulièrement en fonction de nos outils, de nos sources et des besoins de nos lecteurs, et indiquons la date de dernière mise à jour en haut de cette page. Vos suggestions sont les bienvenues à ${MAIL}.` },
      ] },
    ],
  },

  es: {
    metaTitle: 'Normas editoriales | The Vexia',
    metaDescription: 'Cómo The Vexia elige sus fuentes, resume y verifica las noticias, informa del uso de automatización y corrige errores.',
    eyebrow: 'Editorial',
    title: 'Normas editoriales',
    intro: 'Rápido no tiene por qué significar descuidado. Estas son las reglas que seguimos para seleccionar, resumir, verificar y corregir las noticias que compartimos contigo.',
    updated: '19 de noviembre de 2026',
    sections: [
      { id: 'purpose', title: 'Nuestro propósito', blocks: [
        { p: 'The Vexia existe para ofrecer a los lectores las noticias más importantes de los principales sitios del mundo de la forma más rápida, clara y precisa posible: primero un resumen breve, la versión larga si la quieres y un enlace a la información original. Estas normas describen las reglas que nos imponemos y se aplican a cada noticia que publicamos, quien o lo que la prepare.' },
      ] },
      { id: 'what-we-publish', title: 'Qué publicamos: primero el resumen', blocks: [
        { p: 'Somos un servicio de resúmenes, no una redacción que produce información propia. Eso define cómo trabajamos:' },
        { ul: [
          'Cada noticia se basa en la información de una o más fuentes identificables y con nombre, a las que citamos.',
          'No presentamos como propios los reportajes, entrevistas o investigaciones de otros medios.',
          'Cada noticia incluye un resumen breve y, cuando es posible, una versión más larga; ambos enlazan a la fuente original.',
          'Separamos claramente el análisis y la opinión de los resúmenes factuales, y los señalamos cuando aparecen.',
        ] },
      ] },
      { id: 'sources', title: 'Cómo elegimos las fuentes', blocks: [
        { p: 'Solo resumimos noticias de fuentes que cumplen estos criterios:' },
        { ul: [
          '**Reputación consolidada:** una trayectoria larga de información precisa, o ser un organismo oficial o fuente primaria de los hechos.',
          '**Responsabilidad editorial:** un editor identificado, normas editoriales visibles y un proceso público de corrección.',
          '**Transparencia:** autoría y fechas claras, y hechos atribuidos a personas, documentos o datos.',
          '**Diversidad:** en noticias importantes o polémicas recurrimos a más de una fuente y, si es posible, a fuentes con distintas líneas editoriales.',
        ] },
        { p: 'Preferimos los documentos primarios, como declaraciones oficiales, resoluciones judiciales, comunicaciones de empresas y conjuntos de datos, a los relatos de segunda mano. Dejamos de usar las fuentes que publican repetidamente información inexacta o sin responsables.' },
      ] },
      { id: 'summarization', title: 'Cómo resumimos', blocks: [
        { p: 'Todos los resúmenes siguen el mismo proceso. Su objetivo es acortar una noticia sin cambiar lo que dice.' },
        { ol: [
          '**Seleccionar.** Identificar las noticias relevantes y agrupar las informaciones sobre un mismo hecho para no publicar duplicados.',
          '**Extraer.** Obtener los hechos clave: quién, qué, cuándo, dónde, por qué y cómo, con nombres, cifras, fechas y lugares exactos.',
          '**Redactar.** Escribir un resumen neutral y sencillo que empiece por el hecho más importante y no añada nada que no esté en las fuentes.',
          '**Comprobar.** Comparar el borrador con el texto de origen: cifras, nombres, citas, atribuciones y el grado de certeza de cada afirmación.',
          '**Citar y enlazar.** Mencionar la fuente y enlazar a la información original.',
          '**Publicar y seguir.** Añadir fecha y hora a la noticia y actualizarla cuando cambie la situación.',
        ] },
        { callout: { title: 'Reglas de los resúmenes', text: 'Los resúmenes no añaden hechos, no especulan, no exageran ni cambian el grado de certeza de una afirmación. Expresiones como «presuntamente», «según informes» o «según» se mantienen cuando la fuente las usa. Las citas se reproducen literalmente o se parafrasean con claridad, nunca se alteran.' } },
      ] },
      { id: 'verification', title: 'Precisión y verificación', blocks: [
        { p: 'La rapidez importa, pero una noticia rápida y errónea es peor que una correcta publicada un poco después. Ante afirmaciones relevantes aplicamos estos principios:' },
        { ul: [
          '**Contraste:** las afirmaciones importantes o sorprendentes se comparan, cuando es posible, con al menos otra fuente fiable o con un documento primario.',
          '**Distinguir la certeza:** separamos lo confirmado de lo informado, afirmado, presunto o discutido, y lo decimos.',
          '**Señalar lo no confirmado:** la información de una sola fuente, no verificada o cambiante se indica como tal o se retiene hasta saber más.',
          '**Cifras con contexto:** las estadísticas se acompañan de su fuente, la fecha y las unidades o bases que les dan sentido.',
          '**Imágenes y vídeo:** no presentamos material como si mostrara un hecho salvo que su origen y contexto sean creíbles.',
        ] },
      ] },
      { id: 'automation', title: 'Uso de automatización e IA', blocks: [
        { p: 'Usamos herramientas automatizadas y con apoyo de IA para revisar fuentes, agrupar informaciones relacionadas y redactar resúmenes a la velocidad que esperan nuestros lectores. Queremos que lo sepas y que conozcas sus límites.' },
        { ul: [
          'La redacción automatizada está sujeta a las mismas reglas que el resto de esta página: citar fuentes, no inventar hechos y verificar los detalles clave.',
          'Las herramientas de IA pueden equivocarse, por ejemplo al leer mal una fuente o al afirmar algo con más certeza de la debida. Por eso publicamos un proceso de corrección y cada noticia enlaza a su fuente original.',
          'No usamos IA para inventar citas, personas, fuentes, imágenes o hechos, ni presentamos imágenes generadas por IA como fotografías reales.',
          'Revisamos y mejoramos nuestros procesos de forma periódica a partir de los errores que se nos comunican.',
        ] },
      ] },
      { id: 'attribution', title: 'Atribución y derechos de autor', blocks: [
        { p: 'Respetamos el trabajo de los periodistas y editores en cuya información se basan nuestros resúmenes. Citamos nuestras fuentes, enlazamos al artículo original, mantenemos breves las citas y redactamos los resúmenes con nuestras propias palabras en lugar de copiar textos. Si un editor nos pide modificar o retirar un resumen, revisaremos la solicitud con rapidez. Consulta nuestros [Términos del servicio](/terms-of-service#intellectual-property) para saber cómo solicitar la retirada de contenido.' },
      ] },
      { id: 'speed', title: 'Última hora y actualizaciones', blocks: [
        { p: 'Cuando una noticia está en desarrollo, publicamos lo confirmado, indicamos lo que aún se desconoce y actualizamos a medida que llega nueva información. Las noticias actualizadas muestran la hora de actualización. Preferimos publicar un resumen breve y preciso y ampliarlo, antes que uno largo que resulte erróneo.' },
      ] },
      { id: 'language', title: 'Neutralidad, titulares y lenguaje', blocks: [
        { ul: [
          'Los titulares deben reflejar con precisión la noticia. No usamos ciberanzuelos, enfoques engañosos ni exageraciones para captar la atención.',
          'Usamos un lenguaje neutral y preciso y evitamos términos cargados, salvo en citas, en cuyo caso se atribuyen.',
          'Procuramos dar un peso justo a las principales perspectivas y no defendemos partidos, candidatos ni causas en los resúmenes informativos.',
          'Tenemos especial cuidado con las noticias que afectan a menores, víctimas de delitos o violencia y contenidos explícitos, y evitamos publicar material innecesariamente perturbador.',
        ] },
      ] },
      { id: 'independence', title: 'Independencia y conflictos de interés', blocks: [
        { p: 'La selección de noticias y su redacción no están en venta. Si alguna vez publicamos contenido patrocinado o promocional, se señalará claramente, se mantendrá separado de los resúmenes informativos y nunca influirá en lo que cubrimos ni en cómo lo contamos. Procuramos evitar los conflictos de interés y declararlos cuando no puedan evitarse.' },
      ] },
      { id: 'corrections', title: 'Política de correcciones', blocks: [
        { p: 'Cometemos errores y, cuando ocurre, los corregimos de forma abierta y rápida.' },
        { h3: 'Cómo informar de un error' },
        { p: `Escribe a ${MAIL_CORR} con el asunto «Correction request», el enlace a la página, lo que crees que es incorrecto y, si es posible, una fuente con la información correcta.` },
        { h3: 'Qué ocurre después' },
        { ul: [
          'Revisamos cada aviso e intentamos responder en un plazo de 3 a 5 días hábiles. Los errores factuales graves tienen prioridad.',
          'Los **errores menores**, como erratas o problemas de formato, se corrigen sin aviso.',
          'Los **errores factuales** se corrigen en la noticia y una nota de corrección fechada explica qué cambió.',
          'Los **errores importantes** se corrigen de forma visible. Si una noticia no puede sostenerse, la retiramos y explicamos el motivo.',
          'No eliminamos en silencio los errores que hayan influido de forma significativa en lo que se contó a los lectores.',
        ] },
      ] },
      { id: 'review', title: 'Revisión de estas normas', blocks: [
        { p: `Estas normas son un documento vivo. Las revisamos con regularidad a medida que cambian nuestras herramientas, nuestras fuentes y las necesidades de nuestros lectores, y publicamos la fecha de la última actualización al inicio de esta página. Las sugerencias son bienvenidas en ${MAIL}.` },
      ] },
    ],
  },

  pt: {
    metaTitle: 'Normas editoriais | The Vexia',
    metaDescription: 'Como a The Vexia escolhe fontes, resume e verifica notícias, informa o uso de automação e corrige erros.',
    eyebrow: 'Editorial',
    title: 'Normas editoriais',
    intro: 'Ser rápido não significa ser descuidado. Estas são as regras que seguimos para selecionar, resumir, verificar e corrigir as notícias que compartilhamos com você.',
    updated: '19 de novembro de 2026',
    sections: [
      { id: 'purpose', title: 'Nosso propósito', blocks: [
        { p: 'A The Vexia existe para levar aos leitores as notícias mais importantes dos principais sites do mundo da forma mais rápida, clara e precisa possível: primeiro um resumo curto, a versão longa se você quiser e um link para a reportagem original. Estas normas descrevem as regras que seguimos e valem para toda notícia publicada, quem ou o que a prepare.' },
      ] },
      { id: 'what-we-publish', title: 'O que publicamos: o resumo primeiro', blocks: [
        { p: 'Somos um serviço de resumos, não uma redação que produz reportagens próprias. Isso define como trabalhamos:' },
        { ul: [
          'Toda notícia se baseia em reportagens de uma ou mais fontes identificáveis e nomeadas, às quais damos crédito.',
          'Não apresentamos como nossas as reportagens, entrevistas ou investigações de outros veículos.',
          'Cada notícia traz um resumo curto e, quando disponível, uma versão mais longa; ambos apontam para a fonte original.',
          'Separamos claramente análise e opinião dos resumos factuais, e as identificamos quando aparecem.',
        ] },
      ] },
      { id: 'sources', title: 'Como escolhemos as fontes', blocks: [
        { p: 'Só resumimos notícias de fontes que atendem a estes critérios:' },
        { ul: [
          '**Reputação consolidada:** um longo histórico de jornalismo preciso, ou ser órgão oficial ou fonte primária dos fatos em questão.',
          '**Responsabilidade editorial:** um editor identificado, normas editoriais visíveis e um processo público de correções.',
          '**Transparência:** autoria e datas claras, com fatos atribuídos a pessoas, documentos ou dados.',
          '**Diversidade:** em notícias importantes ou polêmicas, usamos mais de uma fonte e, quando possível, fontes com linhas editoriais diferentes.',
        ] },
        { p: 'Documentos primários, como comunicados oficiais, autos judiciais, comunicados de empresas e bases de dados, têm preferência sobre relatos de segunda mão. Deixamos de usar fontes que publicam repetidamente material impreciso ou sem responsáveis.' },
      ] },
      { id: 'summarization', title: 'Como resumimos', blocks: [
        { p: 'Todo resumo segue o mesmo fluxo. O objetivo é encurtar a notícia sem mudar o que ela diz.' },
        { ol: [
          '**Selecionar.** Identificar as notícias relevantes e agrupar as reportagens sobre o mesmo fato para não publicar duplicatas.',
          '**Extrair.** Levantar os fatos principais: quem, o quê, quando, onde, por quê e como, com nomes, números, datas e lugares exatos.',
          '**Redigir.** Escrever um resumo neutro e simples, que comece pelo fato mais importante e não acrescente nada que não esteja nas fontes.',
          '**Conferir.** Comparar o rascunho com o texto da fonte: números, nomes, citações, atribuições e o grau de certeza de cada afirmação.',
          '**Creditar e apontar.** Citar a fonte e incluir o link para a reportagem original.',
          '**Publicar e acompanhar.** Registrar data e hora e atualizar a notícia conforme a situação muda.',
        ] },
        { callout: { title: 'Regras dos resumos', text: 'Os resumos não acrescentam fatos, não especulam, não exageram e não mudam o grau de certeza de uma afirmação. Termos como “suposto”, “segundo relatos” e “de acordo com” são mantidos quando a fonte os usa. Citações são reproduzidas literalmente ou parafraseadas com clareza, nunca alteradas.' } },
      ] },
      { id: 'verification', title: 'Precisão e verificação', blocks: [
        { p: 'A velocidade importa, mas uma notícia rápida e errada é pior do que uma correta um pouco depois. Em afirmações relevantes, aplicamos estes princípios:' },
        { ul: [
          '**Checagem cruzada:** afirmações importantes ou surpreendentes são comparadas com pelo menos mais uma fonte confiável ou um documento primário, quando disponível.',
          '**Distinguir a certeza:** separamos o que está confirmado do que é relatado, alegado, suposto ou contestado, e deixamos isso claro.',
          '**Sinalizar o não confirmado:** informações de fonte única, não verificadas ou que mudam rápido são identificadas como tal ou aguardam mais apuração.',
          '**Números com contexto:** estatísticas vêm acompanhadas de fonte, data e das unidades ou bases que lhes dão sentido.',
          '**Imagens e vídeos:** só apresentamos um material como registro de um fato se sua origem e contexto forem confiáveis.',
        ] },
      ] },
      { id: 'automation', title: 'Uso de automação e IA', blocks: [
        { p: 'Usamos ferramentas automatizadas e com apoio de IA para varrer fontes, agrupar reportagens relacionadas e redigir resumos na velocidade que nossos leitores esperam. Queremos que você saiba disso e conheça os limites.' },
        { ul: [
          'A redação automatizada segue as mesmas regras do restante desta página: crédito às fontes, nenhum fato inventado e verificação dos detalhes principais.',
          'Ferramentas de IA podem errar, por exemplo ao ler mal uma fonte ou afirmar algo com mais certeza do que deveriam. Por isso publicamos um processo de correções e toda notícia aponta para a fonte original.',
          'Não usamos IA para inventar citações, pessoas, fontes, imagens ou fatos, e não apresentamos imagens geradas por IA como fotografias reais.',
          'Revisamos e melhoramos nossos processos regularmente com base nos erros que nos são relatados.',
        ] },
      ] },
      { id: 'attribution', title: 'Crédito e direitos autorais', blocks: [
        { p: 'Respeitamos o trabalho dos jornalistas e veículos em cujas reportagens nossos resumos se baseiam. Damos crédito às fontes, incluímos o link para o artigo original, mantemos as citações curtas e escrevemos os resumos com nossas próprias palavras, sem copiar textos. Se um veículo pedir para alterarmos ou removermos um resumo, analisaremos o pedido rapidamente. Veja nossos [Termos de serviço](/terms-of-service#intellectual-property) para saber como pedir a remoção de conteúdo.' },
      ] },
      { id: 'speed', title: 'Notícias urgentes e atualizações', blocks: [
        { p: 'Quando uma notícia ainda está se desenvolvendo, publicamos o que está confirmado, dizemos o que ainda não se sabe e atualizamos à medida que surgem novas informações. Notícias atualizadas exibem data e hora visíveis. Preferimos publicar um resumo curto e preciso e ampliá-lo depois a publicar um longo que se revele errado.' },
      ] },
      { id: 'language', title: 'Neutralidade, títulos e linguagem', blocks: [
        { ul: [
          'Os títulos devem refletir a notícia com precisão. Não usamos caça-cliques, enquadramentos enganosos ou exageros para chamar atenção.',
          'Usamos linguagem neutra e precisa e evitamos termos carregados, salvo em citações, quando são atribuídos.',
          'Buscamos dar peso justo às principais perspectivas e não defendemos partidos, candidatos ou causas nos resumos noticiosos.',
          'Temos cuidado redobrado com notícias que envolvem menores, vítimas de crimes ou violência e conteúdo explícito, e evitamos publicar material desnecessariamente perturbador.',
        ] },
      ] },
      { id: 'independence', title: 'Independência e conflitos de interesse', blocks: [
        { p: 'A escolha das notícias e a forma de contá-las não estão à venda. Se publicarmos conteúdo patrocinado ou promocional, ele será claramente identificado, mantido separado dos resumos noticiosos e nunca influenciará o que cobrimos ou como descrevemos. Procuramos evitar conflitos de interesse e declará-los quando não puderem ser evitados.' },
      ] },
      { id: 'corrections', title: 'Política de correções', blocks: [
        { p: 'Erramos e, quando isso acontece, corrigimos de forma aberta e rápida.' },
        { h3: 'Como relatar um erro' },
        { p: `Escreva para ${MAIL_CORR} com o assunto “Correction request”, o link da página, o que você acredita estar errado e, se possível, uma fonte com a informação correta.` },
        { h3: 'O que acontece depois' },
        { ul: [
          'Analisamos cada aviso e procuramos responder em 3 a 5 dias úteis. Erros factuais graves têm prioridade.',
          '**Erros menores**, como digitação e formatação, são corrigidos discretamente.',
          '**Erros factuais** são corrigidos na notícia, com uma nota de correção datada explicando o que mudou.',
          '**Erros graves** são corrigidos de forma visível. Se uma notícia não puder ser sustentada, nós a retiramos e explicamos o motivo.',
          'Não apagamos silenciosamente erros que tenham afetado de forma relevante o que foi informado aos leitores.',
        ] },
      ] },
      { id: 'review', title: 'Revisão destas normas', blocks: [
        { p: `Estas normas são um documento vivo. Nós as revisamos regularmente conforme mudam nossas ferramentas, nossas fontes e as necessidades dos leitores, e informamos a data da última atualização no topo desta página. Sugestões são bem-vindas pelo ${MAIL}.` },
      ] },
    ],
  },

  ar: {
    metaTitle: 'المعايير التحريرية | The Vexia',
    metaDescription: 'كيف تختار The Vexia مصادرها وتلخص الأخبار وتتحقق منها وتفصح عن استخدام الأتمتة وتصحح الأخطاء.',
    eyebrow: 'التحرير',
    title: 'المعايير التحريرية',
    intro: 'السرعة لا تعني الإهمال. هذه هي القواعد التي نتبعها لاختيار الأخبار التي نشاركها معك وتلخيصها والتحقق منها وتصحيحها.',
    updated: '19 نوفمبر 2026',
    sections: [
      { id: 'purpose', title: 'غايتنا', blocks: [
        { p: 'وُجدت The Vexia لتقدم للقراء أهم الأخبار من أبرز المواقع في العالم بأسرع وأوضح وأدق صورة ممكنة: ملخص قصير أولًا، ثم النسخة الطويلة إن رغبت، ورابط إلى التقرير الأصلي. تصف هذه المعايير القواعد التي نلتزم بها، وتنطبق على كل خبر ننشره أيًّا كان من يعدّه أو ما يعدّه.' },
      ] },
      { id: 'what-we-publish', title: 'ما ننشره: الملخص أولًا', blocks: [
        { p: 'نحن خدمة تلخيص ولسنا غرفة أخبار تنتج تقاريرها الخاصة، وهذا يحدد طريقة عملنا:' },
        { ul: [
          'يستند كل خبر إلى تقارير مصدر أو أكثر معروف ومسمى، ونذكره بوضوح.',
          'لا نقدم التقارير أو المقابلات أو التحقيقات الأصلية لوسائل إعلام أخرى على أنها من إنتاجنا.',
          'يتضمن كل خبر ملخصًا قصيرًا ونسخة أطول عند توفرها، ويرتبط كلاهما بالمصدر الأصلي.',
          'نفصل التحليل والرأي بوضوح عن الملخصات الإخبارية، ونشير إليهما عند ظهورهما.',
        ] },
      ] },
      { id: 'sources', title: 'كيف نختار المصادر', blocks: [
        { p: 'لا نلخص إلا أخبارًا من مصادر تستوفي هذه المعايير:' },
        { ul: [
          '**سمعة راسخة:** سجل طويل من التغطية الدقيقة، أو أن يكون جهة رسمية أو مصدرًا أوليًا للوقائع المعنية.',
          '**مسؤولية تحريرية:** ناشر معروف، ومعايير تحريرية معلنة، وآلية علنية للتصحيح.',
          '**الشفافية:** وضوح الكاتب والتاريخ، ونسبة الوقائع إلى أشخاص أو وثائق أو بيانات.',
          '**التنوع:** في الأخبار الكبرى أو الخلافية نعتمد على أكثر من مصدر، ومصادر بتوجهات تحريرية مختلفة قدر الإمكان.',
        ] },
        { p: 'نفضّل الوثائق الأولية، مثل البيانات الرسمية وملفات المحاكم وإفصاحات الشركات ومجموعات البيانات، على الروايات غير المباشرة. ونتوقف عن استخدام المصادر التي تنشر مرارًا موادّ غير دقيقة أو غير مسؤولة.' },
      ] },
      { id: 'summarization', title: 'كيف نلخص', blocks: [
        { p: 'يتبع كل ملخص سير العمل نفسه، وغايته اختصار الخبر دون تغيير مضمونه.' },
        { ol: [
          '**الاختيار.** تحديد الأخبار المهمة وتجميع التقارير المتعلقة بالحدث نفسه حتى لا ننشر تكرارًا.',
          '**الاستخراج.** استخلاص الوقائع الأساسية: من، وماذا، ومتى، وأين، ولماذا، وكيف، مع الأسماء والأرقام والتواريخ والأماكن بدقة.',
          '**الصياغة.** كتابة ملخص محايد وبسيط يبدأ بأهم واقعة ولا يضيف أي ادعاء غير موجود في المصادر.',
          '**المراجعة.** مقارنة المسودة بنص المصدر: الأرقام والأسماء والاقتباسات والإسناد ودرجة اليقين في كل ادعاء.',
          '**الإسناد والربط.** ذكر المصدر ووضع رابط التقرير الأصلي.',
          '**النشر والمتابعة.** إضافة توقيت للخبر وتحديثه مع تطور الأحداث.',
        ] },
        { callout: { title: 'قواعد الملخصات', text: 'لا تضيف الملخصات وقائع، ولا تتكهن، ولا تبالغ، ولا تغيّر درجة اليقين في أي ادعاء. وتبقى عبارات مثل «يُزعم» و«بحسب التقارير» و«وفقًا لـ» إذا استخدمها المصدر. وتُنقل الاقتباسات حرفيًا أو تُعاد صياغتها بوضوح، ولا تُحرَّف أبدًا.' } },
      ] },
      { id: 'verification', title: 'الدقة والتحقق', blocks: [
        { p: 'السرعة مهمة، لكن الخبر السريع الخاطئ أسوأ من الخبر الصحيح المتأخر قليلًا. وفي الادعاءات المهمة نطبق هذه المبادئ:' },
        { ul: [
          '**التحقق المتقاطع:** تُقارن الادعاءات المهمة أو المفاجئة بمصدر موثوق إضافي على الأقل أو بوثيقة أولية عند توفرها.',
          '**التمييز بين درجات اليقين:** نفصل بين ما هو مؤكد وما هو منقول أو مُدّعى أو مزعوم أو متنازع عليه، ونوضح ذلك.',
          '**الإشارة إلى غير المؤكد:** المعلومات أحادية المصدر أو غير المتحقق منها أو سريعة التغير تُوسم بذلك أو تُؤجل حتى تتضح.',
          '**الأرقام في سياقها:** تُرفق الإحصاءات بمصدرها وتاريخها والوحدات أو الأسس التي تمنحها معنى.',
          '**الصور والفيديو:** لا نقدم مادة على أنها توثق حدثًا ما لم يكن مصدرها وسياقها موثوقين.',
        ] },
      ] },
      { id: 'automation', title: 'استخدام الأتمتة والذكاء الاصطناعي', blocks: [
        { p: 'نستخدم أدوات آلية وأدوات مدعومة بالذكاء الاصطناعي لمسح المصادر وتجميع التقارير المترابطة وصياغة الملخصات بالسرعة التي يتوقعها قراؤنا. ونريدك أن تعرف ذلك وأن تعرف حدوده.' },
        { ul: [
          'تخضع الصياغة الآلية للقواعد نفسها الواردة في هذه الصفحة: الإسناد، وعدم اختلاق الوقائع، والتحقق من التفاصيل الأساسية.',
          'قد تخطئ أدوات الذكاء الاصطناعي، كأن تسيء قراءة مصدر أو تعرض أمرًا بيقين أكبر مما يستحق. لذلك ننشر آلية للتصحيح ونربط كل خبر بمصدره الأصلي.',
          'لا نستخدم الذكاء الاصطناعي لاختلاق اقتباسات أو أشخاص أو مصادر أو صور أو أحداث، ولا نقدم الصور المولّدة بالذكاء الاصطناعي على أنها صور حقيقية.',
          'نراجع عملياتنا ونحسنها بانتظام بناءً على الأخطاء التي تُبلَّغ إلينا.',
        ] },
      ] },
      { id: 'attribution', title: 'الإسناد وحقوق النشر', blocks: [
        { p: 'نحترم عمل الصحفيين والناشرين الذين تستند ملخصاتنا إلى تقاريرهم. نذكر مصادرنا، ونضع رابط المقال الأصلي، ونُبقي الاقتباسات قصيرة، ونكتب الملخصات بكلماتنا بدل نسخ النصوص. وإذا طلب ناشر تعديل ملخص أو حذفه فسنراجع الطلب سريعًا. راجع [شروط الخدمة](/terms-of-service#intellectual-property) لمعرفة كيفية تقديم طلب إزالة محتوى.' },
      ] },
      { id: 'speed', title: 'الأخبار العاجلة والتحديثات', blocks: [
        { p: 'عندما يكون الخبر في طور التطور، ننشر ما هو مؤكد، ونوضح ما لم يُعرف بعد، ونحدّث الخبر كلما وصلت معلومات جديدة. وتحمل الأخبار المحدّثة توقيتًا ظاهرًا. ونفضّل نشر ملخص قصير ودقيق ثم توسيعه على نشر ملخص طويل يتضح أنه خاطئ.' },
      ] },
      { id: 'language', title: 'الحياد والعناوين واللغة', blocks: [
        { ul: [
          'يجب أن تعكس العناوين الخبر بدقة. لا نستخدم عناوين مضللة أو إثارة مفتعلة أو مبالغة لجذب الانتباه.',
          'نستخدم لغة محايدة ودقيقة ونتجنب الألفاظ المشحونة، إلا إذا وردت في اقتباس فننسبها لقائلها.',
          'نسعى لإعطاء وزن عادل لوجهات النظر الرئيسية، ولا ندعم أحزابًا أو مرشحين أو قضايا في الملخصات الإخبارية.',
          'نتوخى حذرًا إضافيًا في الأخبار المتعلقة بالقاصرين وضحايا الجرائم أو العنف والمحتوى الصادم، ونتجنب نشر ما يثير الانزعاج دون داعٍ.',
        ] },
      ] },
      { id: 'independence', title: 'الاستقلالية وتضارب المصالح', blocks: [
        { p: 'اختيار الأخبار وصياغتها ليسا للبيع. وإذا نشرنا يومًا محتوى مدعومًا أو ترويجيًا فسيُوسم بوضوح ويُفصل عن الملخصات الإخبارية، ولن يؤثر أبدًا فيما نغطيه أو في طريقة عرضه. ونسعى لتجنب تضارب المصالح والإفصاح عنه عندما يتعذر تجنبه.' },
      ] },
      { id: 'corrections', title: 'سياسة التصحيح', blocks: [
        { p: 'نخطئ أحيانًا، وعندما يحدث ذلك نصحح الخطأ بشفافية وسرعة.' },
        { h3: 'كيف تبلّغ عن خطأ' },
        { p: `راسلنا على ${MAIL_CORR} بعنوان «Correction request» مع رابط الصفحة وما تعتقد أنه خاطئ، ومصدر يبيّن المعلومة الصحيحة إن أمكن.` },
        { h3: 'ماذا يحدث بعد ذلك' },
        { ul: [
          'نراجع كل بلاغ ونسعى للرد خلال 3 إلى 5 أيام عمل، مع إعطاء الأولوية للأخطاء الواقعية الجسيمة.',
          '**الأخطاء البسيطة** مثل الأخطاء الطباعية والتنسيق تُصحح دون إشعار.',
          '**الأخطاء الواقعية** تُصحح في الخبر مع ملاحظة تصحيح مؤرخة توضح ما تغيّر.',
          '**الأخطاء الجوهرية** تُصحح بشكل ظاهر. وإذا تعذّر دعم الخبر نسحبه ونوضح السبب.',
          'لا نحذف بصمت الأخطاء التي أثرت تأثيرًا جوهريًا فيما نُقل إلى القراء.',
        ] },
      ] },
      { id: 'review', title: 'مراجعة هذه المعايير', blocks: [
        { p: `هذه المعايير وثيقة حية. نراجعها بانتظام مع تغير أدواتنا ومصادرنا واحتياجات قرائنا، وننشر تاريخ آخر تحديث أعلى هذه الصفحة. ونرحب باقتراحاتكم على ${MAIL}.` },
      ] },
    ],
  },
};

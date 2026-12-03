// Privacy Policy içeriği (7 dil). Sayfa: app/[lang]/privacy-policy/page.tsx
import type { Locale } from '@/app/_components/i18n';
import type { LegalDoc } from './render';

const MAIL = '[info@thevexia.com](mailto:info@thevexia.com)';
const MAIL_REQ = '[info@thevexia.com](mailto:info@thevexia.com?subject=Privacy%20request)';

export const PRIVACY: Record<Locale, LegalDoc> = {
  en: {
    metaTitle: 'Privacy Policy | The Vexia',
    metaDescription: 'How The Vexia collects, uses and protects your personal data, and the rights you have over it.',
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro: 'We collect as little personal data as we can, we explain clearly what we do with it, and we give you control over it.',
    updated: 'November 19, 2026',
    sections: [
      { id: 'scope', title: 'Who we are and what this policy covers', blocks: [
        { p: 'The Vexia (“we”, “us”, “our”) operates thevexia.com, a news summary service that brings together the most important stories from leading news outlets around the world and offers readers a short summary with the option to read the longer version.' },
        { p: 'This Privacy Policy explains what personal data we collect when you visit our website, how we use it, who we share it with and what choices you have. It applies to thevexia.com and its sub-pages. It does not apply to external websites that we link to, such as the original publishers of the stories we summarize or our social media profiles.' },
        { p: `For data protection purposes, The Vexia acts as the data controller. You can reach us at any time at ${MAIL}.` },
      ] },
      { id: 'data-we-collect', title: 'Information we collect', blocks: [
        { p: 'We keep data collection to what is needed to run and improve the service. Depending on how you use the site, we may collect:' },
        { h3: 'Information you give us' },
        { ul: [
          '**Account details:** if you sign in or create an account, your name, email address and the credentials needed to secure the account.',
          '**Messages:** the content of emails or forms you send us, including correction requests, press enquiries and privacy requests.',
          '**Search queries:** the terms you type into the site search so that we can show you results.',
        ] },
        { h3: 'Information collected automatically' },
        { ul: [
          '**Device and connection data:** IP address, browser type and version, operating system, language and approximate location derived from the IP address.',
          '**Usage data:** pages and stories viewed, referring page, time spent, scroll and click interactions, and error logs.',
          '**Preferences:** settings you choose on the site, such as light or dark mode, your language and your cookie choices.',
        ] },
        { h3: 'Information from third parties' },
        { p: 'If you use embedded third-party features, for example a YouTube video in our Shorts player, that provider may collect data directly from your browser under its own privacy policy.' },
      ] },
      { id: 'how-we-use', title: 'How we use your information', blocks: [
        { ul: [
          'To deliver the website, load stories and videos, and keep your preferences such as dark mode and language.',
          'To operate sign-in, secure accounts and prevent fraud, abuse and unauthorized access.',
          'To understand which stories and features are useful so that we can improve speed, accuracy and design.',
          'To answer your messages, handle correction requests and process privacy requests.',
          'To send service-related messages and, only where you have agreed, newsletters or updates.',
          'To comply with legal obligations and to establish, exercise or defend legal claims.',
        ] },
        { p: 'We do not sell your personal data, and we do not use it to make decisions that have legal effects on you.' },
      ] },
      { id: 'legal-bases', title: 'Legal bases for processing', blocks: [
        { p: 'Where the EU/UK General Data Protection Regulation (GDPR) or the Turkish Personal Data Protection Law No. 6698 (KVKK) applies, we process personal data on one or more of the following bases:' },
        { ul: [
          '**Consent**, for example for non-essential cookies and newsletters. You can withdraw consent at any time.',
          '**Contract**, when processing is needed to provide an account or a feature you asked for.',
          '**Legitimate interests**, such as securing the site, measuring performance and improving the service, balanced against your rights.',
          '**Legal obligation**, where the law requires us to keep or disclose information.',
        ] },
      ] },
      { id: 'cookies', title: 'Cookies and similar technologies', blocks: [
        { p: 'We use cookies and similar technologies such as local storage to keep the site working, remember your choices and measure how the site is used. You can review and change your choices at any time on the [Cookie Preferences](/cookie-preferences) page.' },
      ] },
      { id: 'sharing', title: 'Who we share information with', blocks: [
        { p: 'We share personal data only when it is necessary and only with:' },
        { ul: [
          '**Service providers** that help us operate the site, such as hosting, content delivery, security, analytics and email delivery. They may process data only on our instructions.',
          '**Embedded content providers**, such as YouTube, when you load or play their content on our pages.',
          '**Authorities and advisers**, where required by law, court order or to protect our rights, users or the public.',
          '**A successor**, if The Vexia is involved in a merger, acquisition or restructuring, in which case this policy continues to apply to your data.',
        ] },
        { callout: { title: 'External links', text: 'Our summaries link to the original reporting on other websites. When you leave thevexia.com, the privacy policy of that site applies, not this one.' } },
      ] },
      { id: 'retention', title: 'How long we keep data', blocks: [
        { p: 'We keep personal data only for as long as needed for the purposes described above. As a general rule, server logs are kept for a short period for security and debugging, account data is kept while your account is active, and messages you send us are kept for as long as needed to handle your request and meet legal requirements. When data is no longer needed, we delete or anonymize it.' },
      ] },
      { id: 'transfers', title: 'International transfers', blocks: [
        { p: 'Our service providers may process data in countries other than your own. Where personal data is transferred outside the European Economic Area, the UK or Türkiye, we rely on appropriate safeguards such as adequacy decisions or standard contractual clauses, as required by applicable law.' },
      ] },
      { id: 'security', title: 'Security', blocks: [
        { p: 'We use technical and organizational measures designed to protect personal data, including encrypted connections (HTTPS), access controls and the principle of least privilege. No system is completely secure, so we cannot guarantee absolute security. If a breach affects your rights, we will notify you and the relevant authority as required by law.' },
      ] },
      { id: 'your-rights', title: 'Your rights', blocks: [
        { p: 'Depending on where you live, you may have the right to:' },
        { ul: [
          'Ask whether we process your data and request a copy of it.',
          'Have inaccurate or incomplete data corrected.',
          'Ask us to delete your data or restrict how we use it.',
          'Object to processing that is based on legitimate interests, including for direct marketing.',
          'Receive your data in a portable, machine-readable format.',
          'Withdraw consent at any time, without affecting processing that took place before withdrawal.',
          'Lodge a complaint with your data protection authority, such as the Turkish Personal Data Protection Authority (KVKK) or your local EU/UK supervisory authority.',
        ] },
        { p: `To exercise any of these rights, email ${MAIL_REQ} with the subject “Privacy request”. We may need to verify your identity first, and we aim to respond within 30 days.` },
      ] },
      { id: 'children', title: 'Children’s privacy', blocks: [
        { p: 'The Vexia is a general news service and is not directed at children under 16. We do not knowingly collect personal data from children. If you believe a child has given us personal data, please contact us and we will delete it.' },
      ] },
      { id: 'changes', title: 'Changes to this policy', blocks: [
        { p: 'We may update this policy from time to time. When we make material changes, we will update the “Last updated” date at the top of this page and, where appropriate, give you additional notice. Please review it periodically.' },
      ] },
      { id: 'contact', title: 'Contact us', blocks: [
        { p: `Questions about this policy or about how we handle your data? Write to us at ${MAIL} or visit our [Contact](/contact) page.` },
      ] },
    ],
  },

  tr: {
    metaTitle: 'Gizlilik Politikası | The Vexia',
    metaDescription: 'The Vexia’nın kişisel verilerinizi nasıl topladığı, kullandığı ve koruduğu ile bu veriler üzerindeki haklarınız.',
    eyebrow: 'Yasal',
    title: 'Gizlilik Politikası',
    intro: 'Mümkün olan en az kişisel veriyi topluyor, bu verilerle ne yaptığımızı açıkça anlatıyor ve kontrolü size bırakıyoruz.',
    updated: '19 Kasım 2026',
    sections: [
      { id: 'scope', title: 'Biz kimiz ve bu politika neyi kapsar', blocks: [
        { p: 'The Vexia (“biz”), dünyanın önde gelen haber kuruluşlarındaki en önemli haberleri bir araya getiren ve okurlara kısa bir özetle birlikte uzun versiyonu okuma imkânı sunan bir haber özeti hizmeti olan thevexia.com’u işletir.' },
        { p: 'Bu Gizlilik Politikası, web sitemizi ziyaret ettiğinizde hangi kişisel verileri topladığımızı, bunları nasıl kullandığımızı, kimlerle paylaştığımızı ve hangi seçeneklere sahip olduğunuzu açıklar. Politika thevexia.com ve alt sayfaları için geçerlidir. Özetlediğimiz haberlerin asıl yayıncıları veya sosyal medya hesaplarımız gibi bağlantı verdiğimiz dış siteler için geçerli değildir.' },
        { p: `Kişisel verilerin korunması mevzuatı bakımından veri sorumlusu The Vexia’dır. Bize her zaman ${MAIL} adresinden ulaşabilirsiniz.` },
      ] },
      { id: 'data-we-collect', title: 'Topladığımız bilgiler', blocks: [
        { p: 'Veri toplamayı, hizmeti yürütmek ve geliştirmek için gerekli olanla sınırlı tutuyoruz. Siteyi nasıl kullandığınıza bağlı olarak şunları toplayabiliriz:' },
        { h3: 'Bize verdiğiniz bilgiler' },
        { ul: [
          '**Hesap bilgileri:** Giriş yaparsanız veya hesap oluşturursanız adınız, e-posta adresiniz ve hesabı güvenceye almak için gereken kimlik bilgileri.',
          '**Mesajlar:** Düzeltme talepleri, basın soruları ve gizlilik talepleri dahil bize gönderdiğiniz e-posta veya formların içeriği.',
          '**Arama sorguları:** Size sonuç gösterebilmek için site içi aramaya yazdığınız kelimeler.',
        ] },
        { h3: 'Otomatik olarak toplanan bilgiler' },
        { ul: [
          '**Cihaz ve bağlantı verileri:** IP adresi, tarayıcı türü ve sürümü, işletim sistemi, dil ve IP adresinden çıkarılan yaklaşık konum.',
          '**Kullanım verileri:** Görüntülenen sayfa ve haberler, yönlendiren sayfa, geçirilen süre, kaydırma ve tıklama etkileşimleri ile hata kayıtları.',
          '**Tercihler:** Açık veya koyu mod, dil ve çerez seçimleriniz gibi sitede seçtiğiniz ayarlar.',
        ] },
        { h3: 'Üçüncü taraflardan gelen bilgiler' },
        { p: 'Shorts oynatıcımızdaki bir YouTube videosu gibi gömülü üçüncü taraf özelliklerini kullanırsanız, ilgili sağlayıcı kendi gizlilik politikası kapsamında doğrudan tarayıcınızdan veri toplayabilir.' },
      ] },
      { id: 'how-we-use', title: 'Bilgilerinizi nasıl kullanıyoruz', blocks: [
        { ul: [
          'Web sitesini sunmak, haber ve videoları yüklemek, koyu mod ve dil gibi tercihlerinizi hatırlamak için.',
          'Giriş sistemini çalıştırmak, hesapları korumak ve dolandırıcılık, kötüye kullanım ve yetkisiz erişimi önlemek için.',
          'Hangi haber ve özelliklerin faydalı olduğunu anlayarak hız, doğruluk ve tasarımı geliştirmek için.',
          'Mesajlarınızı yanıtlamak, düzeltme taleplerini ele almak ve gizlilik taleplerini işlemek için.',
          'Hizmetle ilgili mesajlar ve yalnızca onay verdiğiniz durumlarda bülten veya güncellemeler göndermek için.',
          'Yasal yükümlülüklere uymak ve hukuki talepleri tesis etmek, kullanmak veya savunmak için.',
        ] },
        { p: 'Kişisel verilerinizi satmıyoruz ve sizin üzerinizde hukuki sonuç doğuracak kararlar almak için kullanmıyoruz.' },
      ] },
      { id: 'legal-bases', title: 'İşlemenin hukuki dayanakları', blocks: [
        { p: 'AB/Birleşik Krallık Genel Veri Koruma Tüzüğü (GDPR) veya 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uygulandığında kişisel verileri aşağıdaki dayanaklardan biri veya birkaçına göre işleriz:' },
        { ul: [
          '**Açık rıza:** Örneğin zorunlu olmayan çerezler ve bültenler için. Rızanızı istediğiniz zaman geri alabilirsiniz.',
          '**Sözleşme:** Talep ettiğiniz bir hesap veya özelliği sunmak için işleme gerektiğinde.',
          '**Meşru menfaat:** Haklarınızla dengelenerek, siteyi güvence altına almak, performansı ölçmek ve hizmeti geliştirmek gibi.',
          '**Hukuki yükümlülük:** Kanunun bilgileri saklamamızı veya açıklamamızı gerektirdiği hâllerde.',
        ] },
      ] },
      { id: 'cookies', title: 'Çerezler ve benzeri teknolojiler', blocks: [
        { p: 'Siteyi çalışır durumda tutmak, seçimlerinizi hatırlamak ve sitenin nasıl kullanıldığını ölçmek için çerezler ve yerel depolama gibi benzeri teknolojiler kullanıyoruz. Seçimlerinizi istediğiniz zaman [Çerez Tercihleri](/cookie-preferences) sayfasından inceleyip değiştirebilirsiniz.' },
      ] },
      { id: 'sharing', title: 'Bilgileri kimlerle paylaşıyoruz', blocks: [
        { p: 'Kişisel verileri yalnızca gerekli olduğunda ve yalnızca şu taraflarla paylaşırız:' },
        { ul: [
          '**Hizmet sağlayıcılar:** Barındırma, içerik dağıtımı, güvenlik, analiz ve e-posta gönderimi gibi siteyi işletmemize yardımcı olan sağlayıcılar. Verileri yalnızca bizim talimatlarımızla işleyebilirler.',
          '**Gömülü içerik sağlayıcıları:** Sayfalarımızda içeriklerini yüklediğinizde veya oynattığınızda YouTube gibi sağlayıcılar.',
          '**Resmî makamlar ve danışmanlar:** Kanun veya mahkeme kararı gerektirdiğinde ya da haklarımızı, kullanıcılarımızı veya kamuyu korumak için.',
          '**Halef şirket:** The Vexia’nın birleşme, devralma veya yeniden yapılanmaya dahil olması hâlinde; bu durumda bu politika verileriniz için geçerli olmaya devam eder.',
        ] },
        { callout: { title: 'Dış bağlantılar', text: 'Özetlerimiz başka sitelerdeki asıl haberlere bağlantı verir. thevexia.com’dan ayrıldığınızda bu politika değil, o sitenin gizlilik politikası geçerlidir.' } },
      ] },
      { id: 'retention', title: 'Verileri ne kadar süre saklıyoruz', blocks: [
        { p: 'Kişisel verileri yalnızca yukarıda açıklanan amaçlar için gerektiği sürece saklarız. Genel kural olarak sunucu kayıtları güvenlik ve hata ayıklama için kısa bir süre tutulur, hesap verileri hesabınız aktif olduğu sürece saklanır, bize gönderdiğiniz mesajlar ise talebinizi yanıtlamak ve yasal gereklilikleri karşılamak için gerektiği sürece tutulur. Artık gerekmeyen veriler silinir veya anonim hâle getirilir.' },
      ] },
      { id: 'transfers', title: 'Yurt dışına aktarım', blocks: [
        { p: 'Hizmet sağlayıcılarımız verileri bulunduğunuz ülke dışındaki ülkelerde işleyebilir. Kişisel veriler Avrupa Ekonomik Alanı, Birleşik Krallık veya Türkiye dışına aktarıldığında, yürürlükteki mevzuatın gerektirdiği şekilde yeterlilik kararları veya standart sözleşmeler gibi uygun güvencelere dayanırız.' },
      ] },
      { id: 'security', title: 'Güvenlik', blocks: [
        { p: 'Şifreli bağlantılar (HTTPS), erişim kontrolleri ve en az yetki ilkesi dahil, kişisel verileri korumaya yönelik teknik ve idari tedbirler uyguluyoruz. Hiçbir sistem tamamen güvenli olmadığından mutlak güvenlik garanti edemeyiz. Bir ihlal haklarınızı etkilerse, kanunun gerektirdiği şekilde sizi ve ilgili makamı bilgilendiririz.' },
      ] },
      { id: 'your-rights', title: 'Haklarınız', blocks: [
        { p: 'Yaşadığınız yere bağlı olarak şu haklara sahip olabilirsiniz:' },
        { ul: [
          'Verilerinizin işlenip işlenmediğini öğrenmek ve bir kopyasını talep etmek.',
          'Yanlış veya eksik verilerin düzeltilmesini istemek.',
          'Verilerinizin silinmesini veya kullanımının kısıtlanmasını istemek.',
          'Doğrudan pazarlama dahil, meşru menfaate dayanan işlemeye itiraz etmek.',
          'Verilerinizi taşınabilir ve makinece okunabilir bir biçimde almak.',
          'Rızanızı istediğiniz zaman geri almak; bu, geri almadan önce yapılan işlemeyi etkilemez.',
          'Kişisel Verileri Koruma Kurumu (KVKK) veya bulunduğunuz yerdeki AB/Birleşik Krallık denetim makamına şikâyette bulunmak.',
        ] },
        { p: `Bu haklardan birini kullanmak için “Privacy request” konu başlığıyla ${MAIL_REQ} adresine e-posta gönderin. Önce kimliğinizi doğrulamamız gerekebilir; 30 gün içinde yanıt vermeyi hedefliyoruz.` },
      ] },
      { id: 'children', title: 'Çocukların gizliliği', blocks: [
        { p: 'The Vexia genel bir haber hizmetidir ve 16 yaşın altındaki çocuklara yönelik değildir. Çocuklardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsanız lütfen bizimle iletişime geçin, verileri sileriz.' },
      ] },
      { id: 'changes', title: 'Bu politikadaki değişiklikler', blocks: [
        { p: 'Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişiklikler yaptığımızda sayfanın üst kısmındaki “Son güncelleme” tarihini yeniler ve gerektiğinde ayrıca bildirimde bulunuruz. Lütfen politikayı düzenli aralıklarla gözden geçirin.' },
      ] },
      { id: 'contact', title: 'Bize ulaşın', blocks: [
        { p: `Bu politika veya verilerinizi nasıl işlediğimiz hakkında sorunuz mu var? ${MAIL} adresine yazın ya da [İletişim](/contact) sayfamızı ziyaret edin.` },
      ] },
    ],
  },

  de: {
    metaTitle: 'Datenschutzerklärung | The Vexia',
    metaDescription: 'Wie The Vexia Ihre personenbezogenen Daten erhebt, nutzt und schützt – und welche Rechte Sie haben.',
    eyebrow: 'Rechtliches',
    title: 'Datenschutzerklärung',
    intro: 'Wir erheben so wenige personenbezogene Daten wie möglich, erklären klar, was wir damit tun, und geben Ihnen die Kontrolle darüber.',
    updated: '19. November 2026',
    sections: [
      { id: 'scope', title: 'Wer wir sind und wofür diese Erklärung gilt', blocks: [
        { p: 'The Vexia („wir“, „uns“) betreibt thevexia.com, einen Nachrichten-Zusammenfassungsdienst, der die wichtigsten Meldungen führender Nachrichtenmedien weltweit bündelt und Leserinnen und Lesern eine kurze Zusammenfassung mit der Möglichkeit bietet, die längere Fassung zu lesen.' },
        { p: 'Diese Datenschutzerklärung erläutert, welche personenbezogenen Daten wir beim Besuch unserer Website erheben, wie wir sie nutzen, an wen wir sie weitergeben und welche Wahlmöglichkeiten Sie haben. Sie gilt für thevexia.com und alle Unterseiten, nicht jedoch für externe Websites, auf die wir verlinken, etwa die Originalquellen der zusammengefassten Meldungen oder unsere Social-Media-Profile.' },
        { p: `Verantwortlicher im Sinne des Datenschutzrechts ist The Vexia. Sie erreichen uns jederzeit unter ${MAIL}.` },
      ] },
      { id: 'data-we-collect', title: 'Welche Daten wir erheben', blocks: [
        { p: 'Wir beschränken die Datenerhebung auf das, was für den Betrieb und die Verbesserung des Dienstes nötig ist. Je nach Nutzung können wir Folgendes erheben:' },
        { h3: 'Daten, die Sie uns geben' },
        { ul: [
          '**Kontodaten:** wenn Sie sich anmelden oder ein Konto erstellen, Ihren Namen, Ihre E-Mail-Adresse und die zur Absicherung nötigen Zugangsdaten.',
          '**Nachrichten:** den Inhalt von E-Mails oder Formularen, die Sie uns senden, einschließlich Korrekturhinweisen, Presseanfragen und Datenschutzanfragen.',
          '**Suchanfragen:** die Begriffe, die Sie in die Seitensuche eingeben, damit wir Ihnen Ergebnisse anzeigen können.',
        ] },
        { h3: 'Automatisch erhobene Daten' },
        { ul: [
          '**Geräte- und Verbindungsdaten:** IP-Adresse, Browsertyp und -version, Betriebssystem, Sprache und ungefährer, aus der IP-Adresse abgeleiteter Standort.',
          '**Nutzungsdaten:** aufgerufene Seiten und Artikel, verweisende Seite, Verweildauer, Scroll- und Klickinteraktionen sowie Fehlerprotokolle.',
          '**Einstellungen:** von Ihnen gewählte Einstellungen wie heller oder dunkler Modus, Sprache und Ihre Cookie-Auswahl.',
        ] },
        { h3: 'Daten von Dritten' },
        { p: 'Wenn Sie eingebettete Funktionen Dritter nutzen, etwa ein YouTube-Video in unserem Shorts-Player, kann der Anbieter nach seiner eigenen Datenschutzerklärung direkt Daten aus Ihrem Browser erheben.' },
      ] },
      { id: 'how-we-use', title: 'Wie wir Ihre Daten nutzen', blocks: [
        { ul: [
          'Um die Website bereitzustellen, Artikel und Videos zu laden und Ihre Einstellungen wie Dunkelmodus und Sprache zu speichern.',
          'Um die Anmeldung zu betreiben, Konten zu schützen und Betrug, Missbrauch und unbefugten Zugriff zu verhindern.',
          'Um zu verstehen, welche Artikel und Funktionen hilfreich sind, und so Geschwindigkeit, Genauigkeit und Design zu verbessern.',
          'Um Ihre Nachrichten zu beantworten, Korrekturhinweise zu bearbeiten und Datenschutzanfragen zu erledigen.',
          'Um dienstbezogene Mitteilungen und, nur mit Ihrer Zustimmung, Newsletter oder Updates zu senden.',
          'Um gesetzliche Pflichten zu erfüllen und Rechtsansprüche geltend zu machen, auszuüben oder abzuwehren.',
        ] },
        { p: 'Wir verkaufen Ihre personenbezogenen Daten nicht und nutzen sie nicht für Entscheidungen mit rechtlicher Wirkung für Sie.' },
      ] },
      { id: 'legal-bases', title: 'Rechtsgrundlagen der Verarbeitung', blocks: [
        { p: 'Soweit die EU-/UK-Datenschutz-Grundverordnung (DSGVO) oder das türkische Datenschutzgesetz Nr. 6698 (KVKK) gilt, verarbeiten wir personenbezogene Daten auf einer oder mehreren der folgenden Grundlagen:' },
        { ul: [
          '**Einwilligung**, etwa für nicht notwendige Cookies und Newsletter. Sie können Ihre Einwilligung jederzeit widerrufen.',
          '**Vertrag**, wenn die Verarbeitung für ein Konto oder eine von Ihnen angeforderte Funktion erforderlich ist.',
          '**Berechtigte Interessen**, etwa die Absicherung der Website, Leistungsmessung und Verbesserung des Dienstes, abgewogen gegen Ihre Rechte.',
          '**Rechtliche Verpflichtung**, wenn das Gesetz uns zur Aufbewahrung oder Offenlegung verpflichtet.',
        ] },
      ] },
      { id: 'cookies', title: 'Cookies und ähnliche Technologien', blocks: [
        { p: 'Wir verwenden Cookies und ähnliche Technologien wie lokalen Speicher, um die Website funktionsfähig zu halten, Ihre Einstellungen zu speichern und die Nutzung zu messen. Sie können Ihre Auswahl jederzeit auf der Seite [Cookie-Einstellungen](/cookie-preferences) prüfen und ändern.' },
      ] },
      { id: 'sharing', title: 'An wen wir Daten weitergeben', blocks: [
        { p: 'Wir geben personenbezogene Daten nur weiter, wenn es nötig ist, und nur an:' },
        { ul: [
          '**Dienstleister**, die uns beim Betrieb unterstützen, etwa Hosting, Content Delivery, Sicherheit, Analyse und E-Mail-Versand. Sie dürfen Daten nur nach unseren Weisungen verarbeiten.',
          '**Anbieter eingebetteter Inhalte** wie YouTube, wenn Sie deren Inhalte auf unseren Seiten laden oder abspielen.',
          '**Behörden und Berater**, wenn Gesetz oder Gerichtsbeschluss es verlangen oder zum Schutz unserer Rechte, Nutzer oder der Öffentlichkeit.',
          '**Einen Rechtsnachfolger**, falls The Vexia an einer Fusion, Übernahme oder Umstrukturierung beteiligt ist; diese Erklärung gilt dann weiterhin für Ihre Daten.',
        ] },
        { callout: { title: 'Externe Links', text: 'Unsere Zusammenfassungen verlinken auf die Originalberichte anderer Websites. Sobald Sie thevexia.com verlassen, gilt die Datenschutzerklärung der jeweiligen Website.' } },
      ] },
      { id: 'retention', title: 'Wie lange wir Daten speichern', blocks: [
        { p: 'Wir speichern personenbezogene Daten nur so lange, wie es für die genannten Zwecke nötig ist. In der Regel werden Serverprotokolle für kurze Zeit zu Sicherheits- und Fehleranalysezwecken aufbewahrt, Kontodaten, solange Ihr Konto aktiv ist, und Nachrichten an uns so lange, wie es zur Bearbeitung Ihrer Anfrage und zur Erfüllung gesetzlicher Vorgaben nötig ist. Danach werden die Daten gelöscht oder anonymisiert.' },
      ] },
      { id: 'transfers', title: 'Internationale Datenübermittlung', blocks: [
        { p: 'Unsere Dienstleister können Daten in anderen Ländern als Ihrem verarbeiten. Werden personenbezogene Daten außerhalb des Europäischen Wirtschaftsraums, des Vereinigten Königreichs oder der Türkei übermittelt, stützen wir uns auf geeignete Garantien wie Angemessenheitsbeschlüsse oder Standardvertragsklauseln, wie es das geltende Recht verlangt.' },
      ] },
      { id: 'security', title: 'Sicherheit', blocks: [
        { p: 'Wir setzen technische und organisatorische Maßnahmen zum Schutz personenbezogener Daten ein, darunter verschlüsselte Verbindungen (HTTPS), Zugriffskontrollen und das Prinzip der minimalen Rechte. Kein System ist vollkommen sicher, daher können wir keine absolute Sicherheit garantieren. Betrifft eine Datenschutzverletzung Ihre Rechte, informieren wir Sie und die zuständige Behörde wie gesetzlich vorgeschrieben.' },
      ] },
      { id: 'your-rights', title: 'Ihre Rechte', blocks: [
        { p: 'Je nach Wohnort haben Sie möglicherweise das Recht:' },
        { ul: [
          'zu erfahren, ob wir Ihre Daten verarbeiten, und eine Kopie davon zu verlangen;',
          'unrichtige oder unvollständige Daten berichtigen zu lassen;',
          'die Löschung Ihrer Daten oder die Einschränkung ihrer Nutzung zu verlangen;',
          'einer auf berechtigten Interessen beruhenden Verarbeitung, einschließlich Direktwerbung, zu widersprechen;',
          'Ihre Daten in einem übertragbaren, maschinenlesbaren Format zu erhalten;',
          'eine Einwilligung jederzeit zu widerrufen, ohne dass die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung berührt wird;',
          'sich bei einer Datenschutzaufsichtsbehörde zu beschweren, etwa der türkischen Datenschutzbehörde (KVKK) oder Ihrer örtlichen Aufsichtsbehörde in der EU bzw. im Vereinigten Königreich.',
        ] },
        { p: `Um eines dieser Rechte auszuüben, schreiben Sie an ${MAIL_REQ} mit dem Betreff „Privacy request“. Gegebenenfalls müssen wir zunächst Ihre Identität prüfen; wir antworten in der Regel innerhalb von 30 Tagen.` },
      ] },
      { id: 'children', title: 'Datenschutz bei Kindern', blocks: [
        { p: 'The Vexia ist ein allgemeiner Nachrichtendienst und richtet sich nicht an Kinder unter 16 Jahren. Wir erheben wissentlich keine personenbezogenen Daten von Kindern. Wenn Sie glauben, dass ein Kind uns Daten übermittelt hat, kontaktieren Sie uns bitte; wir löschen sie dann.' },
      ] },
      { id: 'changes', title: 'Änderungen dieser Erklärung', blocks: [
        { p: 'Wir können diese Erklärung von Zeit zu Zeit aktualisieren. Bei wesentlichen Änderungen passen wir das Datum „Zuletzt aktualisiert“ oben auf dieser Seite an und informieren Sie gegebenenfalls zusätzlich. Bitte lesen Sie sie regelmäßig.' },
      ] },
      { id: 'contact', title: 'Kontakt', blocks: [
        { p: `Fragen zu dieser Erklärung oder zum Umgang mit Ihren Daten? Schreiben Sie an ${MAIL} oder besuchen Sie unsere [Kontaktseite](/contact).` },
      ] },
    ],
  },

  fr: {
    metaTitle: 'Politique de confidentialité | The Vexia',
    metaDescription: 'Comment The Vexia collecte, utilise et protège vos données personnelles, et les droits dont vous disposez.',
    eyebrow: 'Mentions légales',
    title: 'Politique de confidentialité',
    intro: 'Nous collectons le moins de données personnelles possible, nous expliquons clairement ce que nous en faisons et nous vous en laissons le contrôle.',
    updated: '19 novembre 2026',
    sections: [
      { id: 'scope', title: 'Qui nous sommes et ce que couvre cette politique', blocks: [
        { p: 'The Vexia (« nous ») exploite thevexia.com, un service de résumés d’actualité qui rassemble les informations les plus importantes des grands médias du monde entier et propose aux lecteurs un court résumé, avec la possibilité de lire la version longue.' },
        { p: 'La présente politique explique quelles données personnelles nous collectons lorsque vous visitez notre site, comment nous les utilisons, avec qui nous les partageons et quels choix s’offrent à vous. Elle s’applique à thevexia.com et à ses sous-pages, mais pas aux sites externes vers lesquels nous renvoyons, comme les éditeurs d’origine des articles résumés ou nos réseaux sociaux.' },
        { p: `Au sens de la réglementation sur la protection des données, The Vexia est le responsable du traitement. Vous pouvez nous joindre à tout moment à ${MAIL}.` },
      ] },
      { id: 'data-we-collect', title: 'Les informations que nous collectons', blocks: [
        { p: 'Nous limitons la collecte à ce qui est nécessaire au fonctionnement et à l’amélioration du service. Selon votre utilisation du site, nous pouvons collecter :' },
        { h3: 'Les informations que vous nous fournissez' },
        { ul: [
          '**Données de compte :** si vous vous connectez ou créez un compte, votre nom, votre adresse e-mail et les identifiants nécessaires à sa sécurité.',
          '**Messages :** le contenu des e-mails ou formulaires que vous nous envoyez, y compris les demandes de correction, les demandes de presse et les demandes relatives à la vie privée.',
          '**Recherches :** les termes saisis dans la recherche du site afin de vous afficher des résultats.',
        ] },
        { h3: 'Les informations collectées automatiquement' },
        { ul: [
          '**Données d’appareil et de connexion :** adresse IP, type et version du navigateur, système d’exploitation, langue et localisation approximative déduite de l’adresse IP.',
          '**Données d’utilisation :** pages et articles consultés, page de provenance, temps passé, défilement et clics, ainsi que journaux d’erreurs.',
          '**Préférences :** réglages choisis sur le site, comme le mode clair ou sombre, la langue et vos choix en matière de cookies.',
        ] },
        { h3: 'Les informations provenant de tiers' },
        { p: 'Si vous utilisez des fonctionnalités tierces intégrées, par exemple une vidéo YouTube dans notre lecteur Shorts, ce fournisseur peut collecter des données directement depuis votre navigateur selon sa propre politique de confidentialité.' },
      ] },
      { id: 'how-we-use', title: 'Comment nous utilisons vos informations', blocks: [
        { ul: [
          'Pour fournir le site, charger les articles et les vidéos et mémoriser vos préférences, comme le mode sombre et la langue.',
          'Pour gérer la connexion, sécuriser les comptes et prévenir la fraude, les abus et les accès non autorisés.',
          'Pour comprendre quels articles et fonctionnalités sont utiles et améliorer la rapidité, l’exactitude et le design.',
          'Pour répondre à vos messages, traiter les demandes de correction et les demandes relatives à la vie privée.',
          'Pour envoyer des messages liés au service et, uniquement avec votre accord, des newsletters ou actualités.',
          'Pour respecter nos obligations légales et constater, exercer ou défendre des droits en justice.',
        ] },
        { p: 'Nous ne vendons pas vos données personnelles et ne les utilisons pas pour prendre des décisions produisant des effets juridiques à votre égard.' },
      ] },
      { id: 'legal-bases', title: 'Bases légales du traitement', blocks: [
        { p: 'Lorsque le Règlement général sur la protection des données (RGPD, UE/Royaume-Uni) ou la loi turque n° 6698 sur la protection des données personnelles (KVKK) s’applique, nous traitons les données sur l’une ou plusieurs des bases suivantes :' },
        { ul: [
          '**Consentement**, par exemple pour les cookies non essentiels et les newsletters. Vous pouvez le retirer à tout moment.',
          '**Contrat**, lorsque le traitement est nécessaire pour fournir un compte ou une fonctionnalité que vous avez demandée.',
          '**Intérêt légitime**, comme sécuriser le site, mesurer les performances et améliorer le service, mis en balance avec vos droits.',
          '**Obligation légale**, lorsque la loi nous impose de conserver ou de communiquer des informations.',
        ] },
      ] },
      { id: 'cookies', title: 'Cookies et technologies similaires', blocks: [
        { p: 'Nous utilisons des cookies et des technologies similaires, comme le stockage local, pour faire fonctionner le site, mémoriser vos choix et mesurer son utilisation. Vous pouvez consulter et modifier vos choix à tout moment sur la page [Préférences de cookies](/cookie-preferences).' },
      ] },
      { id: 'sharing', title: 'Avec qui nous partageons des informations', blocks: [
        { p: 'Nous ne partageons des données personnelles que lorsque c’est nécessaire, et uniquement avec :' },
        { ul: [
          '**Des prestataires** qui nous aident à exploiter le site : hébergement, diffusion de contenu, sécurité, mesure d’audience et envoi d’e-mails. Ils ne peuvent traiter les données que sur nos instructions.',
          '**Des fournisseurs de contenus intégrés**, comme YouTube, lorsque vous chargez ou lisez leurs contenus sur nos pages.',
          '**Des autorités et conseillers**, lorsque la loi ou une décision de justice l’exige, ou pour protéger nos droits, nos utilisateurs ou le public.',
          '**Un successeur**, si The Vexia fait l’objet d’une fusion, d’une acquisition ou d’une restructuration ; cette politique continue alors de s’appliquer à vos données.',
        ] },
        { callout: { title: 'Liens externes', text: 'Nos résumés renvoient aux articles d’origine publiés sur d’autres sites. Lorsque vous quittez thevexia.com, c’est la politique de confidentialité de ce site qui s’applique.' } },
      ] },
      { id: 'retention', title: 'Durée de conservation', blocks: [
        { p: 'Nous conservons les données personnelles uniquement le temps nécessaire aux finalités décrites ci-dessus. En règle générale, les journaux serveur sont conservés peu de temps à des fins de sécurité et de débogage, les données de compte tant que votre compte est actif, et vos messages le temps nécessaire au traitement de votre demande et au respect de nos obligations légales. Ensuite, les données sont supprimées ou anonymisées.' },
      ] },
      { id: 'transfers', title: 'Transferts internationaux', blocks: [
        { p: 'Nos prestataires peuvent traiter des données dans d’autres pays que le vôtre. Lorsque des données sont transférées hors de l’Espace économique européen, du Royaume-Uni ou de la Türkiye, nous nous appuyons sur des garanties appropriées, telles que des décisions d’adéquation ou des clauses contractuelles types, conformément à la loi applicable.' },
      ] },
      { id: 'security', title: 'Sécurité', blocks: [
        { p: 'Nous appliquons des mesures techniques et organisationnelles destinées à protéger les données personnelles, notamment des connexions chiffrées (HTTPS), des contrôles d’accès et le principe du moindre privilège. Aucun système n’étant totalement sûr, nous ne pouvons garantir une sécurité absolue. Si une violation affecte vos droits, nous vous en informerons, ainsi que l’autorité compétente, conformément à la loi.' },
      ] },
      { id: 'your-rights', title: 'Vos droits', blocks: [
        { p: 'Selon votre lieu de résidence, vous pouvez avoir le droit de :' },
        { ul: [
          'savoir si nous traitons vos données et en obtenir une copie ;',
          'faire rectifier des données inexactes ou incomplètes ;',
          'demander l’effacement de vos données ou la limitation de leur utilisation ;',
          'vous opposer à un traitement fondé sur l’intérêt légitime, y compris à des fins de prospection ;',
          'recevoir vos données dans un format portable et lisible par machine ;',
          'retirer votre consentement à tout moment, sans affecter le traitement effectué auparavant ;',
          'introduire une réclamation auprès d’une autorité de protection des données, comme l’autorité turque (KVKK) ou votre autorité de contrôle locale dans l’UE ou au Royaume-Uni.',
        ] },
        { p: `Pour exercer l’un de ces droits, écrivez à ${MAIL_REQ} avec l’objet « Privacy request ». Nous pourrons d’abord vérifier votre identité et nous efforçons de répondre sous 30 jours.` },
      ] },
      { id: 'children', title: 'Protection des enfants', blocks: [
        { p: 'The Vexia est un service d’information générale et ne s’adresse pas aux enfants de moins de 16 ans. Nous ne collectons pas sciemment de données personnelles concernant des enfants. Si vous pensez qu’un enfant nous a transmis des données, contactez-nous et nous les supprimerons.' },
      ] },
      { id: 'changes', title: 'Modifications de cette politique', blocks: [
        { p: 'Nous pouvons mettre à jour cette politique de temps à autre. En cas de modification importante, nous mettrons à jour la date de « Dernière mise à jour » en haut de cette page et, le cas échéant, vous en informerons autrement. Nous vous invitons à la consulter régulièrement.' },
      ] },
      { id: 'contact', title: 'Nous contacter', blocks: [
        { p: `Une question sur cette politique ou sur la manière dont nous traitons vos données ? Écrivez-nous à ${MAIL} ou rendez-vous sur notre page [Contact](/contact).` },
      ] },
    ],
  },

  es: {
    metaTitle: 'Política de privacidad | The Vexia',
    metaDescription: 'Cómo The Vexia recopila, utiliza y protege tus datos personales, y los derechos que tienes sobre ellos.',
    eyebrow: 'Legal',
    title: 'Política de privacidad',
    intro: 'Recopilamos los menos datos personales posibles, explicamos con claridad qué hacemos con ellos y te damos el control.',
    updated: '19 de noviembre de 2026',
    sections: [
      { id: 'scope', title: 'Quiénes somos y qué cubre esta política', blocks: [
        { p: 'The Vexia («nosotros») gestiona thevexia.com, un servicio de resúmenes de noticias que reúne las historias más importantes de los principales medios del mundo y ofrece a los lectores un breve resumen con la opción de leer la versión larga.' },
        { p: 'Esta Política de privacidad explica qué datos personales recopilamos cuando visitas nuestro sitio web, cómo los utilizamos, con quién los compartimos y qué opciones tienes. Se aplica a thevexia.com y sus subpáginas, pero no a los sitios externos a los que enlazamos, como los editores originales de las noticias que resumimos o nuestros perfiles en redes sociales.' },
        { p: `A efectos de protección de datos, The Vexia actúa como responsable del tratamiento. Puedes contactarnos en cualquier momento en ${MAIL}.` },
      ] },
      { id: 'data-we-collect', title: 'Información que recopilamos', blocks: [
        { p: 'Limitamos la recopilación de datos a lo necesario para prestar y mejorar el servicio. Según cómo uses el sitio, podemos recopilar:' },
        { h3: 'Información que nos facilitas' },
        { ul: [
          '**Datos de la cuenta:** si inicias sesión o creas una cuenta, tu nombre, tu correo electrónico y las credenciales necesarias para protegerla.',
          '**Mensajes:** el contenido de los correos o formularios que nos envías, incluidas solicitudes de corrección, consultas de prensa y solicitudes de privacidad.',
          '**Búsquedas:** los términos que escribes en el buscador del sitio para mostrarte resultados.',
        ] },
        { h3: 'Información recopilada automáticamente' },
        { ul: [
          '**Datos del dispositivo y la conexión:** dirección IP, tipo y versión del navegador, sistema operativo, idioma y ubicación aproximada derivada de la IP.',
          '**Datos de uso:** páginas y noticias vistas, página de procedencia, tiempo de permanencia, desplazamientos y clics, y registros de errores.',
          '**Preferencias:** ajustes que eliges en el sitio, como el modo claro u oscuro, el idioma y tus elecciones sobre cookies.',
        ] },
        { h3: 'Información de terceros' },
        { p: 'Si utilizas funciones integradas de terceros, por ejemplo un vídeo de YouTube en nuestro reproductor de Shorts, ese proveedor puede recopilar datos directamente de tu navegador conforme a su propia política de privacidad.' },
      ] },
      { id: 'how-we-use', title: 'Cómo usamos tu información', blocks: [
        { ul: [
          'Para ofrecer el sitio web, cargar noticias y vídeos y recordar tus preferencias, como el modo oscuro y el idioma.',
          'Para gestionar el inicio de sesión, proteger las cuentas y prevenir fraudes, abusos y accesos no autorizados.',
          'Para entender qué noticias y funciones resultan útiles y mejorar la velocidad, la precisión y el diseño.',
          'Para responder a tus mensajes, atender solicitudes de corrección y tramitar solicitudes de privacidad.',
          'Para enviar mensajes relacionados con el servicio y, solo si lo has aceptado, boletines o novedades.',
          'Para cumplir obligaciones legales y formular, ejercer o defender reclamaciones.',
        ] },
        { p: 'No vendemos tus datos personales ni los usamos para tomar decisiones que produzcan efectos jurídicos sobre ti.' },
      ] },
      { id: 'legal-bases', title: 'Bases jurídicas del tratamiento', blocks: [
        { p: 'Cuando se aplica el Reglamento General de Protección de Datos (RGPD) de la UE o del Reino Unido, o la Ley turca n.º 6698 de Protección de Datos Personales (KVKK), tratamos los datos con una o varias de estas bases:' },
        { ul: [
          '**Consentimiento**, por ejemplo para cookies no esenciales y boletines. Puedes retirarlo en cualquier momento.',
          '**Contrato**, cuando el tratamiento es necesario para ofrecer una cuenta o una función que has solicitado.',
          '**Interés legítimo**, como proteger el sitio, medir el rendimiento y mejorar el servicio, ponderado con tus derechos.',
          '**Obligación legal**, cuando la ley nos exige conservar o comunicar información.',
        ] },
      ] },
      { id: 'cookies', title: 'Cookies y tecnologías similares', blocks: [
        { p: 'Usamos cookies y tecnologías similares, como el almacenamiento local, para que el sitio funcione, recordar tus elecciones y medir su uso. Puedes revisar y cambiar tus elecciones en cualquier momento en la página [Preferencias de cookies](/cookie-preferences).' },
      ] },
      { id: 'sharing', title: 'Con quién compartimos información', blocks: [
        { p: 'Solo compartimos datos personales cuando es necesario y únicamente con:' },
        { ul: [
          '**Proveedores de servicios** que nos ayudan a operar el sitio, como alojamiento, distribución de contenidos, seguridad, analítica y envío de correos. Solo pueden tratar los datos siguiendo nuestras instrucciones.',
          '**Proveedores de contenido integrado**, como YouTube, cuando cargas o reproduces su contenido en nuestras páginas.',
          '**Autoridades y asesores**, cuando lo exija la ley o una orden judicial, o para proteger nuestros derechos, a los usuarios o al público.',
          '**Un sucesor**, si The Vexia participa en una fusión, adquisición o reestructuración; en ese caso esta política seguirá aplicándose a tus datos.',
        ] },
        { callout: { title: 'Enlaces externos', text: 'Nuestros resúmenes enlazan a las noticias originales en otros sitios web. Cuando sales de thevexia.com, se aplica la política de privacidad de ese sitio, no esta.' } },
      ] },
      { id: 'retention', title: 'Cuánto tiempo conservamos los datos', blocks: [
        { p: 'Conservamos los datos personales solo durante el tiempo necesario para los fines descritos. Por norma general, los registros del servidor se guardan poco tiempo por motivos de seguridad y depuración, los datos de la cuenta mientras esta esté activa y los mensajes que nos envías el tiempo necesario para atender tu solicitud y cumplir requisitos legales. Cuando los datos dejan de ser necesarios, los eliminamos o anonimizamos.' },
      ] },
      { id: 'transfers', title: 'Transferencias internacionales', blocks: [
        { p: 'Nuestros proveedores pueden tratar datos en países distintos del tuyo. Cuando los datos personales se transfieren fuera del Espacio Económico Europeo, el Reino Unido o Türkiye, aplicamos garantías adecuadas, como decisiones de adecuación o cláusulas contractuales tipo, según exija la ley aplicable.' },
      ] },
      { id: 'security', title: 'Seguridad', blocks: [
        { p: 'Aplicamos medidas técnicas y organizativas para proteger los datos personales, como conexiones cifradas (HTTPS), controles de acceso y el principio de mínimo privilegio. Ningún sistema es completamente seguro, por lo que no podemos garantizar una seguridad absoluta. Si una brecha afecta a tus derechos, te lo notificaremos a ti y a la autoridad competente según exija la ley.' },
      ] },
      { id: 'your-rights', title: 'Tus derechos', blocks: [
        { p: 'Según dónde vivas, puedes tener derecho a:' },
        { ul: [
          'Saber si tratamos tus datos y solicitar una copia.',
          'Rectificar datos inexactos o incompletos.',
          'Solicitar la supresión de tus datos o la limitación de su uso.',
          'Oponerte al tratamiento basado en el interés legítimo, incluido el marketing directo.',
          'Recibir tus datos en un formato portable y legible por máquina.',
          'Retirar tu consentimiento en cualquier momento, sin afectar al tratamiento previo.',
          'Presentar una reclamación ante una autoridad de protección de datos, como la autoridad turca (KVKK) o tu autoridad de control local en la UE o el Reino Unido.',
        ] },
        { p: `Para ejercer cualquiera de estos derechos, escribe a ${MAIL_REQ} con el asunto «Privacy request». Es posible que primero debamos verificar tu identidad; intentamos responder en un plazo de 30 días.` },
      ] },
      { id: 'children', title: 'Privacidad de los menores', blocks: [
        { p: 'The Vexia es un servicio de noticias generalista y no está dirigido a menores de 16 años. No recopilamos a sabiendas datos personales de menores. Si crees que un menor nos ha facilitado datos, contáctanos y los eliminaremos.' },
      ] },
      { id: 'changes', title: 'Cambios en esta política', blocks: [
        { p: 'Podemos actualizar esta política periódicamente. Si introducimos cambios importantes, actualizaremos la fecha de «Última actualización» al inicio de esta página y, cuando proceda, te avisaremos por otros medios. Te recomendamos revisarla de vez en cuando.' },
      ] },
      { id: 'contact', title: 'Contacto', blocks: [
        { p: `¿Tienes preguntas sobre esta política o sobre cómo tratamos tus datos? Escríbenos a ${MAIL} o visita nuestra página de [Contacto](/contact).` },
      ] },
    ],
  },

  pt: {
    metaTitle: 'Política de privacidade | The Vexia',
    metaDescription: 'Como a The Vexia coleta, usa e protege seus dados pessoais, e quais são os seus direitos.',
    eyebrow: 'Jurídico',
    title: 'Política de privacidade',
    intro: 'Coletamos o mínimo possível de dados pessoais, explicamos com clareza o que fazemos com eles e deixamos o controle com você.',
    updated: '19 de novembro de 2026',
    sections: [
      { id: 'scope', title: 'Quem somos e o que esta política abrange', blocks: [
        { p: 'A The Vexia (“nós”) opera o thevexia.com, um serviço de resumos de notícias que reúne as histórias mais importantes dos principais veículos do mundo e oferece aos leitores um resumo curto, com a opção de ler a versão longa.' },
        { p: 'Esta Política de privacidade explica quais dados pessoais coletamos quando você visita nosso site, como os usamos, com quem os compartilhamos e quais escolhas você tem. Ela se aplica ao thevexia.com e às suas subpáginas, mas não aos sites externos para os quais apontamos, como os veículos originais das notícias resumidas ou nossos perfis em redes sociais.' },
        { p: `Para fins de proteção de dados, a The Vexia é a controladora. Você pode falar conosco a qualquer momento pelo ${MAIL}.` },
      ] },
      { id: 'data-we-collect', title: 'Informações que coletamos', blocks: [
        { p: 'Limitamos a coleta ao necessário para operar e melhorar o serviço. Dependendo de como você usa o site, podemos coletar:' },
        { h3: 'Informações que você nos fornece' },
        { ul: [
          '**Dados da conta:** se você entrar ou criar uma conta, seu nome, seu e-mail e as credenciais necessárias para protegê-la.',
          '**Mensagens:** o conteúdo de e-mails ou formulários que você nos envia, incluindo pedidos de correção, contatos de imprensa e solicitações de privacidade.',
          '**Pesquisas:** os termos digitados na busca do site para que possamos mostrar resultados.',
        ] },
        { h3: 'Informações coletadas automaticamente' },
        { ul: [
          '**Dados do dispositivo e da conexão:** endereço IP, tipo e versão do navegador, sistema operacional, idioma e localização aproximada derivada do IP.',
          '**Dados de uso:** páginas e matérias visualizadas, página de origem, tempo de permanência, rolagens e cliques, e registros de erros.',
          '**Preferências:** configurações escolhidas no site, como modo claro ou escuro, idioma e suas escolhas de cookies.',
        ] },
        { h3: 'Informações de terceiros' },
        { p: 'Se você usar recursos incorporados de terceiros, como um vídeo do YouTube em nosso player de Shorts, esse fornecedor pode coletar dados diretamente do seu navegador, conforme a própria política de privacidade.' },
      ] },
      { id: 'how-we-use', title: 'Como usamos suas informações', blocks: [
        { ul: [
          'Para disponibilizar o site, carregar matérias e vídeos e lembrar suas preferências, como modo escuro e idioma.',
          'Para operar o login, proteger contas e evitar fraudes, abusos e acessos não autorizados.',
          'Para entender quais matérias e recursos são úteis e melhorar velocidade, precisão e design.',
          'Para responder às suas mensagens, tratar pedidos de correção e processar solicitações de privacidade.',
          'Para enviar mensagens sobre o serviço e, apenas com o seu consentimento, newsletters ou novidades.',
          'Para cumprir obrigações legais e exercer ou defender direitos em processos.',
        ] },
        { p: 'Não vendemos seus dados pessoais e não os usamos para tomar decisões com efeitos jurídicos sobre você.' },
      ] },
      { id: 'legal-bases', title: 'Bases legais do tratamento', blocks: [
        { p: 'Quando se aplica o Regulamento Geral de Proteção de Dados (GDPR) da UE/Reino Unido ou a Lei turca nº 6698 de Proteção de Dados Pessoais (KVKK), tratamos dados com base em uma ou mais das seguintes hipóteses:' },
        { ul: [
          '**Consentimento**, por exemplo para cookies não essenciais e newsletters. Você pode revogá-lo a qualquer momento.',
          '**Contrato**, quando o tratamento é necessário para oferecer uma conta ou um recurso solicitado por você.',
          '**Legítimo interesse**, como proteger o site, medir o desempenho e melhorar o serviço, ponderado com os seus direitos.',
          '**Obrigação legal**, quando a lei exige que guardemos ou divulguemos informações.',
        ] },
      ] },
      { id: 'cookies', title: 'Cookies e tecnologias semelhantes', blocks: [
        { p: 'Usamos cookies e tecnologias semelhantes, como o armazenamento local, para manter o site funcionando, lembrar suas escolhas e medir o uso. Você pode rever e alterar suas escolhas a qualquer momento na página [Preferências de cookies](/cookie-preferences).' },
      ] },
      { id: 'sharing', title: 'Com quem compartilhamos informações', blocks: [
        { p: 'Compartilhamos dados pessoais apenas quando necessário e somente com:' },
        { ul: [
          '**Prestadores de serviço** que nos ajudam a operar o site, como hospedagem, entrega de conteúdo, segurança, análise e envio de e-mails. Eles só podem tratar dados conforme nossas instruções.',
          '**Fornecedores de conteúdo incorporado**, como o YouTube, quando você carrega ou reproduz o conteúdo deles em nossas páginas.',
          '**Autoridades e consultores**, quando exigido por lei ou ordem judicial, ou para proteger nossos direitos, usuários ou o público.',
          '**Um sucessor**, caso a The Vexia passe por fusão, aquisição ou reestruturação; nesse caso, esta política continua a valer para os seus dados.',
        ] },
        { callout: { title: 'Links externos', text: 'Nossos resumos apontam para as matérias originais em outros sites. Ao sair do thevexia.com, vale a política de privacidade daquele site, e não esta.' } },
      ] },
      { id: 'retention', title: 'Por quanto tempo guardamos os dados', blocks: [
        { p: 'Guardamos dados pessoais apenas pelo tempo necessário para as finalidades descritas. Em regra, os registros de servidor são mantidos por pouco tempo para segurança e depuração, os dados da conta enquanto ela estiver ativa e as mensagens enviadas a nós pelo tempo necessário para atender ao pedido e cumprir exigências legais. Quando não são mais necessários, os dados são excluídos ou anonimizados.' },
      ] },
      { id: 'transfers', title: 'Transferências internacionais', blocks: [
        { p: 'Nossos prestadores podem tratar dados em países diferentes do seu. Quando dados pessoais são transferidos para fora do Espaço Econômico Europeu, do Reino Unido ou da Türkiye, adotamos salvaguardas adequadas, como decisões de adequação ou cláusulas contratuais padrão, conforme a lei aplicável.' },
      ] },
      { id: 'security', title: 'Segurança', blocks: [
        { p: 'Adotamos medidas técnicas e organizacionais para proteger dados pessoais, incluindo conexões criptografadas (HTTPS), controles de acesso e o princípio do menor privilégio. Nenhum sistema é totalmente seguro, por isso não podemos garantir segurança absoluta. Se um incidente afetar seus direitos, avisaremos você e a autoridade competente, conforme exigido por lei.' },
      ] },
      { id: 'your-rights', title: 'Seus direitos', blocks: [
        { p: 'Dependendo de onde você mora, você pode ter o direito de:' },
        { ul: [
          'Saber se tratamos seus dados e solicitar uma cópia.',
          'Corrigir dados incorretos ou incompletos.',
          'Pedir a exclusão dos seus dados ou a limitação do seu uso.',
          'Opor-se ao tratamento baseado em legítimo interesse, inclusive para marketing direto.',
          'Receber seus dados em formato portável e legível por máquina.',
          'Revogar o consentimento a qualquer momento, sem afetar o tratamento realizado antes.',
          'Apresentar reclamação a uma autoridade de proteção de dados, como a autoridade turca (KVKK) ou a autoridade supervisora local na UE ou no Reino Unido.',
        ] },
        { p: `Para exercer qualquer desses direitos, escreva para ${MAIL_REQ} com o assunto “Privacy request”. Podemos precisar confirmar sua identidade antes; procuramos responder em até 30 dias.` },
      ] },
      { id: 'children', title: 'Privacidade de crianças', blocks: [
        { p: 'A The Vexia é um serviço de notícias geral e não se destina a menores de 16 anos. Não coletamos intencionalmente dados pessoais de crianças. Se você acredita que uma criança nos enviou dados, fale conosco e nós os excluiremos.' },
      ] },
      { id: 'changes', title: 'Alterações desta política', blocks: [
        { p: 'Podemos atualizar esta política periodicamente. Em caso de mudanças relevantes, atualizaremos a data de “Última atualização” no topo desta página e, quando apropriado, avisaremos você de outra forma. Recomendamos revisá-la de tempos em tempos.' },
      ] },
      { id: 'contact', title: 'Fale conosco', blocks: [
        { p: `Dúvidas sobre esta política ou sobre como tratamos seus dados? Escreva para ${MAIL} ou visite nossa página de [Contato](/contact).` },
      ] },
    ],
  },

  ar: {
    metaTitle: 'سياسة الخصوصية | The Vexia',
    metaDescription: 'كيف تجمع The Vexia بياناتك الشخصية وتستخدمها وتحميها، والحقوق التي تملكها عليها.',
    eyebrow: 'قانوني',
    title: 'سياسة الخصوصية',
    intro: 'نجمع أقل قدر ممكن من البيانات الشخصية، ونشرح بوضوح ما نفعله بها، ونمنحك التحكم فيها.',
    updated: '19 نوفمبر 2026',
    sections: [
      { id: 'scope', title: 'من نحن وما الذي تغطيه هذه السياسة', blocks: [
        { p: 'تدير The Vexia («نحن») موقع thevexia.com، وهو خدمة لتلخيص الأخبار تجمع أهم القصص من أبرز المؤسسات الإخبارية حول العالم وتقدم للقراء ملخصًا قصيرًا مع إمكانية قراءة النسخة الأطول.' },
        { p: 'توضح سياسة الخصوصية هذه البيانات الشخصية التي نجمعها عند زيارتك لموقعنا، وكيف نستخدمها، ومع من نشاركها، والخيارات المتاحة لك. تنطبق على thevexia.com وصفحاته الفرعية، ولا تنطبق على المواقع الخارجية التي نرتبط بها، مثل الناشرين الأصليين للأخبار التي نلخصها أو حساباتنا على وسائل التواصل الاجتماعي.' },
        { p: `لأغراض حماية البيانات، تُعد The Vexia الجهة المسؤولة عن البيانات. يمكنك التواصل معنا في أي وقت عبر ${MAIL}.` },
      ] },
      { id: 'data-we-collect', title: 'المعلومات التي نجمعها', blocks: [
        { p: 'نقتصر في جمع البيانات على ما يلزم لتشغيل الخدمة وتحسينها. وبحسب طريقة استخدامك للموقع، قد نجمع ما يلي:' },
        { h3: 'المعلومات التي تقدمها لنا' },
        { ul: [
          '**بيانات الحساب:** عند تسجيل الدخول أو إنشاء حساب، اسمك وبريدك الإلكتروني وبيانات الاعتماد اللازمة لتأمين الحساب.',
          '**الرسائل:** محتوى الرسائل أو النماذج التي ترسلها إلينا، بما في ذلك طلبات التصحيح واستفسارات الصحافة وطلبات الخصوصية.',
          '**عمليات البحث:** الكلمات التي تكتبها في بحث الموقع لنعرض لك النتائج.',
        ] },
        { h3: 'المعلومات التي تُجمع تلقائيًا' },
        { ul: [
          '**بيانات الجهاز والاتصال:** عنوان IP، ونوع المتصفح وإصداره، ونظام التشغيل، واللغة، والموقع التقريبي المستنتج من عنوان IP.',
          '**بيانات الاستخدام:** الصفحات والأخبار التي تمت مشاهدتها، والصفحة المحيلة، ومدة البقاء، وعمليات التمرير والنقر، وسجلات الأخطاء.',
          '**التفضيلات:** الإعدادات التي تختارها في الموقع، مثل الوضع الفاتح أو الداكن واللغة وخيارات ملفات تعريف الارتباط.',
        ] },
        { h3: 'المعلومات الواردة من أطراف ثالثة' },
        { p: 'إذا استخدمت ميزات مضمّنة من أطراف ثالثة، مثل فيديو YouTube في مشغل Shorts لدينا، فقد يجمع ذلك المزوّد بيانات مباشرة من متصفحك وفق سياسة الخصوصية الخاصة به.' },
      ] },
      { id: 'how-we-use', title: 'كيف نستخدم معلوماتك', blocks: [
        { ul: [
          'لتقديم الموقع وتحميل الأخبار والفيديوهات وحفظ تفضيلاتك مثل الوضع الداكن واللغة.',
          'لتشغيل تسجيل الدخول وتأمين الحسابات ومنع الاحتيال وإساءة الاستخدام والوصول غير المصرح به.',
          'لفهم الأخبار والميزات المفيدة وتحسين السرعة والدقة والتصميم.',
          'للرد على رسائلك ومعالجة طلبات التصحيح وطلبات الخصوصية.',
          'لإرسال رسائل متعلقة بالخدمة، وفقط بموافقتك، النشرات الإخبارية أو التحديثات.',
          'للامتثال للالتزامات القانونية وإثبات المطالبات القانونية أو ممارستها أو الدفاع عنها.',
        ] },
        { p: 'نحن لا نبيع بياناتك الشخصية ولا نستخدمها لاتخاذ قرارات ذات آثار قانونية عليك.' },
      ] },
      { id: 'legal-bases', title: 'الأسس القانونية للمعالجة', blocks: [
        { p: 'عند انطباق اللائحة العامة لحماية البيانات (GDPR) في الاتحاد الأوروبي أو المملكة المتحدة، أو قانون حماية البيانات الشخصية التركي رقم 6698 (KVKK)، نعالج البيانات الشخصية استنادًا إلى أساس أو أكثر مما يلي:' },
        { ul: [
          '**الموافقة**، مثلًا لملفات تعريف الارتباط غير الضرورية والنشرات الإخبارية. يمكنك سحب موافقتك في أي وقت.',
          '**العقد**، عندما تكون المعالجة ضرورية لتقديم حساب أو ميزة طلبتها.',
          '**المصلحة المشروعة**، مثل تأمين الموقع وقياس الأداء وتحسين الخدمة، مع مراعاة التوازن مع حقوقك.',
          '**الالتزام القانوني**، عندما يفرض القانون علينا الاحتفاظ بالمعلومات أو الإفصاح عنها.',
        ] },
      ] },
      { id: 'cookies', title: 'ملفات تعريف الارتباط والتقنيات المشابهة', blocks: [
        { p: 'نستخدم ملفات تعريف الارتباط وتقنيات مشابهة مثل التخزين المحلي لتشغيل الموقع وتذكّر اختياراتك وقياس طريقة استخدامه. يمكنك مراجعة اختياراتك وتغييرها في أي وقت من صفحة [تفضيلات ملفات تعريف الارتباط](/cookie-preferences).' },
      ] },
      { id: 'sharing', title: 'مع من نشارك المعلومات', blocks: [
        { p: 'لا نشارك البيانات الشخصية إلا عند الضرورة ومع الجهات التالية فقط:' },
        { ul: [
          '**مقدمو الخدمات** الذين يساعدوننا في تشغيل الموقع، مثل الاستضافة وتوصيل المحتوى والأمان والتحليلات وإرسال البريد الإلكتروني، ولا يجوز لهم معالجة البيانات إلا وفق تعليماتنا.',
          '**مزوّدو المحتوى المضمّن**، مثل YouTube، عندما تحمّل محتواهم أو تشغّله على صفحاتنا.',
          '**الجهات الرسمية والمستشارون**، عندما يقتضي ذلك القانون أو أمر قضائي، أو لحماية حقوقنا أو مستخدمينا أو الجمهور.',
          '**جهة خلف**، إذا كانت The Vexia طرفًا في اندماج أو استحواذ أو إعادة هيكلة، وفي هذه الحالة تظل هذه السياسة سارية على بياناتك.',
        ] },
        { callout: { title: 'روابط خارجية', text: 'ترتبط ملخصاتنا بالتقارير الأصلية على مواقع أخرى. عندما تغادر thevexia.com تسري سياسة الخصوصية الخاصة بذلك الموقع وليس هذه السياسة.' } },
      ] },
      { id: 'retention', title: 'مدة الاحتفاظ بالبيانات', blocks: [
        { p: 'نحتفظ بالبيانات الشخصية فقط للمدة اللازمة للأغراض الموضحة أعلاه. وكقاعدة عامة، تُحفظ سجلات الخادم لفترة قصيرة لأغراض الأمان وتصحيح الأخطاء، وبيانات الحساب ما دام حسابك نشطًا، والرسائل التي ترسلها إلينا للمدة اللازمة لمعالجة طلبك والوفاء بالمتطلبات القانونية. وعندما لا تعود البيانات ضرورية نحذفها أو نجعلها مجهولة الهوية.' },
      ] },
      { id: 'transfers', title: 'النقل الدولي للبيانات', blocks: [
        { p: 'قد يعالج مقدمو خدماتنا البيانات في دول غير دولتك. وعند نقل البيانات الشخصية خارج المنطقة الاقتصادية الأوروبية أو المملكة المتحدة أو تركيا، نعتمد على ضمانات مناسبة مثل قرارات الكفاية أو البنود التعاقدية القياسية، وفق ما يقتضيه القانون المعمول به.' },
      ] },
      { id: 'security', title: 'الأمان', blocks: [
        { p: 'نطبق تدابير تقنية وتنظيمية لحماية البيانات الشخصية، منها الاتصالات المشفرة (HTTPS) وضوابط الوصول ومبدأ الحد الأدنى من الصلاحيات. لا يوجد نظام آمن تمامًا، لذا لا يمكننا ضمان الأمان المطلق. وإذا أثّر اختراق على حقوقك فسنُخطرك والجهة المختصة وفق ما يقتضيه القانون.' },
      ] },
      { id: 'your-rights', title: 'حقوقك', blocks: [
        { p: 'بحسب مكان إقامتك، قد يكون لك الحق في:' },
        { ul: [
          'معرفة ما إذا كنا نعالج بياناتك وطلب نسخة منها.',
          'تصحيح البيانات غير الدقيقة أو غير المكتملة.',
          'طلب حذف بياناتك أو تقييد استخدامها.',
          'الاعتراض على المعالجة القائمة على المصلحة المشروعة، بما في ذلك التسويق المباشر.',
          'الحصول على بياناتك بصيغة قابلة للنقل ومقروءة آليًا.',
          'سحب موافقتك في أي وقت دون التأثير على المعالجة التي تمت قبل السحب.',
          'تقديم شكوى إلى جهة حماية البيانات، مثل الهيئة التركية لحماية البيانات الشخصية (KVKK) أو الجهة الرقابية المحلية في الاتحاد الأوروبي أو المملكة المتحدة.',
        ] },
        { p: `لممارسة أي من هذه الحقوق، راسلنا على ${MAIL_REQ} بعنوان «Privacy request». قد نحتاج أولًا إلى التحقق من هويتك، ونسعى للرد خلال 30 يومًا.` },
      ] },
      { id: 'children', title: 'خصوصية الأطفال', blocks: [
        { p: 'The Vexia خدمة إخبارية عامة وغير موجهة للأطفال دون 16 عامًا. لا نجمع عن علم بيانات شخصية من الأطفال. وإذا كنت تعتقد أن طفلًا قدّم إلينا بيانات شخصية، فيُرجى التواصل معنا وسنحذفها.' },
      ] },
      { id: 'changes', title: 'التغييرات على هذه السياسة', blocks: [
        { p: 'قد نحدّث هذه السياسة من وقت لآخر. وعند إجراء تغييرات جوهرية، سنحدّث تاريخ «آخر تحديث» أعلى هذه الصفحة، وقد نرسل إشعارًا إضافيًا عند الاقتضاء. يُرجى مراجعتها دوريًا.' },
      ] },
      { id: 'contact', title: 'تواصل معنا', blocks: [
        { p: `هل لديك أسئلة حول هذه السياسة أو حول طريقة تعاملنا مع بياناتك؟ راسلنا على ${MAIL} أو زر صفحة [اتصل بنا](/contact).` },
      ] },
    ],
  },
};

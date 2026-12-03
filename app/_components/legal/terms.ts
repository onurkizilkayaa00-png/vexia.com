// Terms of Service içeriği (7 dil). Sayfa: app/[lang]/terms-of-service/page.tsx
import type { Locale } from '@/app/_components/i18n';
import type { LegalDoc } from './render';

const MAIL = '[info@thevexia.com](mailto:info@thevexia.com)';
const MAIL_RM = '[info@thevexia.com](mailto:info@thevexia.com?subject=Content%20removal%20request)';

export const TERMS: Record<Locale, LegalDoc> = {
  en: {
    metaTitle: 'Terms of Service | The Vexia',
    metaDescription: 'The terms that apply when you use thevexia.com, including content, acceptable use and liability.',
    eyebrow: 'Legal',
    title: 'Terms of Service',
    intro: 'The ground rules for using The Vexia: what we offer, what we expect from you, and where our responsibility ends.',
    updated: 'November 19, 2026',
    sections: [
      { id: 'acceptance', title: 'Acceptance of these terms', blocks: [
        { p: 'By accessing or using thevexia.com (the “Service”), you agree to these Terms of Service and to our [Privacy Policy](/privacy-policy). If you do not agree, please do not use the Service. If you use the Service on behalf of an organization, you confirm that you are authorized to accept these terms for it.' },
      ] },
      { id: 'the-service', title: 'What The Vexia is', blocks: [
        { p: 'The Vexia is a news summary service. We gather important stories from leading news outlets around the world, condense them into short, readable summaries and, where available, provide a longer version and a link to the original reporting.' },
        { callout: { title: 'Please note', text: 'The Vexia is a secondary source. Our summaries are based on reporting by other publishers. For critical decisions, and whenever precise wording matters, please read the original source that we link to.' } },
      ] },
      { id: 'using-the-service', title: 'Using the Service', blocks: [
        { p: 'You may use the Service for lawful, personal and non-commercial purposes. You agree not to:' },
        { ul: [
          'Copy, scrape, crawl or republish our content in bulk, or use automated tools to access the Service, without our written permission.',
          'Attempt to gain unauthorized access to the Service, other accounts, or our systems and networks.',
          'Introduce malware, probe for vulnerabilities, or interfere with the normal operation or performance of the Service.',
          'Use the Service to harass others, to infringe anyone’s rights, or to violate any applicable law.',
          'Misrepresent your identity or your affiliation with The Vexia.',
        ] },
      ] },
      { id: 'accounts', title: 'Accounts', blocks: [
        { p: `Some features may require an account. You are responsible for providing accurate information, keeping your credentials confidential and for all activity under your account. Tell us promptly at ${MAIL} if you suspect unauthorized use. We may suspend or close accounts that breach these terms.` },
      ] },
      { id: 'intellectual-property', title: 'Intellectual property and third-party content', blocks: [
        { p: 'The Vexia name, logos, design, layout and the way our content is selected and presented belong to The Vexia and are protected by intellectual property laws. You may share links to our pages and use short excerpts with attribution for fair, non-commercial purposes.' },
        { p: 'Our summaries refer to reporting published by third parties. The copyright and other rights in the original articles, images, video and trademarks remain with their respective owners, and we aim to credit and link to the original source. Embedded content, such as YouTube videos, is provided by the respective platform and is subject to its terms.' },
        { p: `If you are a rights holder and believe that content on the Service infringes your rights, please email ${MAIL_RM} with the subject “Content removal request”, the URL in question and a description of your rights. We will review it promptly.` },
      ] },
      { id: 'accuracy', title: 'Accuracy and no professional advice', blocks: [
        { p: 'We work hard to be fast and accurate, and we describe our standards on the [Editorial Standards](/editorial-standards) page. Nevertheless, news changes quickly and errors can occur, including in automated summaries. Content on the Service is provided for general information only. It is not legal, financial, medical, investment or other professional advice, and you should not rely on it as such.' },
      ] },
      { id: 'third-party-links', title: 'Third-party links and services', blocks: [
        { p: 'The Service contains links to websites and services that we do not own or control. We are not responsible for their content, availability, accuracy or privacy practices, and a link does not mean that we endorse them.' },
      ] },
      { id: 'feedback', title: 'Feedback', blocks: [
        { p: 'If you send us ideas, suggestions or corrections, you allow us to use them to improve the Service without obligation or compensation to you. We will not publish your personal details without your permission.' },
      ] },
      { id: 'disclaimers', title: 'Disclaimers', blocks: [
        { p: 'The Service is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy, completeness and non-infringement. We do not guarantee that the Service will be uninterrupted, secure or error-free.' },
      ] },
      { id: 'liability', title: 'Limitation of liability', blocks: [
        { p: 'To the fullest extent permitted by law, The Vexia and its owners, contributors and partners will not be liable for any indirect, incidental, special, consequential or punitive damages, or for loss of profits, data or goodwill, arising from your use of, or inability to use, the Service. Nothing in these terms limits liability that cannot be limited under applicable law.' },
      ] },
      { id: 'termination', title: 'Suspension and termination', blocks: [
        { p: 'We may suspend or restrict access to the Service at any time, with or without notice, if we reasonably believe that you have breached these terms or that your use creates risk or legal exposure. You may stop using the Service at any time.' },
      ] },
      { id: 'governing-law', title: 'Governing law', blocks: [
        { p: 'These terms are governed by the laws of the Republic of Türkiye. Any dispute that cannot be resolved amicably will be subject to the exclusive jurisdiction of the courts of Istanbul, without prejudice to any mandatory consumer rights that you may have in your country of residence.' },
      ] },
      { id: 'changes', title: 'Changes to these terms', blocks: [
        { p: 'We may revise these terms from time to time. The updated version will be posted on this page with a new “Last updated” date. Your continued use of the Service after a change means that you accept the revised terms.' },
      ] },
      { id: 'contact', title: 'Contact', blocks: [
        { p: `Questions about these terms? Email ${MAIL} or use our [Contact](/contact) page.` },
      ] },
    ],
  },

  tr: {
    metaTitle: 'Kullanım Koşulları | The Vexia',
    metaDescription: 'thevexia.com’u kullanırken geçerli olan içerik, kabul edilebilir kullanım ve sorumluluk koşulları.',
    eyebrow: 'Yasal',
    title: 'Kullanım Koşulları',
    intro: 'The Vexia’yı kullanmanın temel kuralları: ne sunduğumuz, sizden ne beklediğimiz ve sorumluluğumuzun nerede bittiği.',
    updated: '19 Kasım 2026',
    sections: [
      { id: 'acceptance', title: 'Koşulların kabulü', blocks: [
        { p: 'thevexia.com’a (“Hizmet”) erişerek veya Hizmet’i kullanarak bu Kullanım Koşulları’nı ve [Gizlilik Politikası](/privacy-policy)’nı kabul etmiş olursunuz. Kabul etmiyorsanız lütfen Hizmet’i kullanmayın. Hizmet’i bir kuruluş adına kullanıyorsanız, bu koşulları o kuruluş adına kabul etmeye yetkili olduğunuzu beyan edersiniz.' },
      ] },
      { id: 'the-service', title: 'The Vexia nedir', blocks: [
        { p: 'The Vexia bir haber özeti hizmetidir. Dünyanın önde gelen haber kuruluşlarındaki önemli haberleri toplar, kısa ve okunabilir özetlere dönüştürür ve mümkün olduğunda daha uzun bir versiyon ile asıl habere bağlantı sunarız.' },
        { callout: { title: 'Lütfen dikkat', text: 'The Vexia ikincil bir kaynaktır. Özetlerimiz başka yayıncıların haberlerine dayanır. Önemli kararlarda ve kesin ifadelerin önem taşıdığı her durumda lütfen bağlantı verdiğimiz asıl kaynağı okuyun.' } },
      ] },
      { id: 'using-the-service', title: 'Hizmet’in kullanımı', blocks: [
        { p: 'Hizmet’i yasal, kişisel ve ticari olmayan amaçlarla kullanabilirsiniz. Aşağıdakileri yapmamayı kabul edersiniz:' },
        { ul: [
          'Yazılı iznimiz olmadan içeriğimizi toplu olarak kopyalamak, kazımak, taramak veya yeniden yayımlamak ya da Hizmet’e erişmek için otomatik araçlar kullanmak.',
          'Hizmet’e, başka hesaplara veya sistem ve ağlarımıza yetkisiz erişim sağlamaya çalışmak.',
          'Kötü amaçlı yazılım yüklemek, güvenlik açığı aramak veya Hizmet’in normal işleyişine ya da performansına müdahale etmek.',
          'Hizmet’i başkalarını taciz etmek, herhangi birinin haklarını ihlal etmek veya yürürlükteki bir yasayı çiğnemek için kullanmak.',
          'Kimliğinizi veya The Vexia ile ilişkinizi yanlış göstermek.',
        ] },
      ] },
      { id: 'accounts', title: 'Hesaplar', blocks: [
        { p: `Bazı özellikler hesap gerektirebilir. Doğru bilgi vermekten, giriş bilgilerinizi gizli tutmaktan ve hesabınız altındaki tüm işlemlerden siz sorumlusunuz. Yetkisiz kullanımdan şüphelenirseniz derhal ${MAIL} adresinden bize bildirin. Bu koşulları ihlal eden hesapları askıya alabilir veya kapatabiliriz.` },
      ] },
      { id: 'intellectual-property', title: 'Fikrî mülkiyet ve üçüncü taraf içerikleri', blocks: [
        { p: 'The Vexia adı, logoları, tasarımı, sayfa düzeni ve içeriğimizin seçilip sunulma biçimi The Vexia’ya aittir ve fikrî mülkiyet mevzuatıyla korunur. Sayfalarımızın bağlantılarını paylaşabilir, kaynak göstererek adil ve ticari olmayan amaçlarla kısa alıntılar yapabilirsiniz.' },
        { p: 'Özetlerimiz üçüncü tarafların yayımladığı haberlere atıfta bulunur. Asıl makalelere, görsellere, videolara ve markalara ilişkin telif ve diğer haklar sahiplerine aittir; asıl kaynağı belirtmeyi ve bağlantı vermeyi amaçlarız. YouTube videoları gibi gömülü içerikler ilgili platform tarafından sağlanır ve o platformun koşullarına tabidir.' },
        { p: `Hak sahibiyseniz ve Hizmet’teki bir içeriğin haklarınızı ihlal ettiğini düşünüyorsanız, “Content removal request” konu başlığıyla, ilgili adresi ve haklarınıza dair açıklamayı içeren bir e-postayı ${MAIL_RM} adresine gönderin. Talebinizi hızla inceleriz.` },
      ] },
      { id: 'accuracy', title: 'Doğruluk ve profesyonel tavsiye niteliği taşımama', blocks: [
        { p: 'Hızlı ve doğru olmak için çok çalışıyoruz; ilkelerimizi [Yayın İlkeleri](/editorial-standards) sayfasında anlatıyoruz. Yine de haberler hızla değişir ve otomatik özetler dahil hatalar olabilir. Hizmet’teki içerikler yalnızca genel bilgilendirme amaçlıdır; hukuki, mali, tıbbi, yatırım veya başka bir profesyonel tavsiye niteliği taşımaz ve bu şekilde güvenilmemelidir.' },
      ] },
      { id: 'third-party-links', title: 'Üçüncü taraf bağlantıları ve hizmetleri', blocks: [
        { p: 'Hizmet, sahibi olmadığımız veya kontrol etmediğimiz sitelere ve hizmetlere bağlantılar içerir. Bunların içeriğinden, erişilebilirliğinden, doğruluğundan veya gizlilik uygulamalarından sorumlu değiliz; bir bağlantı vermemiz onları desteklediğimiz anlamına gelmez.' },
      ] },
      { id: 'feedback', title: 'Geri bildirim', blocks: [
        { p: 'Bize fikir, öneri veya düzeltme gönderirseniz, bunları size karşı bir yükümlülük veya ödeme olmaksızın Hizmet’i geliştirmek için kullanmamıza izin vermiş olursunuz. Kişisel bilgilerinizi izniniz olmadan yayımlamayız.' },
      ] },
      { id: 'disclaimers', title: 'Sorumluluk reddi', blocks: [
        { p: 'Hizmet “olduğu gibi” ve “mevcut olduğu şekilde” sunulur. Yasaların izin verdiği en geniş ölçüde; satılabilirlik, belirli bir amaca uygunluk, doğruluk, eksiksizlik ve hak ihlali olmaması dahil açık veya zımni her türlü garantiyi reddederiz. Hizmet’in kesintisiz, güvenli veya hatasız olacağını garanti etmeyiz.' },
      ] },
      { id: 'liability', title: 'Sorumluluğun sınırlandırılması', blocks: [
        { p: 'Yasaların izin verdiği en geniş ölçüde The Vexia ile sahipleri, katkıda bulunanları ve iş ortakları; Hizmet’i kullanmanızdan veya kullanamamanızdan doğan dolaylı, arızi, özel, sonuç olarak ortaya çıkan veya cezai zararlardan ya da kâr, veri veya itibar kaybından sorumlu tutulamaz. Bu koşullardaki hiçbir hüküm, yürürlükteki mevzuata göre sınırlandırılamayacak sorumluluğu sınırlamaz.' },
      ] },
      { id: 'termination', title: 'Askıya alma ve sona erdirme', blocks: [
        { p: 'Bu koşulları ihlal ettiğinize veya kullanımınızın risk ya da hukuki sorun doğurduğuna makul olarak inanırsak, Hizmet’e erişiminizi önceden bildirimde bulunarak veya bulunmaksızın askıya alabilir ya da kısıtlayabiliriz. Hizmet’i kullanmayı istediğiniz zaman bırakabilirsiniz.' },
      ] },
      { id: 'governing-law', title: 'Uygulanacak hukuk', blocks: [
        { p: 'Bu koşullar Türkiye Cumhuriyeti kanunlarına tabidir. Dostane yollarla çözülemeyen uyuşmazlıklarda, ikamet ettiğiniz ülkede sahip olabileceğiniz emredici tüketici hakları saklı kalmak kaydıyla, İstanbul mahkemeleri münhasıran yetkilidir.' },
      ] },
      { id: 'changes', title: 'Koşullardaki değişiklikler', blocks: [
        { p: 'Bu koşulları zaman zaman güncelleyebiliriz. Güncel versiyon yeni bir “Son güncelleme” tarihiyle bu sayfada yayımlanır. Bir değişiklikten sonra Hizmet’i kullanmaya devam etmeniz, güncellenmiş koşulları kabul ettiğiniz anlamına gelir.' },
      ] },
      { id: 'contact', title: 'İletişim', blocks: [
        { p: `Bu koşullarla ilgili sorularınız mı var? ${MAIL} adresine yazın ya da [İletişim](/contact) sayfamızı kullanın.` },
      ] },
    ],
  },

  de: {
    metaTitle: 'Nutzungsbedingungen | The Vexia',
    metaDescription: 'Die Bedingungen für die Nutzung von thevexia.com, einschließlich Inhalten, zulässiger Nutzung und Haftung.',
    eyebrow: 'Rechtliches',
    title: 'Nutzungsbedingungen',
    intro: 'Die Grundregeln für die Nutzung von The Vexia: was wir bieten, was wir von Ihnen erwarten und wo unsere Verantwortung endet.',
    updated: '19. November 2026',
    sections: [
      { id: 'acceptance', title: 'Annahme dieser Bedingungen', blocks: [
        { p: 'Mit dem Zugriff auf oder der Nutzung von thevexia.com (der „Dienst“) stimmen Sie diesen Nutzungsbedingungen und unserer [Datenschutzerklärung](/privacy-policy) zu. Wenn Sie nicht zustimmen, nutzen Sie den Dienst bitte nicht. Nutzen Sie den Dienst im Namen einer Organisation, bestätigen Sie, dass Sie befugt sind, diese Bedingungen für sie anzunehmen.' },
      ] },
      { id: 'the-service', title: 'Was The Vexia ist', blocks: [
        { p: 'The Vexia ist ein Nachrichten-Zusammenfassungsdienst. Wir sammeln wichtige Meldungen führender Nachrichtenmedien weltweit, fassen sie kurz und verständlich zusammen und bieten, sofern verfügbar, eine längere Fassung sowie einen Link zur Originalberichterstattung.' },
        { callout: { title: 'Bitte beachten', text: 'The Vexia ist eine Sekundärquelle. Unsere Zusammenfassungen beruhen auf Berichten anderer Verlage. Lesen Sie bei wichtigen Entscheidungen und immer dann, wenn es auf den genauen Wortlaut ankommt, bitte die verlinkte Originalquelle.' } },
      ] },
      { id: 'using-the-service', title: 'Nutzung des Dienstes', blocks: [
        { p: 'Sie dürfen den Dienst für rechtmäßige, persönliche und nicht kommerzielle Zwecke nutzen. Sie verpflichten sich, Folgendes zu unterlassen:' },
        { ul: [
          'Unsere Inhalte ohne schriftliche Genehmigung massenhaft zu kopieren, auszulesen, zu crawlen oder erneut zu veröffentlichen oder automatisierte Werkzeuge für den Zugriff zu verwenden.',
          'Unbefugten Zugriff auf den Dienst, andere Konten oder unsere Systeme und Netzwerke zu versuchen.',
          'Schadsoftware einzuschleusen, nach Sicherheitslücken zu suchen oder den normalen Betrieb bzw. die Leistung des Dienstes zu stören.',
          'Den Dienst zu nutzen, um andere zu belästigen, Rechte Dritter zu verletzen oder gegen geltendes Recht zu verstoßen.',
          'Ihre Identität oder Ihre Verbindung zu The Vexia falsch darzustellen.',
        ] },
      ] },
      { id: 'accounts', title: 'Konten', blocks: [
        { p: `Für einige Funktionen kann ein Konto erforderlich sein. Sie sind verantwortlich für korrekte Angaben, die Geheimhaltung Ihrer Zugangsdaten und alle Aktivitäten unter Ihrem Konto. Informieren Sie uns umgehend unter ${MAIL}, wenn Sie eine unbefugte Nutzung vermuten. Wir können Konten sperren oder schließen, die gegen diese Bedingungen verstoßen.` },
      ] },
      { id: 'intellectual-property', title: 'Geistiges Eigentum und Inhalte Dritter', blocks: [
        { p: 'Der Name The Vexia, Logos, Design, Layout sowie die Art, wie unsere Inhalte ausgewählt und präsentiert werden, gehören The Vexia und sind durch Gesetze zum geistigen Eigentum geschützt. Sie dürfen Links zu unseren Seiten teilen und kurze Auszüge mit Quellenangabe für faire, nicht kommerzielle Zwecke verwenden.' },
        { p: 'Unsere Zusammenfassungen beziehen sich auf Berichte Dritter. Urheber- und sonstige Rechte an Originalartikeln, Bildern, Videos und Marken verbleiben bei den jeweiligen Inhabern; wir bemühen uns, die Originalquelle zu nennen und zu verlinken. Eingebettete Inhalte wie YouTube-Videos werden von der jeweiligen Plattform bereitgestellt und unterliegen deren Bedingungen.' },
        { p: `Wenn Sie Rechteinhaber sind und glauben, dass Inhalte des Dienstes Ihre Rechte verletzen, senden Sie bitte eine E-Mail an ${MAIL_RM} mit dem Betreff „Content removal request“, der betreffenden URL und einer Beschreibung Ihrer Rechte. Wir prüfen Ihr Anliegen umgehend.` },
      ] },
      { id: 'accuracy', title: 'Genauigkeit und keine fachliche Beratung', blocks: [
        { p: 'Wir arbeiten hart daran, schnell und genau zu sein, und beschreiben unsere Grundsätze auf der Seite [Redaktionelle Standards](/editorial-standards). Dennoch ändern sich Nachrichten schnell, und es können Fehler auftreten, auch in automatisierten Zusammenfassungen. Die Inhalte dienen nur der allgemeinen Information und stellen keine Rechts-, Finanz-, Medizin-, Anlage- oder sonstige fachliche Beratung dar.' },
      ] },
      { id: 'third-party-links', title: 'Links und Dienste Dritter', blocks: [
        { p: 'Der Dienst enthält Links zu Websites und Diensten, die wir weder besitzen noch kontrollieren. Für deren Inhalte, Verfügbarkeit, Richtigkeit oder Datenschutzpraktiken sind wir nicht verantwortlich; ein Link bedeutet keine Billigung.' },
      ] },
      { id: 'feedback', title: 'Feedback', blocks: [
        { p: 'Wenn Sie uns Ideen, Vorschläge oder Korrekturen senden, erlauben Sie uns, diese ohne Verpflichtung oder Vergütung zur Verbesserung des Dienstes zu nutzen. Ihre persönlichen Daten veröffentlichen wir nicht ohne Ihre Zustimmung.' },
      ] },
      { id: 'disclaimers', title: 'Gewährleistungsausschluss', blocks: [
        { p: 'Der Dienst wird „wie besehen“ und „wie verfügbar“ bereitgestellt. Soweit gesetzlich zulässig, schließen wir alle ausdrücklichen oder stillschweigenden Gewährleistungen aus, einschließlich Marktgängigkeit, Eignung für einen bestimmten Zweck, Richtigkeit, Vollständigkeit und Nichtverletzung von Rechten. Wir garantieren nicht, dass der Dienst unterbrechungsfrei, sicher oder fehlerfrei ist.' },
      ] },
      { id: 'liability', title: 'Haftungsbeschränkung', blocks: [
        { p: 'Soweit gesetzlich zulässig, haften The Vexia sowie ihre Eigentümer, Mitwirkenden und Partner nicht für indirekte, zufällige, besondere, Folge- oder Strafschäden oder für entgangenen Gewinn, Daten- oder Imageverluste, die aus der Nutzung oder Nichtnutzbarkeit des Dienstes entstehen. Keine Bestimmung dieser Bedingungen beschränkt eine Haftung, die nach geltendem Recht nicht beschränkt werden kann.' },
      ] },
      { id: 'termination', title: 'Sperrung und Beendigung', blocks: [
        { p: 'Wir können den Zugang zum Dienst jederzeit mit oder ohne Ankündigung sperren oder einschränken, wenn wir begründet annehmen, dass Sie gegen diese Bedingungen verstoßen haben oder Ihre Nutzung Risiken oder rechtliche Probleme verursacht. Sie können die Nutzung jederzeit beenden.' },
      ] },
      { id: 'governing-law', title: 'Anwendbares Recht', blocks: [
        { p: 'Für diese Bedingungen gilt das Recht der Republik Türkei. Für Streitigkeiten, die nicht gütlich beigelegt werden können, sind ausschließlich die Gerichte in Istanbul zuständig, unbeschadet zwingender Verbraucherrechte, die Ihnen in Ihrem Wohnsitzland zustehen.' },
      ] },
      { id: 'changes', title: 'Änderungen dieser Bedingungen', blocks: [
        { p: 'Wir können diese Bedingungen von Zeit zu Zeit überarbeiten. Die aktualisierte Fassung wird mit einem neuen Datum „Zuletzt aktualisiert“ auf dieser Seite veröffentlicht. Wenn Sie den Dienst nach einer Änderung weiter nutzen, akzeptieren Sie die überarbeiteten Bedingungen.' },
      ] },
      { id: 'contact', title: 'Kontakt', blocks: [
        { p: `Fragen zu diesen Bedingungen? Schreiben Sie an ${MAIL} oder nutzen Sie unsere [Kontaktseite](/contact).` },
      ] },
    ],
  },

  fr: {
    metaTitle: "Conditions d'utilisation | The Vexia",
    metaDescription: "Les conditions applicables à l'utilisation de thevexia.com : contenus, usage acceptable et responsabilité.",
    eyebrow: 'Mentions légales',
    title: "Conditions d'utilisation",
    intro: 'Les règles de base pour utiliser The Vexia : ce que nous proposons, ce que nous attendons de vous et les limites de notre responsabilité.',
    updated: '19 novembre 2026',
    sections: [
      { id: 'acceptance', title: 'Acceptation des conditions', blocks: [
        { p: 'En accédant à thevexia.com (le « Service ») ou en l’utilisant, vous acceptez les présentes conditions d’utilisation ainsi que notre [Politique de confidentialité](/privacy-policy). Si vous ne les acceptez pas, merci de ne pas utiliser le Service. Si vous l’utilisez pour le compte d’une organisation, vous confirmez être habilité à accepter ces conditions en son nom.' },
      ] },
      { id: 'the-service', title: 'Ce qu’est The Vexia', blocks: [
        { p: 'The Vexia est un service de résumés d’actualité. Nous rassemblons les informations importantes des grands médias du monde entier, les condensons en résumés courts et lisibles et, lorsque c’est possible, proposons une version longue et un lien vers l’article d’origine.' },
        { callout: { title: 'À noter', text: 'The Vexia est une source secondaire. Nos résumés reposent sur le travail d’autres éditeurs. Pour toute décision importante, et chaque fois que la formulation exacte compte, lisez la source d’origine vers laquelle nous renvoyons.' } },
      ] },
      { id: 'using-the-service', title: 'Utilisation du Service', blocks: [
        { p: 'Vous pouvez utiliser le Service à des fins licites, personnelles et non commerciales. Vous vous engagez à ne pas :' },
        { ul: [
          'copier, extraire, explorer ou republier nos contenus en masse, ni utiliser d’outils automatisés pour accéder au Service, sans notre autorisation écrite ;',
          'tenter d’accéder sans autorisation au Service, à d’autres comptes ou à nos systèmes et réseaux ;',
          'introduire des logiciels malveillants, rechercher des vulnérabilités ou perturber le fonctionnement normal ou les performances du Service ;',
          'utiliser le Service pour harceler autrui, porter atteinte aux droits de quiconque ou enfreindre la loi applicable ;',
          'usurper une identité ou présenter faussement votre lien avec The Vexia.',
        ] },
      ] },
      { id: 'accounts', title: 'Comptes', blocks: [
        { p: `Certaines fonctionnalités peuvent nécessiter un compte. Vous êtes responsable de l’exactitude des informations fournies, de la confidentialité de vos identifiants et de toute activité effectuée avec votre compte. Prévenez-nous rapidement à ${MAIL} en cas d’utilisation non autorisée. Nous pouvons suspendre ou fermer les comptes qui enfreignent ces conditions.` },
      ] },
      { id: 'intellectual-property', title: 'Propriété intellectuelle et contenus de tiers', blocks: [
        { p: 'Le nom The Vexia, les logos, le design, la mise en page et la manière dont nos contenus sont sélectionnés et présentés appartiennent à The Vexia et sont protégés par le droit de la propriété intellectuelle. Vous pouvez partager des liens vers nos pages et utiliser de courts extraits, avec mention de la source, à des fins loyales et non commerciales.' },
        { p: 'Nos résumés font référence à des articles publiés par des tiers. Les droits d’auteur et autres droits sur les articles, images, vidéos et marques d’origine restent la propriété de leurs titulaires ; nous nous efforçons de citer la source et d’y renvoyer. Les contenus intégrés, comme les vidéos YouTube, sont fournis par la plateforme concernée et soumis à ses conditions.' },
        { p: `Si vous êtes titulaire de droits et estimez qu’un contenu du Service y porte atteinte, écrivez à ${MAIL_RM} avec l’objet « Content removal request », l’URL concernée et une description de vos droits. Nous examinerons votre demande rapidement.` },
      ] },
      { id: 'accuracy', title: 'Exactitude et absence de conseil professionnel', blocks: [
        { p: 'Nous travaillons dur pour être rapides et exacts, et nous décrivons nos principes sur la page [Charte éditoriale](/editorial-standards). L’actualité évolue toutefois vite et des erreurs peuvent survenir, y compris dans les résumés automatisés. Les contenus du Service sont fournis à titre d’information générale et ne constituent pas un conseil juridique, financier, médical, en investissement ou autre.' },
      ] },
      { id: 'third-party-links', title: 'Liens et services de tiers', blocks: [
        { p: 'Le Service contient des liens vers des sites et services que nous ne possédons ni ne contrôlons. Nous ne sommes pas responsables de leur contenu, de leur disponibilité, de leur exactitude ou de leurs pratiques en matière de vie privée, et un lien ne vaut pas approbation.' },
      ] },
      { id: 'feedback', title: 'Commentaires', blocks: [
        { p: 'Si vous nous envoyez des idées, suggestions ou corrections, vous nous autorisez à les utiliser pour améliorer le Service, sans obligation ni rémunération. Nous ne publierons pas vos informations personnelles sans votre accord.' },
      ] },
      { id: 'disclaimers', title: 'Exclusion de garanties', blocks: [
        { p: 'Le Service est fourni « en l’état » et « selon disponibilité ». Dans toute la mesure permise par la loi, nous excluons toute garantie, expresse ou implicite, notamment de qualité marchande, d’adéquation à un usage particulier, d’exactitude, d’exhaustivité et d’absence de contrefaçon. Nous ne garantissons pas que le Service sera ininterrompu, sécurisé ou exempt d’erreurs.' },
      ] },
      { id: 'liability', title: 'Limitation de responsabilité', blocks: [
        { p: 'Dans toute la mesure permise par la loi, The Vexia, ses propriétaires, contributeurs et partenaires ne sauraient être tenus responsables des dommages indirects, accessoires, spéciaux, consécutifs ou punitifs, ni de toute perte de bénéfices, de données ou de réputation, résultant de l’utilisation ou de l’impossibilité d’utiliser le Service. Rien dans ces conditions ne limite une responsabilité qui ne peut l’être en vertu de la loi applicable.' },
      ] },
      { id: 'termination', title: 'Suspension et résiliation', blocks: [
        { p: 'Nous pouvons suspendre ou restreindre l’accès au Service à tout moment, avec ou sans préavis, si nous estimons raisonnablement que vous avez enfreint ces conditions ou que votre utilisation crée un risque ou une exposition juridique. Vous pouvez cesser d’utiliser le Service à tout moment.' },
      ] },
      { id: 'governing-law', title: 'Droit applicable', blocks: [
        { p: 'Les présentes conditions sont régies par le droit de la République de Türkiye. Tout litige qui ne peut être résolu à l’amiable relève de la compétence exclusive des tribunaux d’Istanbul, sans préjudice des droits impératifs dont vous bénéficiez en tant que consommateur dans votre pays de résidence.' },
      ] },
      { id: 'changes', title: 'Modifications des conditions', blocks: [
        { p: 'Nous pouvons réviser ces conditions de temps à autre. La version mise à jour sera publiée sur cette page avec une nouvelle date de « Dernière mise à jour ». En continuant à utiliser le Service après une modification, vous acceptez les conditions révisées.' },
      ] },
      { id: 'contact', title: 'Contact', blocks: [
        { p: `Une question sur ces conditions ? Écrivez à ${MAIL} ou utilisez notre page [Contact](/contact).` },
      ] },
    ],
  },

  es: {
    metaTitle: 'Términos del servicio | The Vexia',
    metaDescription: 'Los términos que se aplican al usar thevexia.com, incluidos el contenido, el uso aceptable y la responsabilidad.',
    eyebrow: 'Legal',
    title: 'Términos del servicio',
    intro: 'Las reglas básicas para usar The Vexia: qué ofrecemos, qué esperamos de ti y dónde termina nuestra responsabilidad.',
    updated: '19 de noviembre de 2026',
    sections: [
      { id: 'acceptance', title: 'Aceptación de estos términos', blocks: [
        { p: 'Al acceder o utilizar thevexia.com (el «Servicio»), aceptas estos Términos del servicio y nuestra [Política de privacidad](/privacy-policy). Si no estás de acuerdo, no utilices el Servicio. Si lo usas en nombre de una organización, confirmas que estás autorizado a aceptar estos términos en su nombre.' },
      ] },
      { id: 'the-service', title: 'Qué es The Vexia', blocks: [
        { p: 'The Vexia es un servicio de resúmenes de noticias. Reunimos historias importantes de los principales medios del mundo, las condensamos en resúmenes breves y legibles y, cuando es posible, ofrecemos una versión más larga y un enlace a la información original.' },
        { callout: { title: 'Ten en cuenta', text: 'The Vexia es una fuente secundaria. Nuestros resúmenes se basan en la información de otros editores. Para decisiones importantes, y siempre que la redacción exacta importe, lee la fuente original que enlazamos.' } },
      ] },
      { id: 'using-the-service', title: 'Uso del Servicio', blocks: [
        { p: 'Puedes usar el Servicio con fines lícitos, personales y no comerciales. Te comprometes a no:' },
        { ul: [
          'Copiar, extraer, rastrear o republicar nuestro contenido de forma masiva, ni usar herramientas automatizadas para acceder al Servicio, sin nuestro permiso por escrito.',
          'Intentar acceder sin autorización al Servicio, a otras cuentas o a nuestros sistemas y redes.',
          'Introducir malware, buscar vulnerabilidades o interferir en el funcionamiento o el rendimiento normal del Servicio.',
          'Usar el Servicio para acosar a otras personas, vulnerar derechos ajenos o infringir la ley aplicable.',
          'Falsear tu identidad o tu vínculo con The Vexia.',
        ] },
      ] },
      { id: 'accounts', title: 'Cuentas', blocks: [
        { p: `Algunas funciones pueden requerir una cuenta. Eres responsable de facilitar información veraz, mantener la confidencialidad de tus credenciales y de toda la actividad realizada con tu cuenta. Avísanos de inmediato en ${MAIL} si sospechas un uso no autorizado. Podemos suspender o cerrar las cuentas que incumplan estos términos.` },
      ] },
      { id: 'intellectual-property', title: 'Propiedad intelectual y contenido de terceros', blocks: [
        { p: 'El nombre The Vexia, los logotipos, el diseño, la maquetación y la forma en que seleccionamos y presentamos el contenido pertenecen a The Vexia y están protegidos por las leyes de propiedad intelectual. Puedes compartir enlaces a nuestras páginas y usar extractos breves, citando la fuente, con fines legítimos y no comerciales.' },
        { p: 'Nuestros resúmenes hacen referencia a informaciones publicadas por terceros. Los derechos de autor y demás derechos sobre los artículos, imágenes, vídeos y marcas originales pertenecen a sus titulares; procuramos citar y enlazar la fuente original. El contenido integrado, como los vídeos de YouTube, lo proporciona la plataforma correspondiente y está sujeto a sus condiciones.' },
        { p: `Si eres titular de derechos y crees que algún contenido del Servicio los vulnera, escribe a ${MAIL_RM} con el asunto «Content removal request», la URL en cuestión y una descripción de tus derechos. Lo revisaremos con rapidez.` },
      ] },
      { id: 'accuracy', title: 'Exactitud y ausencia de asesoramiento profesional', blocks: [
        { p: 'Trabajamos para ser rápidos y precisos, y describimos nuestros principios en la página de [Normas editoriales](/editorial-standards). Aun así, las noticias cambian con rapidez y pueden producirse errores, también en los resúmenes automatizados. El contenido del Servicio es solo información general y no constituye asesoramiento jurídico, financiero, médico, de inversión ni profesional de ningún tipo.' },
      ] },
      { id: 'third-party-links', title: 'Enlaces y servicios de terceros', blocks: [
        { p: 'El Servicio contiene enlaces a sitios y servicios que no son de nuestra propiedad ni están bajo nuestro control. No somos responsables de su contenido, disponibilidad, exactitud ni prácticas de privacidad, y un enlace no implica respaldo.' },
      ] },
      { id: 'feedback', title: 'Comentarios', blocks: [
        { p: 'Si nos envías ideas, sugerencias o correcciones, nos permites usarlas para mejorar el Servicio sin obligación ni compensación alguna. No publicaremos tus datos personales sin tu permiso.' },
      ] },
      { id: 'disclaimers', title: 'Exención de garantías', blocks: [
        { p: 'El Servicio se ofrece «tal cual» y «según disponibilidad». En la máxima medida permitida por la ley, excluimos toda garantía, expresa o implícita, incluidas las de comerciabilidad, idoneidad para un fin concreto, exactitud, integridad y no infracción. No garantizamos que el Servicio sea ininterrumpido, seguro o libre de errores.' },
      ] },
      { id: 'liability', title: 'Limitación de responsabilidad', blocks: [
        { p: 'En la máxima medida permitida por la ley, The Vexia y sus propietarios, colaboradores y socios no serán responsables de daños indirectos, incidentales, especiales, consecuentes o punitivos, ni de la pérdida de beneficios, datos o reputación, derivados del uso o la imposibilidad de usar el Servicio. Nada de lo dispuesto en estos términos limita la responsabilidad que no pueda limitarse según la ley aplicable.' },
      ] },
      { id: 'termination', title: 'Suspensión y cancelación', blocks: [
        { p: 'Podemos suspender o restringir el acceso al Servicio en cualquier momento, con o sin previo aviso, si creemos razonablemente que has incumplido estos términos o que tu uso genera riesgos o problemas legales. Puedes dejar de usar el Servicio cuando quieras.' },
      ] },
      { id: 'governing-law', title: 'Ley aplicable', blocks: [
        { p: 'Estos términos se rigen por las leyes de la República de Türkiye. Cualquier controversia que no pueda resolverse amistosamente se someterá a la jurisdicción exclusiva de los tribunales de Estambul, sin perjuicio de los derechos imperativos que puedas tener como consumidor en tu país de residencia.' },
      ] },
      { id: 'changes', title: 'Cambios en estos términos', blocks: [
        { p: 'Podemos revisar estos términos periódicamente. La versión actualizada se publicará en esta página con una nueva fecha de «Última actualización». Si sigues usando el Servicio después de un cambio, aceptas los términos revisados.' },
      ] },
      { id: 'contact', title: 'Contacto', blocks: [
        { p: `¿Tienes preguntas sobre estos términos? Escribe a ${MAIL} o usa nuestra página de [Contacto](/contact).` },
      ] },
    ],
  },

  pt: {
    metaTitle: 'Termos de serviço | The Vexia',
    metaDescription: 'Os termos que se aplicam ao uso do thevexia.com, incluindo conteúdo, uso aceitável e responsabilidade.',
    eyebrow: 'Jurídico',
    title: 'Termos de serviço',
    intro: 'As regras básicas para usar a The Vexia: o que oferecemos, o que esperamos de você e onde termina a nossa responsabilidade.',
    updated: '19 de novembro de 2026',
    sections: [
      { id: 'acceptance', title: 'Aceitação destes termos', blocks: [
        { p: 'Ao acessar ou usar o thevexia.com (o “Serviço”), você concorda com estes Termos de serviço e com a nossa [Política de privacidade](/privacy-policy). Se não concordar, não use o Serviço. Se usar o Serviço em nome de uma organização, você confirma ter autorização para aceitar estes termos por ela.' },
      ] },
      { id: 'the-service', title: 'O que é a The Vexia', blocks: [
        { p: 'A The Vexia é um serviço de resumos de notícias. Reunimos histórias importantes dos principais veículos do mundo, condensamos em resumos curtos e fáceis de ler e, quando disponível, oferecemos uma versão mais longa e um link para a reportagem original.' },
        { callout: { title: 'Atenção', text: 'A The Vexia é uma fonte secundária. Nossos resumos se baseiam em reportagens de outros veículos. Em decisões importantes, e sempre que a redação exata importar, leia a fonte original que indicamos.' } },
      ] },
      { id: 'using-the-service', title: 'Uso do Serviço', blocks: [
        { p: 'Você pode usar o Serviço para fins lícitos, pessoais e não comerciais. Você concorda em não:' },
        { ul: [
          'Copiar, extrair, rastrear ou republicar nosso conteúdo em massa, nem usar ferramentas automatizadas para acessar o Serviço, sem nossa autorização por escrito.',
          'Tentar obter acesso não autorizado ao Serviço, a outras contas ou aos nossos sistemas e redes.',
          'Introduzir malware, procurar vulnerabilidades ou interferir no funcionamento ou desempenho normal do Serviço.',
          'Usar o Serviço para assediar outras pessoas, violar direitos de terceiros ou infringir a legislação aplicável.',
          'Falsear sua identidade ou sua relação com a The Vexia.',
        ] },
      ] },
      { id: 'accounts', title: 'Contas', blocks: [
        { p: `Alguns recursos podem exigir uma conta. Você é responsável por fornecer informações corretas, manter suas credenciais em sigilo e por toda atividade realizada na sua conta. Avise-nos imediatamente pelo ${MAIL} se suspeitar de uso não autorizado. Podemos suspender ou encerrar contas que violem estes termos.` },
      ] },
      { id: 'intellectual-property', title: 'Propriedade intelectual e conteúdo de terceiros', blocks: [
        { p: 'O nome The Vexia, logotipos, design, layout e a forma como nosso conteúdo é selecionado e apresentado pertencem à The Vexia e são protegidos pelas leis de propriedade intelectual. Você pode compartilhar links para nossas páginas e usar trechos curtos, com crédito, para fins legítimos e não comerciais.' },
        { p: 'Nossos resumos fazem referência a reportagens publicadas por terceiros. Os direitos autorais e demais direitos sobre artigos, imagens, vídeos e marcas originais continuam com seus titulares; procuramos dar crédito e apontar para a fonte original. Conteúdos incorporados, como vídeos do YouTube, são fornecidos pela respectiva plataforma e estão sujeitos aos termos dela.' },
        { p: `Se você é titular de direitos e acredita que algum conteúdo do Serviço os viola, envie um e-mail para ${MAIL_RM} com o assunto “Content removal request”, o endereço em questão e uma descrição dos seus direitos. Analisaremos o pedido rapidamente.` },
      ] },
      { id: 'accuracy', title: 'Precisão e ausência de aconselhamento profissional', blocks: [
        { p: 'Trabalhamos para ser rápidos e precisos e descrevemos nossos princípios na página [Normas editoriais](/editorial-standards). Ainda assim, as notícias mudam rápido e erros podem ocorrer, inclusive em resumos automatizados. O conteúdo do Serviço é apenas informativo e não constitui aconselhamento jurídico, financeiro, médico, de investimento ou profissional de qualquer tipo.' },
      ] },
      { id: 'third-party-links', title: 'Links e serviços de terceiros', blocks: [
        { p: 'O Serviço contém links para sites e serviços que não são nossos nem controlamos. Não somos responsáveis pelo conteúdo, disponibilidade, precisão ou práticas de privacidade deles, e um link não significa endosso.' },
      ] },
      { id: 'feedback', title: 'Sugestões', blocks: [
        { p: 'Se você nos enviar ideias, sugestões ou correções, permite que as usemos para melhorar o Serviço, sem obrigação ou remuneração. Não publicaremos seus dados pessoais sem sua permissão.' },
      ] },
      { id: 'disclaimers', title: 'Isenção de garantias', blocks: [
        { p: 'O Serviço é oferecido “no estado em que se encontra” e “conforme disponível”. Na máxima extensão permitida por lei, excluímos todas as garantias, expressas ou implícitas, incluindo comerciabilidade, adequação a um fim específico, precisão, completude e não violação. Não garantimos que o Serviço será ininterrupto, seguro ou livre de erros.' },
      ] },
      { id: 'liability', title: 'Limitação de responsabilidade', blocks: [
        { p: 'Na máxima extensão permitida por lei, a The Vexia e seus proprietários, colaboradores e parceiros não serão responsáveis por danos indiretos, incidentais, especiais, consequenciais ou punitivos, nem por perda de lucros, dados ou reputação, decorrentes do uso ou da impossibilidade de uso do Serviço. Nada nestes termos limita responsabilidades que não possam ser limitadas pela lei aplicável.' },
      ] },
      { id: 'termination', title: 'Suspensão e encerramento', blocks: [
        { p: 'Podemos suspender ou restringir o acesso ao Serviço a qualquer momento, com ou sem aviso, se acreditarmos razoavelmente que você violou estes termos ou que seu uso gera risco ou exposição jurídica. Você pode deixar de usar o Serviço quando quiser.' },
      ] },
      { id: 'governing-law', title: 'Lei aplicável', blocks: [
        { p: 'Estes termos são regidos pelas leis da República da Türkiye. Qualquer disputa que não possa ser resolvida amigavelmente ficará sujeita à jurisdição exclusiva dos tribunais de Istambul, sem prejuízo dos direitos obrigatórios de consumidor que você possa ter no seu país de residência.' },
      ] },
      { id: 'changes', title: 'Alterações destes termos', blocks: [
        { p: 'Podemos revisar estes termos periodicamente. A versão atualizada será publicada nesta página com uma nova data de “Última atualização”. Ao continuar usando o Serviço após uma alteração, você aceita os termos revisados.' },
      ] },
      { id: 'contact', title: 'Contato', blocks: [
        { p: `Dúvidas sobre estes termos? Escreva para ${MAIL} ou use nossa página de [Contato](/contact).` },
      ] },
    ],
  },

  ar: {
    metaTitle: 'شروط الخدمة | The Vexia',
    metaDescription: 'الشروط التي تنطبق عند استخدام thevexia.com، بما في ذلك المحتوى والاستخدام المقبول والمسؤولية.',
    eyebrow: 'قانوني',
    title: 'شروط الخدمة',
    intro: 'القواعد الأساسية لاستخدام The Vexia: ما نقدمه، وما نتوقعه منك، وأين تنتهي مسؤوليتنا.',
    updated: '19 نوفمبر 2026',
    sections: [
      { id: 'acceptance', title: 'قبول هذه الشروط', blocks: [
        { p: 'بدخولك إلى thevexia.com («الخدمة») أو استخدامه، فإنك توافق على شروط الخدمة هذه وعلى [سياسة الخصوصية](/privacy-policy). إذا لم توافق، فيُرجى عدم استخدام الخدمة. وإذا كنت تستخدم الخدمة نيابةً عن جهة ما، فإنك تؤكد أنك مخوّل بقبول هذه الشروط باسمها.' },
      ] },
      { id: 'the-service', title: 'ما هي The Vexia', blocks: [
        { p: 'The Vexia خدمة لتلخيص الأخبار. نجمع القصص المهمة من أبرز المؤسسات الإخبارية حول العالم، ونختصرها في ملخصات قصيرة سهلة القراءة، ونقدم عند الإمكان نسخة أطول ورابطًا إلى التقرير الأصلي.' },
        { callout: { title: 'يُرجى الانتباه', text: 'The Vexia مصدر ثانوي، وتعتمد ملخصاتنا على تقارير ناشرين آخرين. عند اتخاذ قرارات مهمة، وكلما كانت الصياغة الدقيقة مهمة، يُرجى قراءة المصدر الأصلي الذي نرتبط به.' } },
      ] },
      { id: 'using-the-service', title: 'استخدام الخدمة', blocks: [
        { p: 'يجوز لك استخدام الخدمة لأغراض مشروعة وشخصية وغير تجارية. وتوافق على عدم القيام بما يلي:' },
        { ul: [
          'نسخ محتوانا أو استخراجه أو الزحف إليه أو إعادة نشره بشكل جماعي، أو استخدام أدوات آلية للوصول إلى الخدمة، دون إذن كتابي منا.',
          'محاولة الوصول غير المصرح به إلى الخدمة أو إلى حسابات أخرى أو إلى أنظمتنا وشبكاتنا.',
          'إدخال برمجيات خبيثة أو البحث عن ثغرات أو التدخل في التشغيل الطبيعي للخدمة أو أدائها.',
          'استخدام الخدمة لمضايقة الآخرين أو انتهاك حقوق أي شخص أو مخالفة القانون المعمول به.',
          'تقديم معلومات مضللة عن هويتك أو عن صلتك بـ The Vexia.',
        ] },
      ] },
      { id: 'accounts', title: 'الحسابات', blocks: [
        { p: `قد تتطلب بعض الميزات حسابًا. أنت مسؤول عن تقديم معلومات صحيحة والحفاظ على سرية بيانات الدخول وعن كل نشاط يتم عبر حسابك. أبلغنا فورًا على ${MAIL} إذا اشتبهت في استخدام غير مصرح به. ويجوز لنا تعليق الحسابات المخالفة لهذه الشروط أو إغلاقها.` },
      ] },
      { id: 'intellectual-property', title: 'الملكية الفكرية ومحتوى الأطراف الثالثة', blocks: [
        { p: 'اسم The Vexia وشعاراتها وتصميمها وتخطيطها وطريقة اختيار المحتوى وعرضه ملك لـ The Vexia ومحمية بقوانين الملكية الفكرية. يمكنك مشاركة روابط صفحاتنا واستخدام مقتطفات قصيرة مع ذكر المصدر لأغراض مشروعة وغير تجارية.' },
        { p: 'تشير ملخصاتنا إلى تقارير نشرتها أطراف ثالثة. وتظل حقوق النشر وغيرها من الحقوق في المقالات والصور والفيديوهات والعلامات التجارية الأصلية لأصحابها، ونحرص على ذكر المصدر الأصلي والربط به. أما المحتوى المضمّن، مثل فيديوهات YouTube، فتوفره المنصة المعنية ويخضع لشروطها.' },
        { p: `إذا كنت صاحب حقوق وتعتقد أن محتوى في الخدمة ينتهك حقوقك، فيُرجى مراسلتنا على ${MAIL_RM} بعنوان «Content removal request» مع الرابط المعني ووصف لحقوقك. وسنراجع طلبك سريعًا.` },
      ] },
      { id: 'accuracy', title: 'الدقة وعدم تقديم استشارات مهنية', blocks: [
        { p: 'نعمل بجد لنكون سريعين ودقيقين، ونشرح معاييرنا في صفحة [المعايير التحريرية](/editorial-standards). ومع ذلك تتغير الأخبار بسرعة وقد تقع أخطاء، بما في ذلك في الملخصات الآلية. المحتوى مقدم لأغراض المعلومات العامة فقط، ولا يُعد استشارة قانونية أو مالية أو طبية أو استثمارية أو مهنية من أي نوع.' },
      ] },
      { id: 'third-party-links', title: 'روابط وخدمات الأطراف الثالثة', blocks: [
        { p: 'تحتوي الخدمة على روابط لمواقع وخدمات لا نملكها ولا نتحكم فيها. لسنا مسؤولين عن محتواها أو توفرها أو دقتها أو ممارسات الخصوصية فيها، ولا يعني الرابط أننا نؤيدها.' },
      ] },
      { id: 'feedback', title: 'الملاحظات', blocks: [
        { p: 'إذا أرسلت إلينا أفكارًا أو اقتراحات أو تصحيحات، فإنك تسمح لنا باستخدامها لتحسين الخدمة دون أي التزام أو مقابل. ولن ننشر بياناتك الشخصية دون إذنك.' },
      ] },
      { id: 'disclaimers', title: 'إخلاء المسؤولية', blocks: [
        { p: 'تُقدَّم الخدمة «كما هي» و«حسب توفرها». وإلى أقصى حد يسمح به القانون، نخلي مسؤوليتنا عن جميع الضمانات الصريحة أو الضمنية، بما في ذلك ضمانات القابلية للتسويق والملاءمة لغرض معين والدقة والاكتمال وعدم الانتهاك. ولا نضمن أن تكون الخدمة متواصلة أو آمنة أو خالية من الأخطاء.' },
      ] },
      { id: 'liability', title: 'تحديد المسؤولية', blocks: [
        { p: 'إلى أقصى حد يسمح به القانون، لن تكون The Vexia ولا مالكوها أو المساهمون فيها أو شركاؤها مسؤولين عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية، أو عن فقدان الأرباح أو البيانات أو السمعة، الناتجة عن استخدامك للخدمة أو عجزك عن استخدامها. ولا يحد أي بند في هذه الشروط من مسؤولية لا يجوز تحديدها بموجب القانون المعمول به.' },
      ] },
      { id: 'termination', title: 'التعليق والإنهاء', blocks: [
        { p: 'يجوز لنا تعليق الوصول إلى الخدمة أو تقييده في أي وقت، بإشعار أو دون إشعار، إذا اعتقدنا بشكل معقول أنك خالفت هذه الشروط أو أن استخدامك يسبب مخاطر أو تبعات قانونية. ويمكنك التوقف عن استخدام الخدمة في أي وقت.' },
      ] },
      { id: 'governing-law', title: 'القانون الحاكم', blocks: [
        { p: 'تخضع هذه الشروط لقوانين جمهورية تركيا. وتختص محاكم إسطنبول حصريًا بأي نزاع لا يمكن حله وديًا، دون الإخلال بأي حقوق إلزامية للمستهلك قد تتمتع بها في بلد إقامتك.' },
      ] },
      { id: 'changes', title: 'التغييرات على هذه الشروط', blocks: [
        { p: 'قد نراجع هذه الشروط من وقت لآخر. وستُنشر النسخة المحدثة في هذه الصفحة بتاريخ «آخر تحديث» جديد. واستمرارك في استخدام الخدمة بعد أي تغيير يعني قبولك للشروط المعدلة.' },
      ] },
      { id: 'contact', title: 'التواصل', blocks: [
        { p: `هل لديك أسئلة حول هذه الشروط؟ راسلنا على ${MAIL} أو استخدم صفحة [اتصل بنا](/contact).` },
      ] },
    ],
  },
};

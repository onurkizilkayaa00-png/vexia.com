// Cookie Preferences sayfası ve tercih kutusunun yazıları (7 dil).
// Sayfa: app/[lang]/cookie-preferences/page.tsx  ·  Kutu: app/[lang]/cookie-preferences/CookiePreferences.tsx
import type { Locale } from '@/app/_components/i18n';
import type { LegalDoc } from './render';

const MAIL = '[info@thevexia.com](mailto:info@thevexia.com)';

export const COOKIES: Record<Locale, LegalDoc> = {
  en: {
    metaTitle: 'Cookie Preferences | The Vexia',
    metaDescription: 'Choose which cookies and similar technologies The Vexia may use on your device.',
    eyebrow: 'Legal',
    title: 'Cookie Preferences',
    intro: 'You decide which cookies we may use. Necessary cookies keep the site running; everything else is optional.',
    updated: 'November 19, 2026',
    sections: [
      { id: 'what-are-cookies', title: 'What are cookies?', blocks: [
        { p: 'Cookies are small text files that a website stores on your device. We also use similar technologies, such as local storage, which work in a comparable way. They help a site remember who you are, keep it secure and understand how it is used.' },
      ] },
      { id: 'how-we-use-them', title: 'How we use them', blocks: [
        { ul: [
          '**Strictly necessary:** security, load balancing, and remembering your cookie choice. The site cannot work properly without them.',
          '**Preferences:** remembering display settings such as light or dark mode and your language.',
          '**Analytics:** aggregated statistics about visits, popular stories and performance, so that we can improve the service.',
          '**Embedded media:** content from other providers, such as YouTube videos, which can set their own cookies when they load.',
        ] },
        { p: 'We do not use cookies to sell your personal data.' },
      ] },
      { id: 'your-choice', title: 'How your choice is stored', blocks: [
        { p: 'Your choice is saved in your browser on this device. If you clear your browser data or use another browser or device, you will be asked again. You can come back to this page at any time to change your mind; withdrawing consent is as easy as giving it.' },
      ] },
      { id: 'browser-settings', title: 'Managing cookies in your browser', blocks: [
        { p: 'Most browsers let you view, block and delete cookies in their settings. Blocking all cookies may stop parts of the site from working. Third-party providers also offer their own controls, for example in your Google account for YouTube.' },
      ] },
      { id: 'more-information', title: 'More information', blocks: [
        { p: `Read our [Privacy Policy](/privacy-policy) to learn how we handle personal data, or write to ${MAIL} if you have questions.` },
      ] },
    ],
  },
  tr: {
    metaTitle: 'Çerez Tercihleri | The Vexia',
    metaDescription: 'The Vexia’nın cihazınızda hangi çerezleri ve benzeri teknolojileri kullanabileceğini seçin.',
    eyebrow: 'Yasal',
    title: 'Çerez Tercihleri',
    intro: 'Hangi çerezleri kullanabileceğimize siz karar verirsiniz. Zorunlu çerezler sitenin çalışmasını sağlar; diğerleri isteğe bağlıdır.',
    updated: '19 Kasım 2026',
    sections: [
      { id: 'what-are-cookies', title: 'Çerez nedir?', blocks: [
        { p: 'Çerezler, bir web sitesinin cihazınıza kaydettiği küçük metin dosyalarıdır. Benzer şekilde çalışan yerel depolama gibi teknolojileri de kullanıyoruz. Bunlar bir sitenin sizi hatırlamasına, güvende kalmasına ve nasıl kullanıldığını anlamasına yardımcı olur.' },
      ] },
      { id: 'how-we-use-them', title: 'Bunları nasıl kullanıyoruz', blocks: [
        { ul: [
          '**Zorunlu:** Güvenlik, yük dengeleme ve çerez tercihinizi hatırlama. Site bunlar olmadan düzgün çalışamaz.',
          '**Tercihler:** Açık veya koyu mod ve dil gibi görüntü ayarlarınızı hatırlama.',
          '**Analiz:** Hizmeti geliştirebilmemiz için ziyaretler, popüler haberler ve performans hakkında toplu istatistikler.',
          '**Gömülü medya:** YouTube videoları gibi, yüklendiğinde kendi çerezlerini yerleştirebilen diğer sağlayıcıların içerikleri.',
        ] },
        { p: 'Çerezleri kişisel verilerinizi satmak için kullanmıyoruz.' },
      ] },
      { id: 'your-choice', title: 'Tercihiniz nasıl saklanır', blocks: [
        { p: 'Tercihiniz bu cihazdaki tarayıcınızda saklanır. Tarayıcı verilerinizi temizlerseniz veya başka bir tarayıcı ya da cihaz kullanırsanız size yeniden sorulur. Fikrinizi değiştirmek için bu sayfaya istediğiniz zaman dönebilirsiniz; onayı geri almak, onay vermek kadar kolaydır.' },
      ] },
      { id: 'browser-settings', title: 'Çerezleri tarayıcınızdan yönetmek', blocks: [
        { p: 'Çoğu tarayıcı, ayarlarından çerezleri görmenize, engellemenize ve silmenize izin verir. Tüm çerezleri engellemek sitenin bazı bölümlerinin çalışmamasına neden olabilir. Üçüncü taraf sağlayıcılar da kendi kontrollerini sunar; örneğin YouTube için Google hesabınız.' },
      ] },
      { id: 'more-information', title: 'Daha fazla bilgi', blocks: [
        { p: `Kişisel verileri nasıl işlediğimizi öğrenmek için [Gizlilik Politikası](/privacy-policy)’nı okuyun ya da sorularınız için ${MAIL} adresine yazın.` },
      ] },
    ],
  },
  de: {
    metaTitle: 'Cookie-Einstellungen | The Vexia',
    metaDescription: 'Legen Sie fest, welche Cookies und ähnlichen Technologien The Vexia auf Ihrem Gerät verwenden darf.',
    eyebrow: 'Rechtliches',
    title: 'Cookie-Einstellungen',
    intro: 'Sie entscheiden, welche Cookies wir verwenden dürfen. Notwendige Cookies halten die Website am Laufen; alles andere ist optional.',
    updated: '19. November 2026',
    sections: [
      { id: 'what-are-cookies', title: 'Was sind Cookies?', blocks: [
        { p: 'Cookies sind kleine Textdateien, die eine Website auf Ihrem Gerät speichert. Wir nutzen auch ähnliche Technologien wie den lokalen Speicher, die vergleichbar funktionieren. Sie helfen einer Website, sich an Sie zu erinnern, sicher zu bleiben und ihre Nutzung zu verstehen.' },
      ] },
      { id: 'how-we-use-them', title: 'Wie wir sie verwenden', blocks: [
        { ul: [
          '**Unbedingt erforderlich:** Sicherheit, Lastverteilung und das Speichern Ihrer Cookie-Auswahl. Ohne sie funktioniert die Website nicht richtig.',
          '**Einstellungen:** Speichern von Anzeigeoptionen wie hellem oder dunklem Modus und Ihrer Sprache.',
          '**Analyse:** zusammengefasste Statistiken zu Besuchen, beliebten Artikeln und Leistung, damit wir den Dienst verbessern können.',
          '**Eingebettete Medien:** Inhalte anderer Anbieter wie YouTube-Videos, die beim Laden eigene Cookies setzen können.',
        ] },
        { p: 'Wir verwenden Cookies nicht, um Ihre personenbezogenen Daten zu verkaufen.' },
      ] },
      { id: 'your-choice', title: 'Wie Ihre Auswahl gespeichert wird', blocks: [
        { p: 'Ihre Auswahl wird in Ihrem Browser auf diesem Gerät gespeichert. Wenn Sie Ihre Browserdaten löschen oder einen anderen Browser bzw. ein anderes Gerät nutzen, werden Sie erneut gefragt. Sie können jederzeit auf diese Seite zurückkehren; eine Einwilligung zu widerrufen ist so einfach wie sie zu erteilen.' },
      ] },
      { id: 'browser-settings', title: 'Cookies im Browser verwalten', blocks: [
        { p: 'Die meisten Browser ermöglichen es, Cookies in den Einstellungen anzuzeigen, zu blockieren und zu löschen. Wenn Sie alle Cookies blockieren, funktionieren Teile der Website möglicherweise nicht. Drittanbieter bieten zudem eigene Einstellungen an, etwa in Ihrem Google-Konto für YouTube.' },
      ] },
      { id: 'more-information', title: 'Weitere Informationen', blocks: [
        { p: `Wie wir mit personenbezogenen Daten umgehen, lesen Sie in unserer [Datenschutzerklärung](/privacy-policy). Bei Fragen schreiben Sie an ${MAIL}.` },
      ] },
    ],
  },
  fr: {
    metaTitle: 'Préférences de cookies | The Vexia',
    metaDescription: 'Choisissez les cookies et technologies similaires que The Vexia peut utiliser sur votre appareil.',
    eyebrow: 'Mentions légales',
    title: 'Préférences de cookies',
    intro: 'Vous décidez des cookies que nous pouvons utiliser. Les cookies nécessaires font fonctionner le site ; tout le reste est facultatif.',
    updated: '19 novembre 2026',
    sections: [
      { id: 'what-are-cookies', title: 'Qu’est-ce qu’un cookie ?', blocks: [
        { p: 'Les cookies sont de petits fichiers texte qu’un site enregistre sur votre appareil. Nous utilisons aussi des technologies similaires, comme le stockage local, qui fonctionnent de façon comparable. Ils permettent à un site de vous reconnaître, de rester sécurisé et de comprendre son utilisation.' },
      ] },
      { id: 'how-we-use-them', title: 'Comment nous les utilisons', blocks: [
        { ul: [
          '**Strictement nécessaires :** sécurité, répartition de charge et mémorisation de votre choix en matière de cookies. Le site ne peut pas fonctionner correctement sans eux.',
          '**Préférences :** mémorisation de réglages d’affichage comme le mode clair ou sombre et votre langue.',
          '**Mesure d’audience :** statistiques agrégées sur les visites, les articles populaires et les performances, pour améliorer le service.',
          '**Médias intégrés :** contenus d’autres fournisseurs, comme les vidéos YouTube, qui peuvent déposer leurs propres cookies au chargement.',
        ] },
        { p: 'Nous n’utilisons pas les cookies pour vendre vos données personnelles.' },
      ] },
      { id: 'your-choice', title: 'Comment votre choix est enregistré', blocks: [
        { p: 'Votre choix est enregistré dans votre navigateur sur cet appareil. Si vous effacez vos données de navigation ou utilisez un autre navigateur ou appareil, la question vous sera posée à nouveau. Vous pouvez revenir sur cette page à tout moment ; retirer votre consentement est aussi simple que de le donner.' },
      ] },
      { id: 'browser-settings', title: 'Gérer les cookies dans votre navigateur', blocks: [
        { p: 'La plupart des navigateurs permettent de consulter, bloquer et supprimer les cookies dans leurs paramètres. Bloquer tous les cookies peut empêcher certaines parties du site de fonctionner. Les fournisseurs tiers proposent aussi leurs propres réglages, par exemple dans votre compte Google pour YouTube.' },
      ] },
      { id: 'more-information', title: 'En savoir plus', blocks: [
        { p: `Consultez notre [Politique de confidentialité](/privacy-policy) pour savoir comment nous traitons les données personnelles, ou écrivez à ${MAIL} pour toute question.` },
      ] },
    ],
  },
  es: {
    metaTitle: 'Preferencias de cookies | The Vexia',
    metaDescription: 'Elige qué cookies y tecnologías similares puede usar The Vexia en tu dispositivo.',
    eyebrow: 'Legal',
    title: 'Preferencias de cookies',
    intro: 'Tú decides qué cookies podemos usar. Las necesarias mantienen el sitio funcionando; todo lo demás es opcional.',
    updated: '19 de noviembre de 2026',
    sections: [
      { id: 'what-are-cookies', title: '¿Qué son las cookies?', blocks: [
        { p: 'Las cookies son pequeños archivos de texto que un sitio web guarda en tu dispositivo. También usamos tecnologías similares, como el almacenamiento local, que funcionan de forma parecida. Ayudan a un sitio a recordarte, a mantenerse seguro y a entender cómo se usa.' },
      ] },
      { id: 'how-we-use-them', title: 'Cómo las usamos', blocks: [
        { ul: [
          '**Estrictamente necesarias:** seguridad, balanceo de carga y recordar tu elección sobre cookies. Sin ellas el sitio no funciona correctamente.',
          '**Preferencias:** recordar ajustes de visualización como el modo claro u oscuro y tu idioma.',
          '**Analítica:** estadísticas agregadas sobre visitas, noticias populares y rendimiento para mejorar el servicio.',
          '**Contenido integrado:** contenido de otros proveedores, como vídeos de YouTube, que pueden instalar sus propias cookies al cargarse.',
        ] },
        { p: 'No usamos cookies para vender tus datos personales.' },
      ] },
      { id: 'your-choice', title: 'Cómo se guarda tu elección', blocks: [
        { p: 'Tu elección se guarda en tu navegador en este dispositivo. Si borras los datos del navegador o usas otro navegador o dispositivo, te lo volveremos a preguntar. Puedes volver a esta página cuando quieras para cambiar de opinión; retirar el consentimiento es tan fácil como darlo.' },
      ] },
      { id: 'browser-settings', title: 'Gestionar las cookies en tu navegador', blocks: [
        { p: 'La mayoría de los navegadores permiten ver, bloquear y eliminar cookies desde su configuración. Bloquear todas las cookies puede hacer que partes del sitio dejen de funcionar. Los proveedores externos también ofrecen sus propios controles, por ejemplo en tu cuenta de Google para YouTube.' },
      ] },
      { id: 'more-information', title: 'Más información', blocks: [
        { p: `Lee nuestra [Política de privacidad](/privacy-policy) para saber cómo tratamos los datos personales, o escríbenos a ${MAIL} si tienes preguntas.` },
      ] },
    ],
  },
  pt: {
    metaTitle: 'Preferências de cookies | The Vexia',
    metaDescription: 'Escolha quais cookies e tecnologias semelhantes a The Vexia pode usar no seu dispositivo.',
    eyebrow: 'Jurídico',
    title: 'Preferências de cookies',
    intro: 'Você decide quais cookies podemos usar. Os necessários mantêm o site funcionando; todo o resto é opcional.',
    updated: '19 de novembro de 2026',
    sections: [
      { id: 'what-are-cookies', title: 'O que são cookies?', blocks: [
        { p: 'Cookies são pequenos arquivos de texto que um site salva no seu dispositivo. Também usamos tecnologias semelhantes, como o armazenamento local, que funcionam de modo parecido. Eles ajudam um site a lembrar de você, manter-se seguro e entender como é usado.' },
      ] },
      { id: 'how-we-use-them', title: 'Como os usamos', blocks: [
        { ul: [
          '**Estritamente necessários:** segurança, balanceamento de carga e lembrar sua escolha de cookies. O site não funciona corretamente sem eles.',
          '**Preferências:** lembrar configurações de exibição, como modo claro ou escuro, e o seu idioma.',
          '**Análise:** estatísticas agregadas sobre visitas, matérias populares e desempenho, para melhorarmos o serviço.',
          '**Mídia incorporada:** conteúdo de outros fornecedores, como vídeos do YouTube, que podem definir os próprios cookies ao carregar.',
        ] },
        { p: 'Não usamos cookies para vender seus dados pessoais.' },
      ] },
      { id: 'your-choice', title: 'Como sua escolha é salva', blocks: [
        { p: 'Sua escolha fica salva no navegador deste dispositivo. Se você limpar os dados do navegador ou usar outro navegador ou dispositivo, perguntaremos de novo. Você pode voltar a esta página a qualquer momento para mudar de ideia; retirar o consentimento é tão fácil quanto dá-lo.' },
      ] },
      { id: 'browser-settings', title: 'Gerenciar cookies no navegador', blocks: [
        { p: 'A maioria dos navegadores permite ver, bloquear e excluir cookies nas configurações. Bloquear todos os cookies pode impedir que partes do site funcionem. Fornecedores terceiros também oferecem controles próprios, por exemplo na sua conta Google para o YouTube.' },
      ] },
      { id: 'more-information', title: 'Mais informações', blocks: [
        { p: `Leia nossa [Política de privacidade](/privacy-policy) para saber como tratamos dados pessoais, ou escreva para ${MAIL} se tiver dúvidas.` },
      ] },
    ],
  },
  ar: {
    metaTitle: 'تفضيلات ملفات تعريف الارتباط | The Vexia',
    metaDescription: 'اختر ملفات تعريف الارتباط والتقنيات المشابهة التي يمكن لـ The Vexia استخدامها على جهازك.',
    eyebrow: 'قانوني',
    title: 'تفضيلات ملفات تعريف الارتباط',
    intro: 'أنت من يقرر ملفات تعريف الارتباط التي يمكننا استخدامها. الملفات الضرورية تُبقي الموقع يعمل، وكل ما عداها اختياري.',
    updated: '19 نوفمبر 2026',
    sections: [
      { id: 'what-are-cookies', title: 'ما هي ملفات تعريف الارتباط؟', blocks: [
        { p: 'ملفات تعريف الارتباط ملفات نصية صغيرة يحفظها الموقع على جهازك. ونستخدم أيضًا تقنيات مشابهة مثل التخزين المحلي تعمل بطريقة مماثلة. وهي تساعد الموقع على تذكّرك والبقاء آمنًا وفهم طريقة استخدامه.' },
      ] },
      { id: 'how-we-use-them', title: 'كيف نستخدمها', blocks: [
        { ul: [
          '**الضرورية تمامًا:** الأمان وتوزيع الأحمال وتذكّر اختيارك بشأن ملفات تعريف الارتباط. لا يعمل الموقع بشكل صحيح دونها.',
          '**التفضيلات:** تذكّر إعدادات العرض مثل الوضع الفاتح أو الداكن ولغتك.',
          '**التحليلات:** إحصاءات مجمّعة عن الزيارات والأخبار الرائجة والأداء لتحسين الخدمة.',
          '**الوسائط المضمّنة:** محتوى من مزوّدين آخرين، مثل فيديوهات YouTube، قد يضع ملفات تعريف ارتباط خاصة به عند تحميله.',
        ] },
        { p: 'لا نستخدم ملفات تعريف الارتباط لبيع بياناتك الشخصية.' },
      ] },
      { id: 'your-choice', title: 'كيف يُحفظ اختيارك', blocks: [
        { p: 'يُحفظ اختيارك في متصفحك على هذا الجهاز. وإذا مسحت بيانات المتصفح أو استخدمت متصفحًا أو جهازًا آخر فسنسألك مرة أخرى. ويمكنك العودة إلى هذه الصفحة في أي وقت لتغيير رأيك؛ فسحب الموافقة سهل كمنحها.' },
      ] },
      { id: 'browser-settings', title: 'إدارة ملفات تعريف الارتباط في متصفحك', blocks: [
        { p: 'تتيح معظم المتصفحات عرض ملفات تعريف الارتباط وحظرها وحذفها من الإعدادات. وقد يؤدي حظرها جميعًا إلى تعطّل بعض أجزاء الموقع. كما يوفر المزوّدون الخارجيون أدوات تحكم خاصة بهم، مثل حساب Google الخاص بك لـ YouTube.' },
      ] },
      { id: 'more-information', title: 'مزيد من المعلومات', blocks: [
        { p: `اقرأ [سياسة الخصوصية](/privacy-policy) لمعرفة كيف نتعامل مع البيانات الشخصية، أو راسلنا على ${MAIL} إن كانت لديك أسئلة.` },
      ] },
    ],
  },
};

// Tercih kutusunun (CookiePreferences.tsx) yazıları
export type CookieBoxStrings = {
  heading: string;
  saved: string;
  notSet: string;
  alwaysOn: string;
  categories: { necessary: [string, string]; preferences: [string, string]; analytics: [string, string]; media: [string, string] };
  acceptAll: string;
  rejectAll: string;
  save: string;
  msgAccepted: string;
  msgRejected: string;
  msgSaved: string;
  msgBlocked: string;
};

export const COOKIE_BOX: Record<Locale, CookieBoxStrings> = {
  en: {
    heading: 'Your cookie choices', saved: 'Saved on this device', notSet: 'Not set yet', alwaysOn: 'Always on',
    categories: {
      necessary: ['Strictly necessary', 'Needed for the site to work, stay secure and remember your cookie choice. These are always on and cannot be switched off.'],
      preferences: ['Preferences', 'Remember settings you choose, such as light or dark mode, so that you do not have to set them again on your next visit.'],
      analytics: ['Analytics', 'Help us understand which stories and features are used, how fast pages load and where errors occur. This data is used in aggregate to improve the site.'],
      media: ['Embedded media', 'Allow content from third parties, such as YouTube videos in our Shorts player. These providers may set their own cookies.'],
    },
    acceptAll: 'Accept all', rejectAll: 'Reject non-essential', save: 'Save my choices',
    msgAccepted: 'All cookies accepted. Your choice has been saved.',
    msgRejected: 'Non-essential cookies rejected. Your choice has been saved.',
    msgSaved: 'Your preferences have been saved.',
    msgBlocked: 'We could not save your choice because your browser blocks site storage. Please check your browser settings.',
  },
  tr: {
    heading: 'Çerez tercihleriniz', saved: 'Bu cihazda kayıtlı', notSet: 'Henüz seçilmedi', alwaysOn: 'Her zaman açık',
    categories: {
      necessary: ['Zorunlu', 'Sitenin çalışması, güvende kalması ve çerez tercihinizi hatırlaması için gereklidir. Her zaman açıktır ve kapatılamaz.'],
      preferences: ['Tercihler', 'Açık veya koyu mod gibi seçtiğiniz ayarları hatırlar; böylece bir sonraki ziyaretinizde yeniden ayarlamanız gerekmez.'],
      analytics: ['Analiz', 'Hangi haber ve özelliklerin kullanıldığını, sayfaların ne kadar hızlı yüklendiğini ve hataların nerede oluştuğunu anlamamıza yardımcı olur. Bu veriler siteyi geliştirmek için toplu olarak kullanılır.'],
      media: ['Gömülü medya', 'Shorts oynatıcımızdaki YouTube videoları gibi üçüncü taraf içeriklerine izin verir. Bu sağlayıcılar kendi çerezlerini yerleştirebilir.'],
    },
    acceptAll: 'Tümünü kabul et', rejectAll: 'Zorunlu olmayanları reddet', save: 'Seçimlerimi kaydet',
    msgAccepted: 'Tüm çerezler kabul edildi. Tercihiniz kaydedildi.',
    msgRejected: 'Zorunlu olmayan çerezler reddedildi. Tercihiniz kaydedildi.',
    msgSaved: 'Tercihleriniz kaydedildi.',
    msgBlocked: 'Tarayıcınız site depolamasını engellediği için tercihinizi kaydedemedik. Lütfen tarayıcı ayarlarınızı kontrol edin.',
  },
  de: {
    heading: 'Ihre Cookie-Auswahl', saved: 'Auf diesem Gerät gespeichert', notSet: 'Noch nicht festgelegt', alwaysOn: 'Immer aktiv',
    categories: {
      necessary: ['Unbedingt erforderlich', 'Nötig, damit die Website funktioniert, sicher bleibt und Ihre Cookie-Auswahl speichert. Diese sind immer aktiv und können nicht deaktiviert werden.'],
      preferences: ['Einstellungen', 'Speichern Ihre gewählten Einstellungen, etwa hellen oder dunklen Modus, damit Sie sie beim nächsten Besuch nicht erneut festlegen müssen.'],
      analytics: ['Analyse', 'Helfen uns zu verstehen, welche Artikel und Funktionen genutzt werden, wie schnell Seiten laden und wo Fehler auftreten. Die Daten werden zusammengefasst zur Verbesserung der Website genutzt.'],
      media: ['Eingebettete Medien', 'Erlauben Inhalte Dritter, etwa YouTube-Videos in unserem Shorts-Player. Diese Anbieter können eigene Cookies setzen.'],
    },
    acceptAll: 'Alle akzeptieren', rejectAll: 'Nicht notwendige ablehnen', save: 'Auswahl speichern',
    msgAccepted: 'Alle Cookies akzeptiert. Ihre Auswahl wurde gespeichert.',
    msgRejected: 'Nicht notwendige Cookies abgelehnt. Ihre Auswahl wurde gespeichert.',
    msgSaved: 'Ihre Einstellungen wurden gespeichert.',
    msgBlocked: 'Ihre Auswahl konnte nicht gespeichert werden, weil Ihr Browser den Website-Speicher blockiert. Bitte prüfen Sie Ihre Browsereinstellungen.',
  },
  fr: {
    heading: 'Vos choix en matière de cookies', saved: 'Enregistré sur cet appareil', notSet: 'Pas encore défini', alwaysOn: 'Toujours actifs',
    categories: {
      necessary: ['Strictement nécessaires', 'Indispensables au fonctionnement et à la sécurité du site ainsi qu’à la mémorisation de votre choix. Ils sont toujours actifs et ne peuvent pas être désactivés.'],
      preferences: ['Préférences', 'Mémorisent les réglages que vous choisissez, comme le mode clair ou sombre, pour vous éviter de les refaire à votre prochaine visite.'],
      analytics: ['Mesure d’audience', 'Nous aident à comprendre quels articles et fonctionnalités sont utilisés, la vitesse de chargement des pages et l’origine des erreurs. Ces données agrégées servent à améliorer le site.'],
      media: ['Médias intégrés', 'Autorisent les contenus de tiers, comme les vidéos YouTube de notre lecteur Shorts. Ces fournisseurs peuvent déposer leurs propres cookies.'],
    },
    acceptAll: 'Tout accepter', rejectAll: 'Refuser les non essentiels', save: 'Enregistrer mes choix',
    msgAccepted: 'Tous les cookies ont été acceptés. Votre choix est enregistré.',
    msgRejected: 'Les cookies non essentiels ont été refusés. Votre choix est enregistré.',
    msgSaved: 'Vos préférences ont été enregistrées.',
    msgBlocked: 'Impossible d’enregistrer votre choix : votre navigateur bloque le stockage du site. Vérifiez les paramètres de votre navigateur.',
  },
  es: {
    heading: 'Tus preferencias de cookies', saved: 'Guardado en este dispositivo', notSet: 'Aún sin definir', alwaysOn: 'Siempre activas',
    categories: {
      necessary: ['Estrictamente necesarias', 'Necesarias para que el sitio funcione, se mantenga seguro y recuerde tu elección. Están siempre activas y no se pueden desactivar.'],
      preferences: ['Preferencias', 'Recuerdan los ajustes que eliges, como el modo claro u oscuro, para que no tengas que configurarlos de nuevo en tu próxima visita.'],
      analytics: ['Analítica', 'Nos ayudan a entender qué noticias y funciones se usan, lo rápido que cargan las páginas y dónde se producen errores. Estos datos se usan de forma agregada para mejorar el sitio.'],
      media: ['Contenido integrado', 'Permiten contenido de terceros, como los vídeos de YouTube de nuestro reproductor de Shorts. Estos proveedores pueden instalar sus propias cookies.'],
    },
    acceptAll: 'Aceptar todas', rejectAll: 'Rechazar las no esenciales', save: 'Guardar mis preferencias',
    msgAccepted: 'Se han aceptado todas las cookies. Tu elección se ha guardado.',
    msgRejected: 'Se han rechazado las cookies no esenciales. Tu elección se ha guardado.',
    msgSaved: 'Tus preferencias se han guardado.',
    msgBlocked: 'No hemos podido guardar tu elección porque tu navegador bloquea el almacenamiento del sitio. Revisa la configuración del navegador.',
  },
  pt: {
    heading: 'Suas escolhas de cookies', saved: 'Salvo neste dispositivo', notSet: 'Ainda não definido', alwaysOn: 'Sempre ativos',
    categories: {
      necessary: ['Estritamente necessários', 'Necessários para o site funcionar, ficar seguro e lembrar sua escolha de cookies. Estão sempre ativos e não podem ser desligados.'],
      preferences: ['Preferências', 'Lembram configurações que você escolhe, como modo claro ou escuro, para você não precisar ajustá-las de novo na próxima visita.'],
      analytics: ['Análise', 'Ajudam a entender quais matérias e recursos são usados, a velocidade de carregamento das páginas e onde ocorrem erros. Esses dados são usados de forma agregada para melhorar o site.'],
      media: ['Mídia incorporada', 'Permitem conteúdo de terceiros, como vídeos do YouTube no nosso player de Shorts. Esses fornecedores podem definir os próprios cookies.'],
    },
    acceptAll: 'Aceitar todos', rejectAll: 'Recusar não essenciais', save: 'Salvar minhas escolhas',
    msgAccepted: 'Todos os cookies foram aceitos. Sua escolha foi salva.',
    msgRejected: 'Cookies não essenciais recusados. Sua escolha foi salva.',
    msgSaved: 'Suas preferências foram salvas.',
    msgBlocked: 'Não foi possível salvar sua escolha porque o navegador bloqueia o armazenamento do site. Verifique as configurações do navegador.',
  },
  ar: {
    heading: 'اختياراتك لملفات تعريف الارتباط', saved: 'محفوظة على هذا الجهاز', notSet: 'لم تُحدَّد بعد', alwaysOn: 'مفعّلة دائمًا',
    categories: {
      necessary: ['الضرورية تمامًا', 'لازمة لعمل الموقع وأمانه وتذكّر اختيارك. هي مفعّلة دائمًا ولا يمكن إيقافها.'],
      preferences: ['التفضيلات', 'تتذكر الإعدادات التي تختارها، مثل الوضع الفاتح أو الداكن، حتى لا تضطر لضبطها مجددًا في زيارتك القادمة.'],
      analytics: ['التحليلات', 'تساعدنا على فهم الأخبار والميزات المستخدمة وسرعة تحميل الصفحات وأماكن حدوث الأخطاء. وتُستخدم هذه البيانات بشكل مجمّع لتحسين الموقع.'],
      media: ['الوسائط المضمّنة', 'تسمح بمحتوى الأطراف الثالثة، مثل فيديوهات YouTube في مشغل Shorts لدينا. وقد يضع هؤلاء المزوّدون ملفات تعريف ارتباط خاصة بهم.'],
    },
    acceptAll: 'قبول الكل', rejectAll: 'رفض غير الضرورية', save: 'حفظ اختياراتي',
    msgAccepted: 'تم قبول جميع ملفات تعريف الارتباط وحفظ اختيارك.',
    msgRejected: 'تم رفض الملفات غير الضرورية وحفظ اختيارك.',
    msgSaved: 'تم حفظ تفضيلاتك.',
    msgBlocked: 'تعذّر حفظ اختيارك لأن متصفحك يحظر تخزين الموقع. يُرجى التحقق من إعدادات المتصفح.',
  },
};

// Contact Us sayfasının yazıları (7 dil). Sayfa: app/[lang]/contact/page.tsx
// E-posta konu başlıkları (subject) gelen kutusunda düzenli dursun diye İngilizce bırakıldı.
import type { Locale } from '@/app/_components/i18n';

export type ContactTopic = { title: string; text: string; subject: string; cta: string; link?: { href: string; label: string } };
export type ContactDoc = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  emailLabel: string;
  replyTime: string;
  topics: ContactTopic[];
  social: string; // **kalın** işareti kullanılabilir
};

export const CONTACT: Record<Locale, ContactDoc> = {
  en: {
    metaTitle: 'Contact Us | The Vexia',
    metaDescription: 'Contact The Vexia for general questions, corrections, press and partnerships, privacy requests and content removal.',
    eyebrow: 'Contact', title: 'Contact Us',
    intro: 'We read every message. Pick the topic that fits best, and we will point your email to the right place.',
    emailLabel: 'Email', replyTime: 'We aim to reply within 3–5 business days.',
    topics: [
      { title: 'General questions', text: 'Anything about the site, features or how The Vexia works.', subject: 'General question', cta: 'Send a message' },
      { title: 'Report a correction', text: 'Spotted an error in a summary? Send us the page link and what should change. See how we handle corrections.', subject: 'Correction request', cta: 'Report an error', link: { href: '/editorial-standards#corrections', label: 'Corrections policy' } },
      { title: 'Press and partnerships', text: 'Media enquiries, collaborations, licensing and advertising.', subject: 'Press / partnership enquiry', cta: 'Get in touch' },
      { title: 'Privacy requests', text: 'Access, correct or delete your personal data, or ask a question about our privacy practices.', subject: 'Privacy request', cta: 'Make a request', link: { href: '/privacy-policy#your-rights', label: 'Your rights' } },
      { title: 'Content removal', text: 'Rights holders can ask us to review or remove content. Include the page URL and a short description.', subject: 'Content removal request', cta: 'Submit a request' },
      { title: 'Story tips', text: 'Know about a story we should be summarizing? Send us the link to the original report.', subject: 'Story tip', cta: 'Send a tip' },
    ],
    social: 'Prefer social media? You can find us through the **Follow us** menu at the top of the page. For anything sensitive, such as privacy requests, please use email so that we can verify and respond securely.',
  },
  tr: {
    metaTitle: 'İletişim | The Vexia',
    metaDescription: 'Genel sorular, düzeltmeler, basın ve iş birlikleri, gizlilik talepleri ve içerik kaldırma için The Vexia ile iletişime geçin.',
    eyebrow: 'İletişim', title: 'Bize Ulaşın',
    intro: 'Her mesajı okuyoruz. Size en uygun konuyu seçin, e-postanızı doğru yere yönlendirelim.',
    emailLabel: 'E-posta', replyTime: '3–5 iş günü içinde yanıt vermeyi hedefliyoruz.',
    topics: [
      { title: 'Genel sorular', text: 'Site, özellikler veya The Vexia’nın nasıl çalıştığıyla ilgili her şey.', subject: 'General question', cta: 'Mesaj gönder' },
      { title: 'Düzeltme bildir', text: 'Bir özette hata mı fark ettiniz? Sayfa bağlantısını ve neyin değişmesi gerektiğini gönderin. Düzeltmeleri nasıl ele aldığımıza göz atın.', subject: 'Correction request', cta: 'Hata bildir', link: { href: '/editorial-standards#corrections', label: 'Düzeltme politikası' } },
      { title: 'Basın ve iş birlikleri', text: 'Medya soruları, iş birlikleri, lisanslama ve reklam.', subject: 'Press / partnership enquiry', cta: 'İletişime geç' },
      { title: 'Gizlilik talepleri', text: 'Kişisel verilerinize erişin, düzeltin veya silin ya da gizlilik uygulamalarımız hakkında soru sorun.', subject: 'Privacy request', cta: 'Talepte bulun', link: { href: '/privacy-policy#your-rights', label: 'Haklarınız' } },
      { title: 'İçerik kaldırma', text: 'Hak sahipleri bir içeriğin incelenmesini veya kaldırılmasını isteyebilir. Sayfa adresini ve kısa bir açıklama ekleyin.', subject: 'Content removal request', cta: 'Talep gönder' },
      { title: 'Haber ipuçları', text: 'Özetlememiz gereken bir haber mi biliyorsunuz? Asıl haberin bağlantısını bize gönderin.', subject: 'Story tip', cta: 'İpucu gönder' },
    ],
    social: 'Sosyal medyayı mı tercih edersiniz? Sayfanın üstündeki **Bizi Takip Edin** menüsünden bize ulaşabilirsiniz. Gizlilik talepleri gibi hassas konularda, doğrulayıp güvenli şekilde yanıt verebilmemiz için lütfen e-posta kullanın.',
  },
  de: {
    metaTitle: 'Kontakt | The Vexia',
    metaDescription: 'Kontaktieren Sie The Vexia bei allgemeinen Fragen, Korrekturen, Presse und Partnerschaften, Datenschutzanfragen und Entfernungsanträgen.',
    eyebrow: 'Kontakt', title: 'Kontakt',
    intro: 'Wir lesen jede Nachricht. Wählen Sie das passende Thema, dann landet Ihre E-Mail an der richtigen Stelle.',
    emailLabel: 'E-Mail', replyTime: 'Wir antworten in der Regel innerhalb von 3–5 Werktagen.',
    topics: [
      { title: 'Allgemeine Fragen', text: 'Alles rund um die Website, Funktionen oder die Arbeitsweise von The Vexia.', subject: 'General question', cta: 'Nachricht senden' },
      { title: 'Fehler melden', text: 'Einen Fehler in einer Zusammenfassung entdeckt? Senden Sie uns den Link und was geändert werden sollte. So gehen wir mit Korrekturen um.', subject: 'Correction request', cta: 'Fehler melden', link: { href: '/editorial-standards#corrections', label: 'Korrekturrichtlinie' } },
      { title: 'Presse und Partnerschaften', text: 'Medienanfragen, Kooperationen, Lizenzen und Werbung.', subject: 'Press / partnership enquiry', cta: 'Kontakt aufnehmen' },
      { title: 'Datenschutzanfragen', text: 'Auskunft, Berichtigung oder Löschung Ihrer Daten oder Fragen zu unserem Datenschutz.', subject: 'Privacy request', cta: 'Anfrage stellen', link: { href: '/privacy-policy#your-rights', label: 'Ihre Rechte' } },
      { title: 'Entfernung von Inhalten', text: 'Rechteinhaber können die Prüfung oder Entfernung von Inhalten beantragen. Bitte URL und eine kurze Beschreibung angeben.', subject: 'Content removal request', cta: 'Antrag senden' },
      { title: 'Themenhinweise', text: 'Sie kennen eine Geschichte, die wir zusammenfassen sollten? Schicken Sie uns den Link zum Originalbericht.', subject: 'Story tip', cta: 'Hinweis senden' },
    ],
    social: 'Lieber über soziale Medien? Sie finden uns über das Menü **Folgen Sie uns** oben auf der Seite. Für sensible Anliegen wie Datenschutzanfragen nutzen Sie bitte E-Mail, damit wir sicher prüfen und antworten können.',
  },
  fr: {
    metaTitle: 'Nous contacter | The Vexia',
    metaDescription: 'Contactez The Vexia pour vos questions, corrections, demandes de presse et partenariats, demandes relatives à la vie privée et retraits de contenu.',
    eyebrow: 'Contact', title: 'Nous contacter',
    intro: 'Nous lisons chaque message. Choisissez le sujet qui correspond le mieux, nous dirigerons votre e-mail au bon endroit.',
    emailLabel: 'E-mail', replyTime: 'Nous nous efforçons de répondre sous 3 à 5 jours ouvrés.',
    topics: [
      { title: 'Questions générales', text: 'Tout ce qui concerne le site, ses fonctionnalités ou le fonctionnement de The Vexia.', subject: 'General question', cta: 'Envoyer un message' },
      { title: 'Signaler une erreur', text: 'Vous avez repéré une erreur dans un résumé ? Envoyez-nous le lien et ce qui doit changer. Découvrez comment nous corrigeons.', subject: 'Correction request', cta: 'Signaler une erreur', link: { href: '/editorial-standards#corrections', label: 'Politique de correction' } },
      { title: 'Presse et partenariats', text: 'Demandes des médias, collaborations, licences et publicité.', subject: 'Press / partnership enquiry', cta: 'Nous écrire' },
      { title: 'Vie privée', text: 'Accéder à vos données, les corriger ou les supprimer, ou poser une question sur nos pratiques.', subject: 'Privacy request', cta: 'Faire une demande', link: { href: '/privacy-policy#your-rights', label: 'Vos droits' } },
      { title: 'Retrait de contenu', text: 'Les titulaires de droits peuvent demander l’examen ou le retrait d’un contenu. Indiquez l’URL et une courte description.', subject: 'Content removal request', cta: 'Envoyer une demande' },
      { title: 'Proposer un sujet', text: 'Vous connaissez une info que nous devrions résumer ? Envoyez-nous le lien de l’article d’origine.', subject: 'Story tip', cta: 'Proposer un sujet' },
    ],
    social: 'Vous préférez les réseaux sociaux ? Retrouvez-nous via le menu **Suivez-nous** en haut de la page. Pour les sujets sensibles, comme les demandes relatives à la vie privée, utilisez l’e-mail afin que nous puissions vérifier et répondre en toute sécurité.',
  },
  es: {
    metaTitle: 'Contacto | The Vexia',
    metaDescription: 'Contacta con The Vexia para preguntas generales, correcciones, prensa y colaboraciones, solicitudes de privacidad y retirada de contenido.',
    eyebrow: 'Contacto', title: 'Contacto',
    intro: 'Leemos todos los mensajes. Elige el tema que mejor encaje y dirigiremos tu correo al lugar adecuado.',
    emailLabel: 'Correo electrónico', replyTime: 'Intentamos responder en un plazo de 3 a 5 días hábiles.',
    topics: [
      { title: 'Preguntas generales', text: 'Cualquier cosa sobre el sitio, sus funciones o cómo funciona The Vexia.', subject: 'General question', cta: 'Enviar un mensaje' },
      { title: 'Informar de un error', text: '¿Has visto un error en un resumen? Envíanos el enlace y lo que debería cambiar. Consulta cómo gestionamos las correcciones.', subject: 'Correction request', cta: 'Informar de un error', link: { href: '/editorial-standards#corrections', label: 'Política de correcciones' } },
      { title: 'Prensa y colaboraciones', text: 'Consultas de medios, colaboraciones, licencias y publicidad.', subject: 'Press / partnership enquiry', cta: 'Contactar' },
      { title: 'Solicitudes de privacidad', text: 'Accede, corrige o elimina tus datos personales, o pregúntanos sobre nuestras prácticas de privacidad.', subject: 'Privacy request', cta: 'Hacer una solicitud', link: { href: '/privacy-policy#your-rights', label: 'Tus derechos' } },
      { title: 'Retirada de contenido', text: 'Los titulares de derechos pueden pedirnos revisar o retirar contenido. Incluye la URL y una breve descripción.', subject: 'Content removal request', cta: 'Enviar solicitud' },
      { title: 'Pistas de noticias', text: '¿Conoces una noticia que deberíamos resumir? Envíanos el enlace a la información original.', subject: 'Story tip', cta: 'Enviar una pista' },
    ],
    social: '¿Prefieres las redes sociales? Encuéntranos en el menú **Síguenos** de la parte superior. Para asuntos delicados, como solicitudes de privacidad, usa el correo para que podamos verificar y responder de forma segura.',
  },
  pt: {
    metaTitle: 'Contato | The Vexia',
    metaDescription: 'Fale com a The Vexia sobre dúvidas gerais, correções, imprensa e parcerias, solicitações de privacidade e remoção de conteúdo.',
    eyebrow: 'Contato', title: 'Fale conosco',
    intro: 'Lemos todas as mensagens. Escolha o assunto que mais combina e direcionaremos seu e-mail para o lugar certo.',
    emailLabel: 'E-mail', replyTime: 'Procuramos responder em 3 a 5 dias úteis.',
    topics: [
      { title: 'Dúvidas gerais', text: 'Qualquer assunto sobre o site, os recursos ou como a The Vexia funciona.', subject: 'General question', cta: 'Enviar mensagem' },
      { title: 'Relatar uma correção', text: 'Viu um erro em um resumo? Envie o link da página e o que deve mudar. Veja como tratamos correções.', subject: 'Correction request', cta: 'Relatar erro', link: { href: '/editorial-standards#corrections', label: 'Política de correções' } },
      { title: 'Imprensa e parcerias', text: 'Contatos da imprensa, colaborações, licenciamento e publicidade.', subject: 'Press / partnership enquiry', cta: 'Entrar em contato' },
      { title: 'Solicitações de privacidade', text: 'Acesse, corrija ou exclua seus dados pessoais, ou tire dúvidas sobre nossas práticas de privacidade.', subject: 'Privacy request', cta: 'Fazer solicitação', link: { href: '/privacy-policy#your-rights', label: 'Seus direitos' } },
      { title: 'Remoção de conteúdo', text: 'Titulares de direitos podem pedir a análise ou remoção de conteúdo. Inclua o endereço da página e uma breve descrição.', subject: 'Content removal request', cta: 'Enviar pedido' },
      { title: 'Sugestões de pauta', text: 'Conhece uma notícia que deveríamos resumir? Envie o link da reportagem original.', subject: 'Story tip', cta: 'Enviar sugestão' },
    ],
    social: 'Prefere redes sociais? Encontre-nos pelo menu **Siga-nos** no topo da página. Para assuntos sensíveis, como solicitações de privacidade, use o e-mail para que possamos verificar e responder com segurança.',
  },
  ar: {
    metaTitle: 'اتصل بنا | The Vexia',
    metaDescription: 'تواصل مع The Vexia للأسئلة العامة والتصحيحات والصحافة والشراكات وطلبات الخصوصية وإزالة المحتوى.',
    eyebrow: 'تواصل', title: 'اتصل بنا',
    intro: 'نقرأ كل رسالة. اختر الموضوع الأنسب وسنوجّه بريدك إلى المكان الصحيح.',
    emailLabel: 'البريد الإلكتروني', replyTime: 'نسعى للرد خلال 3 إلى 5 أيام عمل.',
    topics: [
      { title: 'أسئلة عامة', text: 'كل ما يتعلق بالموقع وميزاته وطريقة عمل The Vexia.', subject: 'General question', cta: 'أرسل رسالة' },
      { title: 'الإبلاغ عن تصحيح', text: 'لاحظت خطأً في ملخص؟ أرسل لنا رابط الصفحة وما يجب تغييره. تعرّف على طريقة تعاملنا مع التصحيحات.', subject: 'Correction request', cta: 'أبلغ عن خطأ', link: { href: '/editorial-standards#corrections', label: 'سياسة التصحيح' } },
      { title: 'الصحافة والشراكات', text: 'استفسارات وسائل الإعلام والتعاون والترخيص والإعلانات.', subject: 'Press / partnership enquiry', cta: 'تواصل معنا' },
      { title: 'طلبات الخصوصية', text: 'الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها، أو طرح سؤال حول ممارساتنا في الخصوصية.', subject: 'Privacy request', cta: 'قدّم طلبًا', link: { href: '/privacy-policy#your-rights', label: 'حقوقك' } },
      { title: 'إزالة المحتوى', text: 'يمكن لأصحاب الحقوق طلب مراجعة محتوى أو إزالته. أرفق رابط الصفحة ووصفًا قصيرًا.', subject: 'Content removal request', cta: 'أرسل الطلب' },
      { title: 'اقتراح أخبار', text: 'تعرف خبرًا ينبغي أن نلخصه؟ أرسل لنا رابط التقرير الأصلي.', subject: 'Story tip', cta: 'أرسل اقتراحًا' },
    ],
    social: 'تفضّل وسائل التواصل الاجتماعي؟ تجدنا عبر قائمة **تابعنا** أعلى الصفحة. وفي المسائل الحساسة، مثل طلبات الخصوصية، يُرجى استخدام البريد الإلكتروني لنتمكن من التحقق والرد بأمان.',
  },
};

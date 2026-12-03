import type { Metadata } from 'next';
import StaticPage, { A, P } from '@/app/_components/StaticPage';

export const metadata: Metadata = {
  title: 'Contact Us | The Vexia',
  description: 'Contact The Vexia for general questions, corrections, press and partnerships, privacy requests and content removal.',
  alternates: { canonical: '/contact' },
};

const EMAIL = 'info@thevexia.com';
const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const topics = [
  { title: 'General questions', text: 'Anything about the site, features or how The Vexia works.', subject: 'General question', cta: 'Send a message' },
  { title: 'Report a correction', text: 'Spotted an error in a summary? Send us the page link and what should change. See how we handle corrections.', subject: 'Correction request', cta: 'Report an error', link: { href: '/editorial-standards#corrections', label: 'Corrections policy' } },
  { title: 'Press and partnerships', text: 'Media enquiries, collaborations, licensing and advertising.', subject: 'Press / partnership enquiry', cta: 'Get in touch' },
  { title: 'Privacy requests', text: 'Access, correct or delete your personal data, or ask a question about our privacy practices.', subject: 'Privacy request', cta: 'Make a request', link: { href: '/privacy-policy#your-rights', label: 'Your rights' } },
  { title: 'Content removal', text: 'Rights holders can ask us to review or remove content. Include the page URL and a short description.', subject: 'Content removal request', cta: 'Submit a request' },
  { title: 'Story tips', text: 'Know about a story we should be summarizing? Send us the link to the original report.', subject: 'Story tip', cta: 'Send a tip' },
];

export default function ContactPage() {
  return (
    <StaticPage
      eyebrow="Contact"
      title="Contact Us"
      intro="We read every message. Pick the topic that fits best, and we will point your email to the right place."
    >
      <div className="border border-current/15 rounded-md p-6 sm:p-8 mb-10 text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-600 mb-3">Email</p>
        <a href={`mailto:${EMAIL}`} className="font-serif text-2xl sm:text-4xl font-bold hover:text-red-600 transition-colors break-all">
          {EMAIL}
        </a>
        <p className="mt-4 text-sm opacity-70">We aim to reply within 3–5 business days.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {topics.map((t) => (
          <div key={t.title} className="border border-current/15 rounded-md p-5 flex flex-col">
            <h2 className="font-serif text-lg font-bold">{t.title}</h2>
            <p className="mt-2 text-sm leading-6 opacity-80 flex-1">{t.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={mail(t.subject)}
                className="inline-block bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-xs transition-colors"
              >
                {t.cta}
              </a>
              {t.link && <A href={t.link.href}>{t.link.label}</A>}
            </div>
          </div>
        ))}
      </div>

      <P>
        Prefer social media? You can find us through the <strong>Follow us</strong> menu at the top of the page. For anything sensitive, such as privacy requests,
        please use email so that we can verify and respond securely.
      </P>
    </StaticPage>
  );
}

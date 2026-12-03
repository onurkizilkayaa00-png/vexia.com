import type { Metadata } from 'next';
import StaticPage, { A, P, UL, type StaticSection } from '@/app/_components/StaticPage';
import CookiePreferences from './CookiePreferences';

export const metadata: Metadata = {
  title: 'Cookie Preferences | The Vexia',
  description: 'Choose which cookies and similar technologies The Vexia may use on your device.',
  alternates: { canonical: '/cookie-preferences' },
};

const sections: StaticSection[] = [
  {
    id: 'what-are-cookies',
    title: 'What are cookies?',
    body: (
      <>
        <P>
          Cookies are small text files that a website stores on your device. We also use similar technologies, such as local storage, which work in a comparable way. They
          help a site remember who you are, keep it secure and understand how it is used.
        </P>
      </>
    ),
  },
  {
    id: 'how-we-use-them',
    title: 'How we use them',
    body: (
      <>
        <UL>
          <li><strong>Strictly necessary:</strong> security, load balancing, and remembering your cookie choice. The site cannot work properly without them.</li>
          <li><strong>Preferences:</strong> remembering display settings such as light or dark mode.</li>
          <li><strong>Analytics:</strong> aggregated statistics about visits, popular stories and performance, so that we can improve the service.</li>
          <li><strong>Embedded media:</strong> content from other providers, such as YouTube videos, which can set their own cookies when they load.</li>
        </UL>
        <P>We do not use cookies to sell your personal data.</P>
      </>
    ),
  },
  {
    id: 'your-choice',
    title: 'How your choice is stored',
    body: (
      <>
        <P>
          Your choice is saved in your browser on this device. If you clear your browser data or use another browser or device, you will be asked again. You can come back to
          this page at any time to change your mind; withdrawing consent is as easy as giving it.
        </P>
      </>
    ),
  },
  {
    id: 'browser-settings',
    title: 'Managing cookies in your browser',
    body: (
      <>
        <P>
          Most browsers let you view, block and delete cookies in their settings. Blocking all cookies may stop parts of the site from working. Third-party providers also
          offer their own controls, for example in your Google account for YouTube.
        </P>
      </>
    ),
  },
  {
    id: 'more-information',
    title: 'More information',
    body: (
      <>
        <P>
          Read our <A href="/privacy-policy">Privacy Policy</A> to learn how we handle personal data, or write to <A href="mailto:info@thevexia.com">info@thevexia.com</A> if
          you have questions.
        </P>
      </>
    ),
  },
];

export default function CookiePreferencesPage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Cookie Preferences"
      intro="You decide which cookies we may use. Necessary cookies keep the site running; everything else is optional."
      updated="November 19, 2026"
      sections={sections}
    >
      <CookiePreferences />
    </StaticPage>
  );
}

import type { Metadata } from 'next';
import StaticPage, { A, Callout, H3, P, UL, type StaticSection } from '@/app/_components/StaticPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | The Vexia',
  description: 'How The Vexia collects, uses and protects your personal data, and the rights you have over it.',
  alternates: { canonical: '/privacy-policy' },
};

const sections: StaticSection[] = [
  {
    id: 'scope',
    title: 'Who we are and what this policy covers',
    body: (
      <>
        <P>
          The Vexia (“we”, “us”, “our”) operates thevexia.com, a news summary service that brings together the most important stories from leading
          news outlets around the world and offers readers a short summary with the option to read the longer version.
        </P>
        <P>
          This Privacy Policy explains what personal data we collect when you visit our website, how we use it, who we share it with and what choices you
          have. It applies to thevexia.com and its sub-pages. It does not apply to external websites that we link to, such as the original publishers of the
          stories we summarize or our social media profiles.
        </P>
        <P>
          For data protection purposes, The Vexia acts as the data controller. You can reach us at any time at <A href="mailto:info@thevexia.com">info@thevexia.com</A>.
        </P>
      </>
    ),
  },
  {
    id: 'data-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <P>We keep data collection to what is needed to run and improve the service. Depending on how you use the site, we may collect:</P>
        <H3>Information you give us</H3>
        <UL>
          <li><strong>Account details:</strong> if you sign in or create an account, your name, email address and the credentials needed to secure the account.</li>
          <li><strong>Messages:</strong> the content of emails or forms you send us, including correction requests, press enquiries and privacy requests.</li>
          <li><strong>Search queries:</strong> the terms you type into the site search so that we can show you results.</li>
        </UL>
        <H3>Information collected automatically</H3>
        <UL>
          <li><strong>Device and connection data:</strong> IP address, browser type and version, operating system, language and approximate location derived from the IP address.</li>
          <li><strong>Usage data:</strong> pages and stories viewed, referring page, time spent, scroll and click interactions, and error logs.</li>
          <li><strong>Preferences:</strong> settings you choose on the site, such as light or dark mode and your cookie choices.</li>
        </UL>
        <H3>Information from third parties</H3>
        <P>
          If you use embedded third-party features, for example a YouTube video in our Shorts player, that provider may collect data directly from your browser
          under its own privacy policy.
        </P>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use your information',
    body: (
      <>
        <UL>
          <li>To deliver the website, load stories and videos, and keep your preferences such as dark mode.</li>
          <li>To operate sign-in, secure accounts and prevent fraud, abuse and unauthorized access.</li>
          <li>To understand which stories and features are useful so that we can improve speed, accuracy and design.</li>
          <li>To answer your messages, handle correction requests and process privacy requests.</li>
          <li>To send service-related messages and, only where you have agreed, newsletters or updates.</li>
          <li>To comply with legal obligations and to establish, exercise or defend legal claims.</li>
        </UL>
        <P>We do not sell your personal data, and we do not use it to make decisions that have legal effects on you.</P>
      </>
    ),
  },
  {
    id: 'legal-bases',
    title: 'Legal bases for processing',
    body: (
      <>
        <P>
          Where the EU/UK General Data Protection Regulation (GDPR) or the Turkish Personal Data Protection Law No. 6698 (KVKK) applies, we process personal data on
          one or more of the following bases:
        </P>
        <UL>
          <li><strong>Consent</strong>, for example for non-essential cookies and newsletters. You can withdraw consent at any time.</li>
          <li><strong>Contract</strong>, when processing is needed to provide an account or a feature you asked for.</li>
          <li><strong>Legitimate interests</strong>, such as securing the site, measuring performance and improving the service, balanced against your rights.</li>
          <li><strong>Legal obligation</strong>, where the law requires us to keep or disclose information.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and similar technologies',
    body: (
      <>
        <P>
          We use cookies and similar technologies such as local storage to keep the site working, remember your choices and, where you allow it, measure how the
          site is used. You can review and change your choices at any time on the <A href="/cookie-preferences">Cookie Preferences</A> page.
        </P>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share information with',
    body: (
      <>
        <P>We share personal data only when it is necessary and only with:</P>
        <UL>
          <li><strong>Service providers</strong> that help us operate the site, such as hosting, content delivery, security, analytics and email delivery. They may process data only on our instructions.</li>
          <li><strong>Embedded content providers</strong>, such as YouTube, when you load or play their content on our pages.</li>
          <li><strong>Authorities and advisers</strong>, where required by law, court order or to protect our rights, users or the public.</li>
          <li><strong>A successor</strong>, if The Vexia is involved in a merger, acquisition or restructuring, in which case this policy continues to apply to your data.</li>
        </UL>
        <Callout title="External links">
          Our summaries link to the original reporting on other websites. When you leave thevexia.com, the privacy policy of that site applies, not this one.
        </Callout>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep data',
    body: (
      <>
        <P>
          We keep personal data only for as long as needed for the purposes described above. As a general rule, server logs are kept for a short period for security and
          debugging, account data is kept while your account is active, and messages you send us are kept for as long as needed to handle your request and meet legal
          requirements. When data is no longer needed, we delete or anonymize it.
        </P>
      </>
    ),
  },
  {
    id: 'transfers',
    title: 'International transfers',
    body: (
      <>
        <P>
          Our service providers may process data in countries other than your own. Where personal data is transferred outside the European Economic Area, the UK or
          Türkiye, we rely on appropriate safeguards such as adequacy decisions or standard contractual clauses, as required by applicable law.
        </P>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <>
        <P>
          We use technical and organizational measures designed to protect personal data, including encrypted connections (HTTPS), access controls and the principle of
          least privilege. No system is completely secure, so we cannot guarantee absolute security. If a breach affects your rights, we will notify you and the
          relevant authority as required by law.
        </P>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <P>Depending on where you live, you may have the right to:</P>
        <UL>
          <li>Ask whether we process your data and request a copy of it.</li>
          <li>Have inaccurate or incomplete data corrected.</li>
          <li>Ask us to delete your data or restrict how we use it.</li>
          <li>Object to processing that is based on legitimate interests, including for direct marketing.</li>
          <li>Receive your data in a portable, machine-readable format.</li>
          <li>Withdraw consent at any time, without affecting processing that took place before withdrawal.</li>
          <li>Lodge a complaint with your data protection authority, such as the Turkish Personal Data Protection Authority (KVKK) or your local EU/UK supervisory authority.</li>
        </UL>
        <P>
          To exercise any of these rights, email <A href="mailto:info@thevexia.com?subject=Privacy%20request">info@thevexia.com</A> with the subject “Privacy request”. We may need
          to verify your identity first, and we aim to respond within 30 days.
        </P>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    body: (
      <>
        <P>
          The Vexia is a general news service and is not directed at children under 16. We do not knowingly collect personal data from children. If you believe a child has
          given us personal data, please contact us and we will delete it.
        </P>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <>
        <P>
          We may update this policy from time to time. When we make material changes, we will update the “Last updated” date at the top of this page and, where
          appropriate, give you additional notice. Please review it periodically.
        </P>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <>
        <P>
          Questions about this policy or about how we handle your data? Write to us at <A href="mailto:info@thevexia.com">info@thevexia.com</A> or visit
          our <A href="/contact">Contact</A> page.
        </P>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="We collect as little personal data as we can, we explain clearly what we do with it, and we give you control over it."
      updated="November 19, 2026"
      sections={sections}
    />
  );
}

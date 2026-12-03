import type { Metadata } from 'next';
import StaticPage, { A, Callout, P, UL, type StaticSection } from '@/app/_components/StaticPage';

export const metadata: Metadata = {
  title: 'Terms of Service | The Vexia',
  description: 'The terms that apply when you use thevexia.com, including content, acceptable use and liability.',
  alternates: { canonical: '/terms-of-service' },
};

const sections: StaticSection[] = [
  {
    id: 'acceptance',
    title: 'Acceptance of these terms',
    body: (
      <>
        <P>
          By accessing or using thevexia.com (the “Service”), you agree to these Terms of Service and to our <A href="/privacy-policy">Privacy Policy</A>. If you do not agree,
          please do not use the Service. If you use the Service on behalf of an organization, you confirm that you are authorized to accept these terms for it.
        </P>
      </>
    ),
  },
  {
    id: 'the-service',
    title: 'What The Vexia is',
    body: (
      <>
        <P>
          The Vexia is a news summary service. We gather important stories from leading news outlets around the world, condense them into short, readable summaries and,
          where available, provide a longer version and a link to the original reporting.
        </P>
        <Callout title="Please note">
          The Vexia is a secondary source. Our summaries are based on reporting by other publishers. For critical decisions, and whenever precise wording matters, please
          read the original source that we link to.
        </Callout>
      </>
    ),
  },
  {
    id: 'using-the-service',
    title: 'Using the Service',
    body: (
      <>
        <P>You may use the Service for lawful, personal and non-commercial purposes. You agree not to:</P>
        <UL>
          <li>Copy, scrape, crawl or republish our content in bulk, or use automated tools to access the Service, without our written permission.</li>
          <li>Attempt to gain unauthorized access to the Service, other accounts, or our systems and networks.</li>
          <li>Introduce malware, probe for vulnerabilities, or interfere with the normal operation or performance of the Service.</li>
          <li>Use the Service to harass others, to infringe anyone’s rights, or to violate any applicable law.</li>
          <li>Misrepresent your identity or your affiliation with The Vexia.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Accounts',
    body: (
      <>
        <P>
          Some features may require an account. You are responsible for providing accurate information, keeping your credentials confidential and for all activity under
          your account. Tell us promptly at <A href="mailto:info@thevexia.com">info@thevexia.com</A> if you suspect unauthorized use. We may suspend or close accounts that
          breach these terms.
        </P>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property and third-party content',
    body: (
      <>
        <P>
          The Vexia name, logos, design, layout and the way our content is selected and presented belong to The Vexia and are protected by intellectual property laws. You
          may share links to our pages and use short excerpts with attribution for fair, non-commercial purposes.
        </P>
        <P>
          Our summaries refer to reporting published by third parties. The copyright and other rights in the original articles, images, video and trademarks remain with
          their respective owners, and we aim to credit and link to the original source. Embedded content, such as YouTube videos, is provided by the respective platform
          and is subject to its terms.
        </P>
        <P>
          If you are a rights holder and believe that content on the Service infringes your rights, please email <A href="mailto:info@thevexia.com?subject=Content%20removal%20request">info@thevexia.com</A> with
          the subject “Content removal request”, the URL in question and a description of your rights. We will review it promptly.
        </P>
      </>
    ),
  },
  {
    id: 'accuracy',
    title: 'Accuracy and no professional advice',
    body: (
      <>
        <P>
          We work hard to be fast and accurate, and we describe our standards on the <A href="/editorial-standards">Editorial Standards</A> page. Nevertheless, news changes
          quickly and errors can occur, including in automated summaries. Content on the Service is provided for general information only. It is not legal, financial,
          medical, investment or other professional advice, and you should not rely on it as such.
        </P>
      </>
    ),
  },
  {
    id: 'third-party-links',
    title: 'Third-party links and services',
    body: (
      <>
        <P>
          The Service contains links to websites and services that we do not own or control. We are not responsible for their content, availability, accuracy or privacy
          practices, and a link does not mean that we endorse them.
        </P>
      </>
    ),
  },
  {
    id: 'feedback',
    title: 'Feedback',
    body: (
      <>
        <P>
          If you send us ideas, suggestions or corrections, you allow us to use them to improve the Service without obligation or compensation to you. We will not publish
          your personal details without your permission.
        </P>
      </>
    ),
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    body: (
      <>
        <P>
          The Service is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, we disclaim all warranties, express or implied, including
          warranties of merchantability, fitness for a particular purpose, accuracy, completeness and non-infringement. We do not guarantee that the Service will be
          uninterrupted, secure or error-free.
        </P>
      </>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <>
        <P>
          To the fullest extent permitted by law, The Vexia and its owners, contributors and partners will not be liable for any indirect, incidental, special,
          consequential or punitive damages, or for loss of profits, data or goodwill, arising from your use of, or inability to use, the Service. Nothing in these terms
          limits liability that cannot be limited under applicable law.
        </P>
      </>
    ),
  },
  {
    id: 'termination',
    title: 'Suspension and termination',
    body: (
      <>
        <P>
          We may suspend or restrict access to the Service at any time, with or without notice, if we reasonably believe that you have breached these terms or that your use
          creates risk or legal exposure. You may stop using the Service at any time.
        </P>
      </>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing law',
    body: (
      <>
        <P>
          These terms are governed by the laws of the Republic of Türkiye. Any dispute that cannot be resolved amicably will be subject to the exclusive jurisdiction of the
          courts of Istanbul, without prejudice to any mandatory consumer rights that you may have in your country of residence.
        </P>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <>
        <P>
          We may revise these terms from time to time. The updated version will be posted on this page with a new “Last updated” date. Your continued use of the Service
          after a change means that you accept the revised terms.
        </P>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <>
        <P>
          Questions about these terms? Email <A href="mailto:info@thevexia.com">info@thevexia.com</A> or use our <A href="/contact">Contact</A> page.
        </P>
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Terms of Service"
      intro="The ground rules for using The Vexia: what we offer, what we expect from you, and where our responsibility ends."
      updated="November 19, 2026"
      sections={sections}
    />
  );
}

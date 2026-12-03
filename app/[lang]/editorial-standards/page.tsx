import type { Metadata } from 'next';
import StaticPage, { A, Callout, H3, OL, P, UL, type StaticSection } from '@/app/_components/StaticPage';

export const metadata: Metadata = {
  title: 'Editorial Standards | The Vexia',
  description: 'How The Vexia selects sources, summarizes and verifies stories, discloses automation, and corrects mistakes.',
  alternates: { canonical: '/editorial-standards' },
};

const sections: StaticSection[] = [
  {
    id: 'purpose',
    title: 'Our purpose',
    body: (
      <>
        <P>
          The Vexia exists to give readers the most important news from the world’s leading sites in the fastest, clearest and most accurate form possible, a short
          summary first, the long version if you want it, and a link to the original reporting. These standards describe the rules we hold ourselves to. They apply to
          every story we publish, whoever or whatever prepares it.
        </P>
      </>
    ),
  },
  {
    id: 'what-we-publish',
    title: 'What we publish: a summary-first model',
    body: (
      <>
        <P>
          We are a summary service, not an original newsroom. That shapes how we work:
        </P>
        <UL>
          <li>Every story is based on reporting by one or more identifiable, named sources, which we credit.</li>
          <li>We do not present other outlets’ original reporting, interviews or investigations as our own.</li>
          <li>Each story includes a short summary and, where available, a longer version. Both link back to the original source.</li>
          <li>We keep analysis and opinion clearly separate from factual summaries, and we label them when they appear.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'sources',
    title: 'How we choose sources',
    body: (
      <>
        <P>We only summarize stories from sources that meet these criteria:</P>
        <UL>
          <li><strong>Established reputation:</strong> a long-standing record of accurate reporting, or an official body or primary source for the facts concerned.</li>
          <li><strong>Editorial accountability:</strong> a named publisher, visible editorial standards and a public corrections process.</li>
          <li><strong>Transparency:</strong> clear authorship, dates and attribution of facts to people, documents or data.</li>
          <li><strong>Diversity:</strong> for major or contested stories we draw on more than one source, and on sources with different editorial perspectives where possible.</li>
        </UL>
        <P>
          Primary documents, such as official statements, court filings, company filings and datasets, are preferred over secondhand accounts. We stop using sources that
          repeatedly publish inaccurate or unaccountable material.
        </P>
      </>
    ),
  },
  {
    id: 'summarization',
    title: 'How we summarize',
    body: (
      <>
        <P>Every summary follows the same workflow. Its aim is to shorten a story without changing what it says.</P>
        <OL>
          <li><strong>Select.</strong> Identify significant stories and group reports about the same event so that we do not publish duplicates.</li>
          <li><strong>Extract.</strong> Pull out the key facts: who, what, when, where, why and how, with exact names, numbers, dates and places.</li>
          <li><strong>Draft.</strong> Write a neutral, plain-language summary that leads with the most important fact and adds no claims that are not in the sources.</li>
          <li><strong>Check.</strong> Compare the draft against the source text: figures, names, quotations, attribution and the strength of each claim.</li>
          <li><strong>Attribute and link.</strong> Credit the source and link to the original report.</li>
          <li><strong>Publish and monitor.</strong> Timestamp the story and update it as the situation changes.</li>
        </OL>
        <Callout title="Rules for summaries">
          Summaries must not add facts, speculate, exaggerate or change the certainty of a claim. “Alleged”, “reportedly” and “according to” stay in when the source uses them.
          Quotations are reproduced exactly or paraphrased clearly, never altered.
        </Callout>
      </>
    ),
  },
  {
    id: 'verification',
    title: 'Accuracy and verification',
    body: (
      <>
        <P>Speed matters, but a fast wrong story is worse than a slightly later correct one. For significant claims we apply these principles:</P>
        <UL>
          <li><strong>Cross-check:</strong> important or surprising claims are compared against at least one additional reliable source, or a primary document, where available.</li>
          <li><strong>Distinguish certainty:</strong> we separate what is confirmed from what is reported, claimed, alleged or disputed, and we say so.</li>
          <li><strong>Flag the unconfirmed:</strong> single-source, unverified or fast-changing information is labeled as such, or held back until more is known.</li>
          <li><strong>Numbers in context:</strong> statistics are accompanied by their source, the date, and the units or base that make them meaningful.</li>
          <li><strong>Images and video:</strong> we do not present media as showing an event unless its source and context are credible.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'automation',
    title: 'Use of automation and AI',
    body: (
      <>
        <P>
          We use automated and AI-assisted tools to help us scan sources, group related reports and draft summaries at the speed our readers expect. We want you to know
          that, and to know where the limits are.
        </P>
        <UL>
          <li>Automated drafting is bound by the same rules as every other part of this page: attribution, no invented facts, and verification of key details.</li>
          <li>AI tools can make mistakes, including misreading a source or stating something with more certainty than it deserves. That is why we publish a corrections process and why every story links to its original source.</li>
          <li>We do not use AI to fabricate quotes, people, sources, images or events, and we do not present AI-generated imagery as real photography.</li>
          <li>We review and improve our processes regularly based on errors that are reported to us.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'attribution',
    title: 'Attribution and copyright',
    body: (
      <>
        <P>
          We respect the work of the journalists and publishers whose reporting our summaries are based on. We credit our sources, link to the original article, keep any
          quotation short, and write summaries in our own words rather than copying text. If a publisher asks us to change or remove a summary, we will review the request
          promptly. See our <A href="/terms-of-service#intellectual-property">Terms of Service</A> for how to submit a content removal request.
        </P>
      </>
    ),
  },
  {
    id: 'speed',
    title: 'Breaking news and updates',
    body: (
      <>
        <P>
          When a story is developing, we publish what is confirmed, say what is not yet known, and update as new information arrives. Updated stories carry a visible
          timestamp. We would rather publish a short, accurate summary and expand it than publish a long one that turns out to be wrong.
        </P>
      </>
    ),
  },
  {
    id: 'language',
    title: 'Neutrality, headlines and language',
    body: (
      <>
        <UL>
          <li>Headlines must accurately reflect the story. We do not use clickbait, misleading framing or exaggeration to attract attention.</li>
          <li>We use neutral, precise language and avoid loaded terms unless they appear in a quotation, in which case they are attributed.</li>
          <li>We aim to give fair weight to the main perspectives in a story and do not advocate for political parties, candidates or causes in news summaries.</li>
          <li>We take extra care with stories involving minors, victims of crime or violence, and graphic content, and avoid publishing material that is gratuitously distressing.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'independence',
    title: 'Independence and conflicts of interest',
    body: (
      <>
        <P>
          Story selection and wording are not for sale. If we ever publish sponsored or promotional content, it will be clearly labeled and kept separate from news
          summaries, and it will never influence what we cover or how we describe it. We aim to avoid conflicts of interest and to disclose them when they cannot be avoided.
        </P>
      </>
    ),
  },
  {
    id: 'corrections',
    title: 'Corrections policy',
    body: (
      <>
        <P>We make mistakes, and when we do we fix them openly and quickly.</P>
        <H3>How to report an error</H3>
        <P>
          Email <A href="mailto:info@thevexia.com?subject=Correction%20request">info@thevexia.com</A> with the subject “Correction request”, the link to the page, what you believe is wrong, and,
          if possible, a source that shows the correct information.
        </P>
        <H3>What happens next</H3>
        <UL>
          <li>We review each report and aim to respond within 3–5 business days. Serious factual errors are prioritized.</li>
          <li><strong>Minor errors</strong>, such as typos and formatting, are corrected quietly.</li>
          <li><strong>Factual errors</strong> are corrected in the story, and a dated correction note explains what changed.</li>
          <li><strong>Significant errors</strong> are corrected prominently. If a story cannot be supported, we will retract it and say why.</li>
          <li>We do not delete errors silently when they have materially affected what readers were told.</li>
        </UL>
      </>
    ),
  },
  {
    id: 'review',
    title: 'Reviewing these standards',
    body: (
      <>
        <P>
          These standards are a living document. We review them regularly as our tools, our sources and our readers’ needs change, and we post the date of the latest update at
          the top of this page. Suggestions are welcome at <A href="mailto:info@thevexia.com">info@thevexia.com</A>.
        </P>
      </>
    ),
  },
];

export default function EditorialStandardsPage() {
  return (
    <StaticPage
      eyebrow="Editorial"
      title="Editorial Standards"
      intro="Fast does not have to mean careless. These are the rules we follow to select, summarize, verify and correct the stories we share with you."
      updated="November 19, 2026"
      sections={sections}
    />
  );
}

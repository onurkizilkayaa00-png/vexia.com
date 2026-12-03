import type { Metadata } from 'next';
import Link from '@/app/_components/LocaleLink';
import StaticPage, { A, P, UL, type StaticSection } from '@/app/_components/StaticPage';
import { categories } from '../category/[slug]/categoryData';

export const metadata: Metadata = {
  title: 'About Us | The Vexia',
  description: 'The Vexia summarizes the most important stories from the world’s leading news sites, fast and accurately, with the full story one click away.',
  alternates: { canonical: '/about' },
};

const steps = [
  { n: '01', title: 'Select', text: 'We follow the world’s leading news outlets and pick the stories that matter most, not the ones that merely trend.' },
  { n: '02', title: 'Summarize', text: 'Each story is condensed into a clear, fact-first summary that you can read in under a minute.' },
  { n: '03', title: 'Go deeper', text: 'Want the whole picture? Open the longer version, or follow the link to the original reporting.' },
];

const sections: StaticSection[] = [
  {
    id: 'mission',
    title: 'Our mission',
    body: (
      <>
        <P>
          There is more news than anyone can read. The Vexia exists to close that gap: we take the most important stories from the world’s biggest and most trusted news
          sites, summarize them for you, and share them with our readers, fast. If a story grabs you, you can read the longer version right here.
        </P>
        <P>Our promise is simple: the fastest and most accurate news summaries, so you can stay informed without spending your whole day doing it.</P>
      </>
    ),
  },
  {
    id: 'how-it-works',
    title: 'How it works',
    body: (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
        {steps.map((s) => (
          <div key={s.n} className="border border-current/15 rounded-md p-5">
            <p className="font-mono text-xs font-bold text-red-600 tracking-widest">{s.n}</p>
            <h3 className="font-serif text-xl font-bold mt-2 mb-2">{s.title}</h3>
            <p className="text-sm leading-6 opacity-80">{s.text}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'what-we-cover',
    title: 'What we cover',
    body: (
      <>
        <P>From breaking world news to culture, we cover the topics our readers care about most. Pick a section to start reading:</P>
        <ul className="flex flex-wrap gap-2 mb-4">
          {categories.map((c) => (
            <li key={c.label}>
              <Link
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-block border border-current/20 rounded-full px-3.5 py-1.5 text-sm hover:border-red-600 hover:text-red-600 transition-colors"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'principles',
    title: 'What we stand for',
    body: (
      <>
        <UL>
          <li><strong>Speed with care.</strong> We aim to be first to summarize, but never at the cost of getting the facts wrong.</li>
          <li><strong>Accuracy.</strong> Names, numbers, dates and quotes in a summary must match what the original source reported.</li>
          <li><strong>Transparency.</strong> We always credit the original source and link to it. We say when a story is still developing.</li>
          <li><strong>Respect for original journalism.</strong> We point readers to the reporters and publishers who did the work.</li>
          <li><strong>Clarity.</strong> Plain language, neutral wording, no clickbait.</li>
        </UL>
        <P>
          The details are on our <A href="/editorial-standards">Editorial Standards</A> page, including how we handle corrections.
        </P>
      </>
    ),
  },
  {
    id: 'transparency',
    title: 'A note on how we work',
    body: (
      <>
        <P>
          The Vexia is a summary service, not an original newsroom. We do not claim the original reporting as our own: our stories are summaries based on reporting by
          other publishers, and we link back to them. We use automated and AI-assisted tools to help us select and summarize stories at speed, and we explain this openly
          in our Editorial Standards.
        </P>
      </>
    ),
  },
  {
    id: 'get-in-touch',
    title: 'Get in touch',
    body: (
      <>
        <P>
          Found a mistake, have a story tip, or want to work with us? We would love to hear from you at <A href="mailto:info@thevexia.com">info@thevexia.com</A> or on
          our <A href="/contact">Contact</A> page.
        </P>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <StaticPage
      eyebrow="About The Vexia"
      title="The world’s biggest stories, in minutes."
      intro="We bring together the most important news from the world’s leading sites, summarize it for you, and let you read the longer version whenever you want."
      sections={sections}
    />
  );
}

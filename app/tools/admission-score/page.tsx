import type { Metadata } from 'next';
import Link from 'next/link';
import { AdmissionScoreTool } from '@/components/admission-score/admission-score-tool';
import { ORG_ID, SITE_URL, pageMetadata, safeJson } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Free Admission Score for Coaching Institute Websites',
  description:
    "Scan your coaching institute's website in under a minute: speed, SEO, local visibility, AI search readiness and enquiry-form friction scored, with your top fixes. Free.",
  path: '/tools/admission-score',
});

const checks = [
  {
    title: 'Technical health & speed',
    body: 'Page speed on mobile, indexability, HTTPS and the basics that decide whether Google can show your course pages at all.',
  },
  {
    title: 'On-page SEO',
    body: 'Titles, headings and content for the searches students and parents actually make, such as "NEET coaching in Kukatpally" or "TNPSC coaching in Anna Nagar".',
  },
  {
    title: 'Local visibility',
    body: 'Signals that help each branch appear in Google Maps and "near me" results: address details, local schema and location pages.',
  },
  {
    title: 'AI search readiness',
    body: 'Whether answer engines and AI overviews can understand your courses, fees, batches and results from your pages.',
  },
  {
    title: 'Enquiry journey',
    body: 'How easily a visitor can call, WhatsApp, book a demo class or submit a form — the step where most institute websites lose students.',
  },
];

const faqs = [
  {
    q: 'What does the Admission Score check?',
    a: 'It scores five areas of your institute website out of 100: technical health and speed, on-page SEO, local visibility, AI search readiness, and the enquiry journey. You see your overall score and your top issues immediately.',
  },
  {
    q: 'Is the Admission Score really free?',
    a: 'Yes. You see your score and top issues without signing up. If you want the full category-by-category report with fixes, you can unlock it with your name, email and phone, and ErnestPath will follow up personally.',
  },
  {
    q: 'Which institutes is it built for?',
    a: 'Coaching and training institutes in India — NEET, JEE, EAMCET, UPSC and state PSC, bank and SSC, CA, IELTS and IT or software training — single-branch or multi-branch, including institutes in Hyderabad and Chennai.',
  },
  {
    q: 'Does a high score guarantee more admissions?',
    a: 'No. The score measures how well your website is set up to be found and to turn visitors into enquiries. Admissions also depend on your courses, fees, results, counselling and follow-up.',
  },
  {
    q: 'What should I do after getting my score?',
    a: 'Fix the top issues first — they are ranked by impact. If you want help, ErnestPath offers SEO, website development and Google/Meta Ads built specifically for coaching institutes.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/tools/admission-score#app`,
      name: 'ErnestPath Admission Score',
      url: `${SITE_URL}/tools/admission-score`,
      description:
        'Free website diagnostic for coaching and training institutes covering speed, SEO, local visibility, AI search readiness and enquiry journey.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      provider: { '@id': ORG_ID },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Admission Score', item: `${SITE_URL}/tools/admission-score` },
      ],
    },
  ],
};

export default function AdmissionScorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />

      <section className="px-6 pb-20 pt-40">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-noir/10 bg-noir/[0.03] px-4 py-1.5 text-sm text-muted">
            Free Admission Score for coaching institutes
          </p>
          <h1 className="font-serif text-3xl text-noir sm:text-4xl">
            Free Admission Score for your institute&apos;s website
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            See what&apos;s costing you enquiries in under a minute: speed, SEO, local visibility, AI search
            readiness and enquiry-form friction, scored out of 100 with your top fixes.
          </p>
        </div>

        <AdmissionScoreTool />
      </section>

      <section className="border-t border-noir/8 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-2xl text-noir sm:text-3xl">What the Admission Score checks</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Five areas that decide whether students find your institute on Google and then actually enquire.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {checks.map((c) => (
              <div key={c.title} className="rounded-2xl border border-noir/8 bg-white/60 p-6">
                <h3 className="font-semibold text-noir">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-noir/8 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl text-noir sm:text-3xl">Admission Score FAQs</h2>
          <div className="mt-8 divide-y divide-noir/8">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none font-semibold text-noir">{f.q}</summary>
                <p className="mt-3 text-sm leading-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted">
            Want help fixing what the score finds? See{' '}
            <Link href="/services/seo" className="font-semibold text-noir underline underline-offset-4">
              SEO services for coaching institutes
            </Link>
            ,{' '}
            <Link href="/services/website-development" className="font-semibold text-noir underline underline-offset-4">
              website development
            </Link>{' '}
            and{' '}
            <Link href="/services/ads" className="font-semibold text-noir underline underline-offset-4">
              Google &amp; Meta Ads
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}

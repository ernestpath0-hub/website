import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Ban, ClipboardList, FileText, Mail, PhoneCall, ScanSearch } from 'lucide-react';
import { ProjectEnquiryForm } from '@/components/contact/project-enquiry-form';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { CONTACT_EMAIL, ORG_ID, RESPONSE_PROMISE, REVIEW_CALL, SITE_URL, pageMetadata, safeJson } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Contact ErnestPath — Websites, SEO & Ads for Coaching Institutes',
  description:
    'Tell us about your coaching institute. We review your site first, reply within one working day and send a written scope before any work starts.',
  path: '/contact',
  absoluteTitle: true,
});

const steps = [
  { icon: ClipboardList, title: 'We look at your institute first', body: 'Before we speak, we review your website, course pages and how you show up on Google and Maps.' },
  { icon: PhoneCall, title: `We reply ${RESPONSE_PROMISE}`, body: `A real person contacts you on WhatsApp, phone or email to fix ${REVIEW_CALL}.` },
  { icon: FileText, title: 'You get a written plan', body: 'If there is a fit: scope, deliverables, timeline and price in writing. No obligation.' },
];

const never = [
  'Guarantee rankings, leads or admissions — nobody honestly can',
  'Write fake reviews, results or urgency for your institute',
  'Start work or bill you before the scope is agreed in writing',
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_URL}/contact`,
  name: 'Contact ErnestPath',
  about: { '@id': ORG_ID },
  mainEntity: {
    '@id': ORG_ID,
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CONTACT_EMAIL, areaServed: 'IN', availableLanguage: ['en'] },
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
      <section className="px-4 pb-24 pt-36 sm:px-6 lg:pt-44">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <Breadcrumbs items={[{ name: 'Contact', href: '/contact' }]} className="mb-6" />
            <p className="text-xs font-bold uppercase tracking-[.2em] text-muted">Contact · Websites · SEO · Ads</p>
            <h1 className="mt-5 text-[clamp(2.4rem,4.4vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-noir">
              Tell us about your institute.
              <span className="block font-serif font-normal italic text-noir/70">We&apos;ll show you where admissions are leaking.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              Whether you need a new website, want to rank for your courses in Hyderabad or Chennai, or want ads that bring
              enquiries that actually pick up — start here.
            </p>

            <ol className="mt-12 space-y-7">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-noir text-[#c9ff3d]">
                    <s.icon size={18} />
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-noir">{i + 1}</span>
                  </span>
                  <span>
                    <span className="block font-semibold text-noir">{s.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-12 rounded-2xl border border-noir/10 bg-white/60 p-6">
              <p className="text-sm font-semibold text-noir">What we will never do</p>
              <ul className="mt-4 space-y-3">
                {never.map((n) => (
                  <li key={n} className="flex gap-2.5 text-sm text-noir/75">
                    <Ban size={15} className="mt-0.5 shrink-0 text-red-500" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link href="/tools/admission-score" className="group flex items-center justify-between gap-3 rounded-2xl border border-noir/10 p-5 transition hover:border-noir/30">
                <span className="flex items-center gap-3">
                  <ScanSearch size={18} />
                  <span>
                    <span className="block text-sm font-semibold text-noir">Not ready to talk?</span>
                    <span className="text-xs text-muted">Get a free Admission Score</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className="group flex items-center justify-between gap-3 rounded-2xl border border-noir/10 p-5 transition hover:border-noir/30">
                <span className="flex items-center gap-3">
                  <Mail size={18} />
                  <span>
                    <span className="block text-sm font-semibold text-noir">Prefer email?</span>
                    <span className="text-xs text-muted">{CONTACT_EMAIL}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="lg:sticky lg:top-32 lg:self-start">
            <ProjectEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

import { ClipboardList, FileText, PhoneCall } from 'lucide-react';
import { ProjectEnquiryForm } from './project-enquiry-form';
import { CONTACT_EMAIL, RESPONSE_PROMISE, REVIEW_CALL, type ServiceId } from '@/lib/site';

const copy: Record<ServiceId, { eyebrow: string; title: string; body: string }> = {
  website: {
    eyebrow: 'Start your website project',
    title: 'Tell us about your institute. We’ll tell you what your website needs.',
    body: 'New build or redesign — share the basics and we’ll review your current site before we talk.',
  },
  seo: {
    eyebrow: 'Start with SEO',
    title: 'Find out what it takes to rank for your courses and city.',
    body: 'Share your institute and the courses that matter most. We’ll check where you stand on Google before we speak.',
  },
  ads: {
    eyebrow: 'Plan your admission campaigns',
    title: 'Get a campaign plan before you spend another rupee.',
    body: 'Tell us your courses, cities and season. We’ll review your current ads and landing pages first.',
  },
  'not-sure': {
    eyebrow: 'Talk to us',
    title: 'Not sure where to start? Tell us the problem.',
    body: 'We’ll recommend the smallest change that would make the biggest difference — even if that isn’t us.',
  },
};

/** Drop-in "start a project" section for service pages. */
export function ProjectEnquirySection({ service }: { service: ServiceId }) {
  const c = copy[service];
  return (
    <section id="start" aria-labelledby={`start-${service}`} className="scroll-mt-32 bg-[#10110f] px-4 py-20 text-[#f3f0e8] lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#c9ff3d]">{c.eyebrow}</p>
          <h2 id={`start-${service}`} className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-.04em] sm:text-5xl">{c.title}</h2>
          <p className="mt-5 max-w-md leading-7 text-white/60">{c.body}</p>
          <ul className="mt-10 space-y-5">
            {[
              [ClipboardList, 'We review first', 'Your website and Google presence, before the call.'],
              [PhoneCall, `Reply ${RESPONSE_PROMISE}`, `To arrange ${REVIEW_CALL}.`],
              [FileText, 'Written scope & price', 'Before any work starts. No obligation.'],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof ClipboardList;
              return (
                <li key={t as string} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-[#c9ff3d]"><I size={18} /></span>
                  <span>
                    <span className="block font-semibold">{t as string}</span>
                    <span className="text-sm text-white/55">{d as string}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-sm text-white/45">
            Prefer email? <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-white/80 underline underline-offset-4">{CONTACT_EMAIL}</a>
          </p>
        </div>
        <ProjectEnquiryForm defaultService={service} tone="dark" />
      </div>
    </section>
  );
}

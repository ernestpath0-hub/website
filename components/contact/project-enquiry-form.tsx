'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, ChevronDown, Loader2, ShieldCheck } from 'lucide-react';
import { RESPONSE_PROMISE, REVIEW_CALL, SERVICES, type ServiceId } from '@/lib/site';
import { getFirstTouch, trackEvent } from '@/lib/analytics';

const subscribeNoop = () => () => {};

const BUDGETS = ['Not decided yet', 'Under ₹25,000 / month', '₹25,000 – ₹50,000 / month', '₹50,000 – ₹1,00,000 / month', 'Above ₹1,00,000 / month', 'One-time project'];
const TIMELINES = ['As soon as possible', 'Before the next admission season', 'In 1–3 months', 'Just exploring options'];
const CONTACT_PREFS = ['WhatsApp', 'Phone call', 'Email'];

interface Props {
  /** Pre-selects a service (used on service pages). */
  defaultService?: ServiceId;
  /** Visual variant: light card (default) or dark section. */
  tone?: 'light' | 'dark';
}

export function ProjectEnquiryForm({ defaultService, tone = 'light' }: Props) {
  // Pre-fill from ?service=&site=&score= (Admission Score "Book my free review" links here).
  const search = useSyncExternalStore(subscribeNoop, () => window.location.search, () => '');
  const params = new URLSearchParams(search);
  const queryService = params.get('service') as ServiceId | null;
  const prefillSite = params.get('site') ?? '';
  const prefillScore = params.get('score') ?? '';

  const initialServices: ServiceId[] = defaultService
    ? [defaultService]
    : queryService && SERVICES.some((s) => s.id === queryService)
      ? [queryService]
      : [];

  return (
    <FormInner
      key={`${initialServices.join(',')}|${prefillSite}`}
      initialServices={initialServices}
      prefillSite={prefillSite}
      prefillScore={prefillScore}
      tone={tone}
    />
  );
}

function FormInner({
  initialServices,
  prefillSite,
  prefillScore,
  tone,
}: {
  initialServices: ServiceId[];
  prefillSite: string;
  prefillScore: string;
  tone: 'light' | 'dark';
}) {
  const [services, setServices] = useState<ServiceId[]>(initialServices);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', institute: '', city: '', website: prefillSite, courses: '',
    branches: '', budget: '', timeline: '', contactPref: 'WhatsApp', message: '', company_fax: '',
  });
  const [showMore, setShowMore] = useState(!!prefillSite);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  const dark = tone === 'dark';
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggle = (id: ServiceId) =>
    setServices((cur) => (cur.includes(id) ? cur.filter((s) => s !== id) : id === 'not-sure' ? ['not-sure'] : [...cur.filter((s) => s !== 'not-sure'), id]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (services.length === 0) {
      setError('Pick at least one option under "What do you need help with?".');
      return;
    }
    setStatus('sending');
    const firstTouch = getFirstTouch();
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          services,
          source: 'contact',
          scoreContext: prefillScore ? `Came from Admission Score: ${prefillScore}/100 for ${prefillSite}` : undefined,
          landingPage: firstTouch.landingPage,
          referrer: firstTouch.referrer,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error ?? 'Something went wrong. Please try again.');
        setStatus('idle');
        return;
      }
      trackEvent('generate_lead', { method: 'contact_form', services: services.join(','), city: form.city || undefined });
      setStatus('done');
    } catch {
      setError('Could not send — please check your connection and try again.');
      setStatus('idle');
    }
  }

  const label = `mb-1.5 block text-sm font-medium ${dark ? 'text-white/85' : 'text-noir'}`;
  const field = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-lime ${
    dark ? 'border-white/15 bg-white/5 text-white placeholder:text-white/35' : 'border-noir/12 bg-white text-noir placeholder:text-noir/35'
  }`;

  if (status === 'done') {
    return (
      <div className={`rounded-3xl p-8 sm:p-10 ${dark ? 'bg-white/5 text-white' : 'border border-noir/10 bg-white text-noir'}`} role="status">
        <CheckCircle2 size={30} className="text-lime" />
        <h3 className="mt-4 font-serif text-3xl">Thanks{form.name ? `, ${form.name.split(' ')[0]}` : ''} — we&apos;ve got it.</h3>
        <p className={`mt-3 max-w-lg leading-7 ${dark ? 'text-white/65' : 'text-muted'}`}>Here&apos;s exactly what happens next:</p>
        <ol className="mt-6 space-y-4">
          {[
            ['We look at your institute first', `We review ${form.website || 'your website'} and how you show up on Google before we speak, so the call is useful.`],
            [`We contact you ${RESPONSE_PROMISE}`, `By ${form.contactPref.toLowerCase()}, to fix a time for ${REVIEW_CALL}.`],
            ['You get a clear, written plan', 'If there is a fit: scope, timeline and price in writing. No obligation, no pressure.'],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-bold text-noir">{i + 1}</span>
              <span>
                <span className="block font-semibold">{t}</span>
                <span className={`mt-0.5 block text-sm leading-6 ${dark ? 'text-white/60' : 'text-muted'}`}>{d}</span>
              </span>
            </li>
          ))}
        </ol>
        {!prefillScore && (
          <Link href="/tools/admission-score" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
            While you wait: get your free Admission Score <ArrowRight size={14} />
          </Link>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`rounded-3xl p-6 sm:p-9 ${dark ? 'bg-white/[0.04] ring-1 ring-white/10' : 'border border-noir/10 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,.25)]'}`} noValidate={false}>
      {prefillScore && (
        <p className={`mb-6 rounded-xl px-4 py-3 text-sm ${dark ? 'bg-lime/15 text-white' : 'bg-lime/20 text-noir'}`}>
          We&apos;ll use your Admission Score ({prefillScore}/100 for {prefillSite}) to prepare for the call.
        </p>
      )}

      <fieldset>
        <legend className={label}>What do you need help with?</legend>
        <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SERVICES.map((s) => {
            const on = services.includes(s.id);
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => toggle(s.id)}
                aria-pressed={on}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${
                  on
                    ? 'border-lime bg-lime text-noir'
                    : dark
                      ? 'border-white/15 text-white/80 hover:border-white/40'
                      : 'border-noir/12 text-noir/80 hover:border-noir/40'
                }`}
              >
                {s.short}
                {on && <Check size={15} />}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pe-name" className={label}>Your name</label>
          <input id="pe-name" required autoComplete="name" value={form.name} onChange={set('name')} className={field} placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="pe-institute" className={label}>Institute name</label>
          <input id="pe-institute" required autoComplete="organization" value={form.institute} onChange={set('institute')} className={field} placeholder="e.g. Sri Vidya NEET Academy" />
        </div>
        <div>
          <label htmlFor="pe-phone" className={label}>Phone / WhatsApp</label>
          <input id="pe-phone" required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={field} placeholder="+91" />
        </div>
        <div>
          <label htmlFor="pe-email" className={label}>Email</label>
          <input id="pe-email" required type="email" autoComplete="email" value={form.email} onChange={set('email')} className={field} placeholder="you@institute.com" />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="pe-message" className={label}>
          What&apos;s the main problem right now? <span className={dark ? 'text-white/40' : 'text-muted'}>(optional)</span>
        </label>
        <textarea
          id="pe-message"
          rows={3}
          value={form.message}
          onChange={set('message')}
          className={field}
          placeholder="e.g. We get website visits but few enquiries · Our ads leads don't pick up · We don't show on Google Maps in Kukatpally"
        />
      </div>

      <button
        type="button"
        onClick={() => setShowMore((v) => !v)}
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${dark ? 'text-white/75' : 'text-noir/75'}`}
        aria-expanded={showMore}
      >
        <ChevronDown size={16} className={`transition ${showMore ? 'rotate-180' : ''}`} />
        Add details so we can prepare (optional)
      </button>

      {showMore && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pe-city" className={label}>City</label>
            <input id="pe-city" list="pe-cities" value={form.city} onChange={set('city')} className={field} placeholder="Hyderabad, Chennai…" />
            <datalist id="pe-cities"><option value="Hyderabad" /><option value="Chennai" /><option value="Vijayawada" /><option value="Visakhapatnam" /><option value="Bengaluru" /></datalist>
          </div>
          <div>
            <label htmlFor="pe-website" className={label}>Current website</label>
            <input id="pe-website" value={form.website} onChange={set('website')} className={field} placeholder="yourinstitute.com (or none yet)" />
          </div>
          <div>
            <label htmlFor="pe-courses" className={label}>Courses / exams</label>
            <input id="pe-courses" value={form.courses} onChange={set('courses')} className={field} placeholder="NEET, JEE, EAMCET…" />
          </div>
          <div>
            <label htmlFor="pe-branches" className={label}>Number of branches</label>
            <input id="pe-branches" inputMode="numeric" value={form.branches} onChange={set('branches')} className={field} placeholder="1" />
          </div>
          <div>
            <label htmlFor="pe-budget" className={label}>Approximate budget</label>
            <select id="pe-budget" value={form.budget} onChange={set('budget')} className={field}>
              <option value="">Select…</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="pe-timeline" className={label}>When do you want to start?</label>
            <select id="pe-timeline" value={form.timeline} onChange={set('timeline')} className={field}>
              <option value="">Select…</option>
              {TIMELINES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
      )}

      <fieldset className="mt-6">
        <legend className={label}>Best way to reach you</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_PREFS.map((p) => (
            <label
              key={p}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${
                form.contactPref === p ? 'border-noir bg-noir text-white' : dark ? 'border-white/20 text-white/75' : 'border-noir/15 text-noir/75'
              } ${dark && form.contactPref === p ? '!border-lime !bg-lime !text-noir' : ''}`}
            >
              <input type="radio" name="contactPref" value={p} checked={form.contactPref === p} onChange={set('contactPref')} className="sr-only" />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot for bots. */}
      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company_fax} onChange={set('company_fax')} className="hidden" />

      {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-4 text-base font-semibold text-noir transition hover:-translate-y-0.5 disabled:opacity-70"
      >
        {status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <>Send — get {REVIEW_CALL} <ArrowRight size={18} /></>}
      </button>
      <p className={`mt-4 flex items-start justify-center gap-1.5 text-center text-xs ${dark ? 'text-white/45' : 'text-muted'}`}>
        <ShieldCheck size={13} className="mt-0.5 shrink-0" />
        A real person replies {RESPONSE_PROMISE}. Your details are used only to respond to you.
      </p>
    </form>
  );
}

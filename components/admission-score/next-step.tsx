'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, MailCheck } from 'lucide-react';
import type { AdmissionScoreResult } from '@/lib/admission-score/types';
import { RESPONSE_PROMISE, REVIEW_CALL } from '@/lib/site';
import { prioritisedIssues } from '@/lib/admission-score/report';

/** Shown after unlocking: confirms what happened and offers the human next step. */
export default function NextStep({
  result,
  emailedCopy,
  name,
}: {
  result: AdmissionScoreResult;
  emailedCopy: boolean;
  name: string;
}) {
  const urgent = prioritisedIssues(result).filter((c) => c.severity === 'critical' || c.severity === 'high').length;
  const host = (() => {
    try {
      return new URL(result.url).hostname.replace(/^www\./, '');
    } catch {
      return result.url;
    }
  })();
  const contactHref = `/contact?service=not-sure&site=${encodeURIComponent(host)}&score=${result.overallScore}`;

  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-noir/10 bg-white">
      <div className="flex items-start gap-3 border-b border-noir/8 bg-lime/15 px-6 py-4 text-sm text-noir">
        {emailedCopy ? <MailCheck size={18} className="mt-0.5 shrink-0" /> : <CheckCircle2 size={18} className="mt-0.5 shrink-0" />}
        <p>
          {name ? `Thanks, ${name}. ` : 'Thanks. '}
          Every fix is now unlocked below.
          {emailedCopy ? ' A copy of this report is on its way to your inbox.' : ` We'll also reach out ${RESPONSE_PROMISE} in case you'd like help.`}
        </p>
      </div>
      <div className="grid gap-6 px-6 py-7 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="font-serif text-xl text-noir">Want these fixed without the guesswork?</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Book {REVIEW_CALL}. We&apos;ll go through {host}
            {urgent > 0 ? `, all ${urgent} important issue${urgent === 1 ? '' : 's'} we found,` : ''} your course pages and
            Google listing — and tell you honestly what&apos;s worth doing yourself and what isn&apos;t.
          </p>
        </div>
        <Link
          href={contactHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-noir px-6 py-3 text-sm font-semibold text-white transition hover:bg-noir/85"
        >
          Book my free review <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

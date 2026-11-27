'use client';

import { motion } from 'motion/react';
import { CheckCircle2, Lock, PartyPopper, TrendingDown, Wrench } from 'lucide-react';
import type { AdmissionScoreResult, Severity } from '@/lib/admission-score/types';
import { SEVERITY_LABEL } from '@/lib/admission-score/types';
import { prioritisedIssues, strengths } from '@/lib/admission-score/report';

export const severityStyle: Record<Severity, string> = {
  critical: 'bg-red-600 text-white',
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-800',
  low: 'bg-noir/8 text-muted',
};

export function Strengths({ result }: { result: AdmissionScoreResult }) {
  const wins = strengths(result).slice(0, 5);
  if (wins.length === 0) return null;
  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-lime/50 bg-lime/10 p-5">
      <p className="text-sm font-semibold text-noir">What&apos;s already working</p>
      <ul className="mt-3 space-y-2">
        {wins.map((w) => (
          <li key={w.id} className="flex gap-2 text-sm text-noir/80">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#5f7a00]" />
            <span>
              <span className="font-medium text-noir">{w.label}.</span> {w.detail}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TopIssues({ result, unlocked }: { result: AdmissionScoreResult; unlocked: boolean }) {
  const issues = prioritisedIssues(result).slice(0, 5);

  if (issues.length === 0) {
    return (
      <div className="mx-auto mt-10 flex max-w-xl items-center gap-3 rounded-2xl border border-lime/40 bg-lime/10 p-6 text-sm text-noir">
        <PartyPopper size={18} className="shrink-0" />
        No issues found on your homepage. Next step: make sure each course and branch has its own strong page.
      </div>
    );
  }

  return (
    <div className="mx-auto mt-8 max-w-xl">
      <p className="text-sm font-semibold text-noir">Fix these first</p>
      <p className="mb-4 mt-1 text-xs text-muted">Ordered by how much each one is likely costing you enquiries.</p>

      <div className="space-y-3">
        {issues.map((check, i) => (
          <motion.div
            key={check.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-noir/8 bg-white p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-noir text-[11px] font-semibold text-white">{i + 1}</span>
              <span className="text-sm font-semibold text-noir">{check.label}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${severityStyle[check.severity]}`}>
                {SEVERITY_LABEL[check.severity]}
              </span>
            </div>
            <p className="mt-2 pl-7 text-sm text-muted">{check.detail}</p>
            {check.impact && (
              <p className="mt-2 flex gap-1.5 pl-7 text-xs font-medium text-red-700">
                <TrendingDown size={13} className="mt-0.5 shrink-0" />
                {check.impact}
              </p>
            )}
            {/* The first fix is free so the report is useful even without unlocking. */}
            {check.diyFix && (i === 0 || unlocked) ? (
              <p className="mt-2 flex gap-1.5 rounded-lg bg-noir/[0.03] p-2.5 pl-7 text-xs text-noir/80">
                <Wrench size={13} className="mt-0.5 shrink-0" />
                <span><span className="font-semibold">How to fix: </span>{check.diyFix}</span>
              </p>
            ) : check.diyFix ? (
              <p className="mt-2 flex items-center gap-1.5 pl-7 text-xs text-muted">
                <Lock size={11} /> Fix unlocked with the full report below
              </p>
            ) : null}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

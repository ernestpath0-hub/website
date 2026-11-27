'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, X, Lock } from 'lucide-react';
import type { AdmissionScoreResult } from '@/lib/admission-score/types';
import { SEVERITY_LABEL } from '@/lib/admission-score/types';
import { severityStyle } from './top-issues';

interface Props {
  result: AdmissionScoreResult;
  unlocked: boolean;
}

export default function CategoryBreakdown({ result, unlocked }: Props) {
  const worst = result.categories.reduce((w, c) => (c.score < w.score ? c : w), result.categories[0]);
  const [openKey, setOpenKey] = useState<string | null>(worst?.key ?? null);
  const total = result.categories.reduce((n, c) => n + c.checks.length, 0);
  const passed = result.categories.reduce((n, c) => n + c.checks.filter((x) => x.passed).length, 0);

  return (
    <div className="mt-12">
      <p className="text-sm font-semibold text-noir">Full breakdown</p>
      <p className="mt-1 text-xs text-muted">
        {total} checks on your homepage · {passed} passed · {total - passed} to improve
      </p>
      <div className="mt-4 space-y-3">
        {result.categories.map((cat) => (
          <div key={cat.key} className="overflow-hidden rounded-2xl border border-noir/8 bg-white">
            <button
              onClick={() => setOpenKey(openKey === cat.key ? null : cat.key)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              aria-expanded={openKey === cat.key}
            >
              <span className="flex items-center gap-3">
                <span className="font-medium text-noir">{cat.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    cat.score >= 80 ? 'bg-lime/25 text-noir' : cat.score >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-700'
                  }`}
                >
                  {cat.score}/100
                </span>
              </span>
              <motion.span animate={{ rotate: openKey === cat.key ? 180 : 0 }}>
                <ChevronDown size={18} className="text-muted" />
              </motion.span>
            </button>

            <AnimatePresence>
              {openKey === cat.key && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 border-t border-noir/8 px-5 py-5">
                    {cat.checks.map((check) => (
                      <div key={check.id} className="flex gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            check.passed ? 'bg-lime/30 text-noir' : 'bg-red-50 text-red-600'
                          }`}
                        >
                          {check.passed ? <Check size={12} /> : <X size={12} />}
                        </span>
                        <div className="flex-1">
                          <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-noir">
                            {check.label}
                            {!check.passed && (
                              <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase ${severityStyle[check.severity]}`}>
                                {SEVERITY_LABEL[check.severity]}
                              </span>
                            )}
                          </p>
                          <p className="mt-1 text-sm text-muted">{check.detail}</p>
                          {!check.passed && check.impact && <p className="mt-1.5 text-xs font-medium text-red-700">{check.impact}</p>}
                          {!check.passed && (
                            <div className="mt-2">
                              {unlocked ? (
                                <div className="space-y-1.5 rounded-lg bg-noir/[0.03] p-3 text-xs">
                                  {check.diyFix && (
                                    <p><span className="font-medium text-noir">Do it yourself: </span><span className="text-muted">{check.diyFix}</span></p>
                                  )}
                                  {check.ernestPathFix && (
                                    <p><span className="font-medium text-noir">With ErnestPath: </span><span className="text-muted">{check.ernestPathFix}</span></p>
                                  )}
                                </div>
                              ) : (
                                <p className="flex items-center gap-1.5 text-xs text-muted"><Lock size={11} /> Unlock to see the fix</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

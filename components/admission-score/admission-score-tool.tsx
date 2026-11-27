'use client';

import { useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import InputForm from '@/components/admission-score/input-form';
import ScanningState from '@/components/admission-score/scanning-state';
import ScoreGauge from '@/components/admission-score/score-gauge';
import TopIssues, { Strengths } from '@/components/admission-score/top-issues';
import NextStep from '@/components/admission-score/next-step';
import CategoryBreakdown from '@/components/admission-score/category-breakdown';
import EmailGate from '@/components/admission-score/email-gate';
import type { AdmissionScoreResult } from '@/lib/admission-score/types';
import { trackEvent } from '@/lib/analytics';

type Stage = 'idle' | 'scanning' | 'results' | 'error';

const subscribeNoop = () => () => {};

export function AdmissionScoreTool() {
  const [stage, setStage] = useState<Stage>('idle');
  const [result, setResult] = useState<AdmissionScoreResult | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [unlockInfo, setUnlockInfo] = useState<{ emailedCopy: boolean; name: string }>({ emailedCopy: false, name: '' });
  const [errorMessage, setErrorMessage] = useState('');
  // Read ?city=&exam= (city and exam landing pages link here with them). The server render
  // gets an empty string, so the static HTML still contains the full form.
  const search = useSyncExternalStore(subscribeNoop, () => window.location.search, () => '');
  const params = new URLSearchParams(search);
  const prefill = search ? { city: params.get('city') ?? '', exam: params.get('exam') ?? '' } : null;

  async function handleSubmit(data: { url: string; city: string; examFocus: string }) {
    setStage('scanning');
    setUnlocked(false);
    trackEvent('admission_score_start', { city: data.city || undefined, exam_focus: data.examFocus || undefined });
    try {
      const res = await fetch('/api/admission-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Something went wrong.');
      setResult(json);
      setStage('results');
      trackEvent('admission_score_complete', { score: json.overallScore, city: data.city || undefined });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setErrorMessage(message);
      setStage('error');
      trackEvent('admission_score_error', { message });
    }
  }

  return (
    <div className="mx-auto mt-12 max-w-2xl">
      <AnimatePresence mode="wait">
        {stage === 'idle' && (
          <motion.div key="idle" exit={{ opacity: 0 }}>
            {/* Render the form immediately; remount with pre-filled values once the query is read. */}
            <InputForm
              key={prefill ? `${prefill.city}|${prefill.exam}` : 'initial'}
              onSubmit={handleSubmit}
              initialCity={prefill?.city}
              initialExam={prefill?.exam}
            />
          </motion.div>
        )}

        {stage === 'scanning' && (
          <motion.div key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ScanningState />
          </motion.div>
        )}

        {stage === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto max-w-md rounded-2xl border border-noir/8 p-8 text-center"
          >
            <AlertTriangle size={22} className="mx-auto text-noir/60" />
            <p className="mt-3 text-sm text-muted">{errorMessage}</p>
            <button
              onClick={() => setStage('idle')}
              className="mt-5 rounded-full bg-lime px-5 py-2 text-sm font-semibold text-noir"
            >
              Try again
            </button>
          </motion.div>
        )}

        {stage === 'results' && result && (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex flex-col items-center text-center">
              <ScoreGauge score={result.overallScore} />
              <p className="mt-4 text-sm text-muted">Admission Score for {result.url}</p>
              <h2 className="mt-5 font-serif text-2xl text-noir">{result.verdict.title}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{result.verdict.summary}</p>
            </div>

            <Strengths result={result} />
            <TopIssues result={result} unlocked={unlocked} />

            {!unlocked && (
              <EmailGate
                onUnlock={(info) => {
                  setUnlockInfo(info);
                  setUnlocked(true);
                }}
                result={result}
              />
            )}
            {unlocked && <NextStep result={result} emailedCopy={unlockInfo.emailedCopy} name={unlockInfo.name} />}

            <CategoryBreakdown result={result} unlocked={unlocked} />

            <p className="mx-auto mt-8 max-w-lg text-center text-xs leading-5 text-muted">
              This automated scan checks your homepage only.{' '}
              {result.warnings.length > 0 ? `${result.warnings.join(' ')} ` : ''}
              Course pages, your Google Business Profile and how enquiries are followed up need a human review.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

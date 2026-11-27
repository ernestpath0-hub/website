'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { FileSearch, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import type { AdmissionScoreResult } from '@/lib/admission-score/types';
import { prioritisedIssues, strengths } from '@/lib/admission-score/report';
import { getFirstTouch, trackEvent } from '@/lib/analytics';

interface Props {
  onUnlock: (info: { emailedCopy: boolean; name: string }) => void;
  result: AdmissionScoreResult;
}

export default function EmailGate({ onUnlock, result }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [trap, setTrap] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const issueCount = prioritisedIssues(result).length;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !name.trim() || !phone.trim()) return;
    setLoading(true);
    setError('');

    const firstTouch = getFirstTouch();
    let emailedCopy = false;
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company_fax: trap,
          source: 'admission-score',
          scannedUrl: result.url,
          score: result.overallScore,
          city: result.city,
          examFocus: result.examFocus,
          categoryScores: result.categories.map((c) => ({ label: c.label, score: c.score })),
          failedChecks: prioritisedIssues(result).map((c) => ({
            category: c.categoryLabel,
            label: c.label,
            detail: c.detail,
            fix: c.diyFix,
            severity: c.severity,
          })),
          strengths: strengths(result).map((s) => ({ label: s.label })),
          landingPage: firstTouch.landingPage,
          referrer: firstTouch.referrer,
        }),
      });
      if (res.status === 400) {
        const json = await res.json();
        setError(json.error ?? 'Please check your details.');
        setLoading(false);
        return;
      }
      const json = await res.json().catch(() => ({}));
      emailedCopy = !!json.emailedCopy;
    } catch {
      // Network problem: still unlock — never dead-end someone who gave their details.
    }
    trackEvent('generate_lead', {
      method: 'admission_score',
      score: result.overallScore,
      city: result.city || undefined,
      exam_focus: result.examFocus || undefined,
    });
    setLoading(false);
    onUnlock({ emailedCopy, name: name.trim().split(' ')[0] });
  }

  const input =
    'w-full rounded-full border border-paper/20 bg-paper/5 px-4 py-2.5 text-sm text-paper outline-none placeholder:text-paper/40 focus:border-lime';

  return (
    <motion.form
      initial={{ y: 16 }}
      animate={{ y: 0 }}
      onSubmit={handleSubmit}
      className="mt-10 rounded-2xl bg-noir px-6 py-10 text-center sm:px-12"
    >
      <FileSearch size={22} className="mx-auto text-lime" />
      <h3 className="mt-4 font-serif text-2xl text-paper">Unlock every fix</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm text-paper/70">
        See how to fix all {issueCount} issue{issueCount === 1 ? '' : 's'} yourself, step by step — and what we would do
        for you if you&apos;d rather not.
      </p>

      <div className="mx-auto mt-6 max-w-sm space-y-3">
        <input type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={input} />
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={input} />
        <input type="tel" required autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp" className={input} />
        {/* Honeypot for bots — hidden from people and screen readers. */}
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" name="company_fax" />
        {error && <p className="text-sm text-red-300">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-noir transition-transform hover:scale-[1.02] disabled:opacity-70"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <>Show me every fix <ArrowRight size={14} /></>}
        </button>
      </div>

      <p className="mx-auto mt-5 flex max-w-sm items-start justify-center gap-1.5 text-xs text-paper/50">
        <ShieldCheck size={13} className="mt-0.5 shrink-0" />
        Used only to send your report and, if you want, help with it. No spam, no sharing.
      </p>
    </motion.form>
  );
}

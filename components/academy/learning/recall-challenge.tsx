'use client';

import { useState } from 'react';
import { CheckCircle2, CircleHelp, RotateCcw } from 'lucide-react';

interface Props { prompt: string; options: string[]; answer: number; explanation: string; onCorrect?: () => void }

export function RecallChallenge({ prompt, options, answer, explanation, onCorrect }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const correct = selected === answer;

  return (
    <section className="rounded-2xl border border-noir/10 bg-white p-5 sm:p-7">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted"><CircleHelp size={15} className="text-lime" /> Strengthen · quick recall</div>
      <h3 className="mt-4 font-serif text-xl text-noir">{prompt}</h3>
      <div className="mt-5 space-y-2.5">
        {options.map((option, index) => {
          const active = selected === index;
          const showCorrect = revealed && index === answer;
          return <button key={option} onClick={() => { setSelected(index); setRevealed(false); }} className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${showCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : active ? 'border-noir bg-noir/[0.04] text-noir' : 'border-noir/10 text-noir/75 hover:border-noir/30'}`}><span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${active ? 'border-noir bg-noir text-white' : 'border-noir/20'}`}>{String.fromCharCode(65 + index)}</span>{option}</button>;
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button disabled={selected === null} onClick={() => { setRevealed(true); if (selected === answer) onCorrect?.(); }} className="rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-noir disabled:cursor-not-allowed disabled:opacity-40">Check my answer</button>
        {revealed && <button onClick={() => { setSelected(null); setRevealed(false); }} className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-noir"><RotateCcw size={13} /> Try again</button>}
      </div>
      {revealed && <div className={`mt-4 flex gap-3 rounded-xl p-4 text-sm ${correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}`}><CheckCircle2 size={18} className="mt-0.5 shrink-0" /><div><p className="font-semibold">{correct ? 'You got it.' : 'Not quite — learn from the distinction.'}</p><p className="mt-1 leading-6">{explanation}</p></div></div>}
    </section>
  );
}

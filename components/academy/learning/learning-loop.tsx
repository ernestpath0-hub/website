'use client';

import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, Lightbulb, RotateCcw, Sparkles, Target } from 'lucide-react';
import type { LearningLesson } from '@/types/academy';
import { CodePlayground } from './code-playground';

export const LEARNING_STAGES = [
  { id: 'explore', label: 'Explore', question: 'Start with a problem' },
  { id: 'reason', label: 'Reason', question: 'Understand why' },
  { id: 'notice', label: 'Notice', question: 'See what happens' },
  { id: 'experiment', label: 'Experiment', question: 'Try it yourself' },
  { id: 'strengthen', label: 'Strengthen', question: 'Recall from memory' },
  { id: 'transfer', label: 'Transfer', question: 'Apply it independently' },
] as const;

export type LearningStageId = (typeof LEARNING_STAGES)[number]['id'];

export function StageNavigation({ active, completed, onSelect }: { active: LearningStageId; completed: string[]; onSelect: (id: LearningStageId) => void }) {
  return (
    <nav aria-label="Lesson stages" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
      {LEARNING_STAGES.map((stage, index) => {
        const isActive = active === stage.id;
        const isDone = completed.includes(stage.id);
        return <button key={stage.id} onClick={() => onSelect(stage.id)} aria-current={isActive ? 'step' : undefined} className={`rounded-xl border px-2 py-3 text-left transition ${isActive ? 'border-noir bg-noir text-white shadow-sm' : 'border-noir/10 bg-white text-noir hover:border-noir/30'}`}>
          <span className="flex items-center justify-between text-[10px] font-bold opacity-60"><span>0{index + 1}</span>{isDone && <Check size={12} className="text-lime" />}</span>
          <span className="mt-1 block text-xs font-bold">{stage.label}</span>
          <span className={`mt-1 hidden text-[9px] leading-4 sm:block ${isActive ? 'text-white/55' : 'text-muted'}`}>{stage.question}</span>
        </button>;
      })}
    </nav>
  );
}

export function ExploreStage({ lesson, onComplete }: { lesson: LearningLesson; onComplete: () => void }) {
  const content = lesson.learningLoop?.explore ?? {
    scenario: lesson.sections[0]?.body ?? lesson.objective,
    question: 'What would you try first to solve this problem?',
    options: ['Try a small example', 'Repeat the task manually for every item', 'Skip straight to memorising the syntax'],
    bestOption: 0,
    feedback: ['Start small, observe the pattern, then scale it.', 'Manual repetition is usually difficult to maintain.', 'Syntax is easier to remember after understanding the problem.'],
  };
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return <StageCard eyebrow="Explore · real-world problem" title="Before we learn the syntax, let's meet the problem." icon={<Target size={17} />}>
    <p className="text-sm leading-7 text-[#51565e]">{content.scenario}</p>
    <div className="mt-6 rounded-xl bg-[#f3f4ef] p-4 sm:p-5"><p className="font-semibold text-noir">{content.question}</p><div className="mt-4 space-y-2">{content.options.map((option, index) => <button key={option} onClick={() => { setChoice(index); setChecked(false); }} className={`flex w-full items-center gap-3 rounded-xl border bg-white px-4 py-3 text-left text-sm transition ${choice === index ? 'border-noir ring-1 ring-noir' : 'border-noir/10 hover:border-noir/30'}`}><span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${choice === index ? 'bg-noir text-white' : 'bg-noir/5 text-muted'}`}>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>
      <div className="mt-4 flex flex-wrap items-center gap-3"><button disabled={choice === null} onClick={() => setChecked(true)} className="rounded-full bg-noir px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-40">Check my thinking</button>{checked && <button onClick={() => { setChoice(null); setChecked(false); }} className="inline-flex items-center gap-1 text-xs text-muted"><RotateCcw size={12}/> Try again</button>}</div>
      {checked && choice !== null && <p className={`mt-4 rounded-xl p-4 text-sm leading-6 ${choice === content.bestOption ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}`}>{content.feedback[choice]} {choice === content.bestOption ? 'Good reasoning.' : 'Consider the approach that is repeatable and easy to verify.'}</p>}
      </div>
    <StageContinue onClick={onComplete} label="I've explored the problem" />
  </StageCard>;
}

export function ReasonStage({ lesson, onComplete }: { lesson: LearningLesson; onComplete: () => void }) {
  const content = lesson.learningLoop?.reason;
  const sections = lesson.sections.slice(1);
  return <StageCard eyebrow="Reason · build understanding" title="Why does this concept exist?" icon={<Lightbulb size={17} />}>
    <p className="text-sm leading-7 text-[#51565e]">{content?.why ?? lesson.objective}</p>
    <div className="mt-6 grid gap-4 md:grid-cols-2"><InfoList title="When to use it" items={content?.whenToUse ?? ['When the problem matches the concept.', 'When the approach makes the code easier to understand.', 'When you need a repeatable solution.']} /><InfoList title="Trade-offs and limitations" items={content?.tradeoffs ?? ['Understand what the method returns.', 'Check whether it changes the original data.', 'Choose a different tool when the problem requires it.']} /></div>
    {sections.length > 0 && <div className="mt-6 space-y-4">{sections.map((section) => <div key={section.id} className="rounded-xl border border-noir/10 p-4"><h3 className="font-serif text-lg">{section.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{section.body}</p>{section.example && <pre className="mt-3 overflow-x-auto rounded-lg bg-[#111318] p-4 text-xs leading-6 text-[#d7e2f0]"><code>{section.example}</code></pre>}</div>)}</div>}
    <StageContinue onClick={onComplete} label="I understand the reasoning" />
  </StageCard>;
}

export function NoticeStage({ lesson, onComplete }: { lesson: LearningLesson; onComplete: () => void }) {
  const content = lesson.learningLoop?.notice ?? { input: ['Input 1', 'Input 2', 'Input 3'], output: ['Result 1', 'Result 2', 'Result 3'], explanation: lesson.sections[1]?.body ?? lesson.objective };
  const [step, setStep] = useState(0);
  return <StageCard eyebrow="Notice · make the invisible visible" title="Watch the idea happen, one item at a time." icon={<Sparkles size={17} />}>
    <p className="text-sm leading-7 text-muted">{content.explanation}</p>
    <div className="mt-6 rounded-2xl bg-[#111318] p-4 text-white sm:p-6"><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"><div><p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Input</p><div className="space-y-2">{content.input.map((value, index) => <div key={`${value}-${index}`} className={`rounded-lg border px-3 py-3 text-center font-mono text-sm transition ${index === step ? 'border-lime bg-lime/15 text-lime' : 'border-white/10 text-white/55'}`}>{value}</div>)}</div></div><div className="flex flex-col items-center gap-2 text-lime"><ArrowRight size={20}/><span className="text-[9px] font-bold uppercase tracking-wider">Transform</span></div><div><p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Output</p><div className="space-y-2">{content.output.map((value, index) => <div key={`${value}-${index}`} className={`rounded-lg border px-3 py-3 text-center font-mono text-sm transition ${index <= step ? 'border-lime/40 bg-lime/10 text-lime' : 'border-white/10 text-white/25'}`}>{index <= step ? value : '···'}</div>)}</div></div></div><div className="mt-6 flex items-center justify-between gap-3"><span className="text-xs text-white/50">Step {step + 1} of {content.input.length}</span><div className="flex gap-2"><button onClick={() => setStep(0)} className="rounded-full border border-white/15 px-3 py-2 text-xs text-white/70">Reset</button><button onClick={() => setStep((value) => (value + 1) % content.input.length)} className="rounded-full bg-lime px-4 py-2 text-xs font-bold text-noir">Next item</button></div></div></div>
    <StageContinue onClick={onComplete} label="I've followed the transformation" />
  </StageCard>;
}

export function TransferStage({ lesson, onComplete }: { lesson: LearningLesson; onComplete: () => void }) {
  const content = lesson.learningLoop?.transfer ?? {
    scenario: `Apply ${lesson.title} to a new situation that is different from the worked examples.`,
    requirements: ['Write your own solution without copying the example.', 'Test at least two different inputs.', 'Explain why your approach works.'],
    successCriteria: ['The output matches the requirements.', 'The original data is handled correctly.', 'You can explain the key decision in your solution.'],
    hint: 'Return to the problem statement and break it into smaller steps. Use the playground to test one step at a time.',
    starterCode: '// Write your independent solution here.\n',
  };
  const [showHint, setShowHint] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);
  const allChecked = content.successCriteria.every((_, index) => checked.includes(String(index)));
  return <StageCard eyebrow="Transfer · independent application" title="Now solve a problem you haven't seen worked out." icon={<Target size={17} />}>
    <div className="rounded-xl bg-[#f3f4ef] p-5"><p className="font-serif text-xl leading-8">{content.scenario}</p><h3 className="mt-5 text-xs font-bold uppercase tracking-widest text-muted">Your requirements</h3><ul className="mt-3 space-y-2">{content.requirements.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-[#51565e]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#819d00]"/>{item}</li>)}</ul></div>
    <div className="mt-6"><h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">Your independent workspace</h3><CodePlayground key={lesson.slug + '-transfer'} initialCode={content.starterCode}/></div>
    <div className="mt-5"><button onClick={() => setShowHint((value) => !value)} className="text-sm font-semibold text-[#687d00]">{showHint ? 'Hide hint' : 'Need a hint?'}</button>{showHint && <p className="mt-2 rounded-lg border border-lime/40 bg-lime/10 p-4 text-sm leading-6 text-noir">{content.hint}</p>}</div>
    <div className="mt-6 rounded-xl border border-noir/10 p-4"><h3 className="font-semibold">Self-check before you finish</h3><p className="mt-1 text-xs text-muted">Only check a criterion after you have tested it yourself.</p><div className="mt-3 space-y-3">{content.successCriteria.map((item, index) => <label key={item} className="flex cursor-pointer items-start gap-3 text-sm leading-6"><input type="checkbox" checked={checked.includes(String(index))} onChange={(event) => setChecked((current) => event.target.checked ? [...current, String(index)] : current.filter((value) => value !== String(index)))} className="mt-1 h-4 w-4 accent-[#819d00]"/>{item}</label>)}</div></div>
    <StageContinue onClick={onComplete} label={allChecked ? 'I completed the transfer challenge' : 'I attempted the challenge'} />
  </StageCard>;
}

function StageCard({ eyebrow, title, icon, children }: { eyebrow: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="rounded-2xl border border-noir/10 bg-white p-5 shadow-sm sm:p-7"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#687d00]">{icon}{eyebrow}</div><h2 className="mt-4 font-serif text-2xl leading-tight text-noir sm:text-3xl">{title}</h2><div className="mt-5">{children}</div></section>;
}
function InfoList({ title, items }: { title: string; items: string[] }) { return <div className="rounded-xl bg-[#f3f4ef] p-4"><h3 className="font-semibold text-noir">{title}</h3><ul className="mt-3 space-y-2">{items.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-[#51565e]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#819d00]"/>{item}</li>)}</ul></div>; }
function StageContinue({ onClick, label }: { onClick: () => void; label: string }) { return <div className="mt-7 flex justify-end"><button onClick={onClick} className="inline-flex items-center gap-2 rounded-full bg-noir px-5 py-3 text-sm font-semibold text-white transition hover:bg-noir/80">{label}<ArrowRight size={15}/></button></div>; }

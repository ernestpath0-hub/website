'use client';

import { useMemo, useState } from 'react';
import { Play, RotateCcw, Terminal, Code2 } from 'lucide-react';

interface Props { initialCode: string }

function buildPreview(code: string) {
  const safeCode = JSON.stringify(code);
  return `<!doctype html><html><body style="margin:0;background:#111318;color:#e5e7eb;font:13px ui-monospace,monospace;padding:14px"><div id="output" style="white-space:pre-wrap;line-height:1.7"></div><script>const output=document.getElementById('output');const write=(...args)=>{output.textContent += args.map(v=>{try{return typeof v==='string'?v:JSON.stringify(v)}catch{return String(v)}}).join(' ')+'\\n'};const sandboxConsole={log:write,warn:write,error:write,table:write};try{new Function('console',${safeCode})(sandboxConsole)}catch(error){output.textContent += 'Error: '+error.message}</script></body></html>`;
}

export function CodePlayground({ initialCode }: Props) {
  const [code, setCode] = useState(initialCode);
  const [runVersion, setRunVersion] = useState(0);
  const preview = useMemo(() => buildPreview(code), [code, runVersion]);

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111318] text-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold"><Code2 size={16} className="text-lime" /> Try it yourself <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/60">JAVASCRIPT</span></div>
        <div className="flex gap-2">
          <button onClick={() => { setCode(initialCode); setRunVersion((v) => v + 1); }} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-white/75 hover:bg-white/10"><RotateCcw size={13} /> Reset</button>
          <button onClick={() => setRunVersion((v) => v + 1)} className="inline-flex items-center gap-1.5 rounded-lg bg-lime px-3 py-2 text-xs font-bold text-noir hover:bg-lime/90"><Play size={13} fill="currentColor" /> Run code</button>
        </div>
      </div>
      <div className="grid md:grid-cols-2">
        <div className="min-w-0 border-b border-white/10 md:border-b-0 md:border-r">
          <div className="px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Editor · edit this code</div>
          <textarea aria-label="JavaScript code editor" spellCheck={false} value={code} onChange={(event) => setCode(event.target.value)} className="min-h-[260px] w-full resize-y bg-transparent px-4 pb-5 font-mono text-[13px] leading-6 text-[#d7e2f0] outline-none selection:bg-lime/30" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40"><Terminal size={12} /> Console output</div>
          <iframe key={runVersion} title="JavaScript output" sandbox="allow-scripts" srcDoc={preview} className="h-[260px] w-full border-0 bg-[#111318]" />
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-2.5 text-[11px] text-white/40">Your code runs in an isolated browser frame. Try changing a value, then select Run code.</p>
    </section>
  );
}

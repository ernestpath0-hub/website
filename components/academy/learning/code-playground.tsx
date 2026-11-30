'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Play, RotateCcw, Terminal, Monitor, FileCode2, Palette, Braces } from 'lucide-react';

interface Props {
  initialCode: string;
}

type EditorLanguage = 'html' | 'css' | 'javascript';
type PlaygroundMessage = {
  source: 'ernestpath-playground';
  level: 'log' | 'warn' | 'error' | 'info';
  message: string;
};

function detectInitialLanguage(code: string): EditorLanguage {
  const trimmed = code.trim();
  if (!trimmed) return 'html';
  if (/<!doctype\s+html|<html[\s>]|<[a-z][\s\S]*>/i.test(trimmed)) return 'html';
  if (/(^|\n)\s*(?:@media|@supports|:root|[.#][\w-]+|[a-z][\w-]*)\s*\{[\s\S]*?[\w-]+\s*:/i.test(trimmed)
    && !/\b(const|let|var|function|return|console\.)\b/.test(trimmed)) return 'css';
  return 'javascript';
}

function safeScriptValue(value: string) {
  // Prevent a user-provided string from accidentally terminating the bootstrap script.
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function buildPreviewDocument(htmlCode: string, cssCode: string, javascriptCode: string) {
  const html = htmlCode.trim();
  const isFullDocument = /<!doctype\s+html|<html[\s>]/i.test(html);
  let documentHtml = isFullDocument
    ? html
    : `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>ErnestPath Playground</title></head><body>${html || '<p style="font-family: sans-serif; color: #64748b">Write HTML in the editor, then select Run code.</p>'}</body></html>`;

  const bootstrap = `<script>
(() => {
  const cssCode = ${safeScriptValue(cssCode)};
  const javascriptCode = ${safeScriptValue(javascriptCode)};
  const send = (level, values) => {
    const message = values.map((value) => {
      if (typeof value === 'string') return value;
      if (value instanceof Error) return value.stack || value.message;
      try { return JSON.stringify(value, null, 2); } catch { return String(value); }
    }).join(' ');
    window.parent.postMessage({ source: 'ernestpath-playground', level, message }, '*');
  };
  const playgroundConsole = {
    log: (...values) => send('log', values),
    info: (...values) => send('info', values),
    warn: (...values) => send('warn', values),
    error: (...values) => send('error', values),
    table: (value) => send('log', [value]),
    clear: () => window.parent.postMessage({ source: 'ernestpath-playground', level: 'clear', message: '' }, '*'),
  };
  window.addEventListener('error', (event) => send('error', [event.message]));
  if (cssCode) {
    const style = document.createElement('style');
    style.setAttribute('data-ernestpath-user-css', 'true');
    style.textContent = cssCode;
    document.head.appendChild(style);
  }
  if (javascriptCode.trim()) {
    try {
      const execute = new Function('console', javascriptCode);
      execute(playgroundConsole);
    } catch (error) {
      send('error', [error]);
    }
  }
})();
</script>`;

  if (/<\/body\s*>/i.test(documentHtml)) {
    documentHtml = documentHtml.replace(/<\/body\s*>/i, `${bootstrap}</body>`);
  } else if (/<\/html\s*>/i.test(documentHtml)) {
    documentHtml = documentHtml.replace(/<\/html\s*>/i, `${bootstrap}</html>`);
  } else {
    documentHtml += bootstrap;
  }

  return documentHtml;
}

const editorConfig: { id: EditorLanguage; label: string; icon: typeof FileCode2; hint: string }[] = [
  { id: 'html', label: 'HTML', icon: FileCode2, hint: 'Page structure and content' },
  { id: 'css', label: 'CSS', icon: Palette, hint: 'Colours, spacing and layout' },
  { id: 'javascript', label: 'JavaScript', icon: Braces, hint: 'Behaviour and interaction' },
];

export function CodePlayground({ initialCode }: Props) {
  const initialLanguage = useMemo(() => detectInitialLanguage(initialCode), [initialCode]);
  const [htmlCode, setHtmlCode] = useState(() => initialLanguage === 'html' ? initialCode : '');
  const [cssCode, setCssCode] = useState(() => initialLanguage === 'css' ? initialCode : '');
  const [javascriptCode, setJavascriptCode] = useState(() => initialLanguage === 'javascript' ? initialCode : '');
  const [activeEditor, setActiveEditor] = useState<EditorLanguage>(initialLanguage);
  const [runVersion, setRunVersion] = useState(0);
  const [consoleMessages, setConsoleMessages] = useState<PlaygroundMessage[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const previewDocument = useMemo(
    () => buildPreviewDocument(htmlCode, cssCode, javascriptCode),
    // The document is deliberately rebuilt only when Run code is pressed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [runVersion],
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent<PlaygroundMessage | { source: string; level: 'clear'; message: string }>) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (!event.data || event.data.source !== 'ernestpath-playground') return;
      if (event.data.level === 'clear') {
        setConsoleMessages([]);
        return;
      }
      setConsoleMessages((current) => [...current, event.data as PlaygroundMessage].slice(-100));
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const updateEditor = (language: EditorLanguage, value: string) => {
    if (language === 'html') setHtmlCode(value);
    if (language === 'css') setCssCode(value);
    if (language === 'javascript') setJavascriptCode(value);
  };

  const reset = () => {
    setHtmlCode(initialLanguage === 'html' ? initialCode : '');
    setCssCode(initialLanguage === 'css' ? initialCode : '');
    setJavascriptCode(initialLanguage === 'javascript' ? initialCode : '');
    setActiveEditor(initialLanguage);
    setConsoleMessages([]);
    setRunVersion((version) => version + 1);
  };

  const runCode = () => {
    setConsoleMessages([]);
    setRunVersion((version) => version + 1);
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111318] text-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2 text-sm font-semibold">
          <Code2 size={17} className="shrink-0 text-lime" />
          <span>Try it yourself</span>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-lime">HTML · CSS · JS</span>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-white/75 transition hover:bg-white/10">
            <RotateCcw size={13} /> Reset
          </button>
          <button type="button" onClick={runCode} className="inline-flex items-center gap-1.5 rounded-lg bg-lime px-3.5 py-2 text-xs font-bold text-noir transition hover:bg-lime/90">
            <Play size={13} fill="currentColor" /> Run code
          </button>
        </div>
      </div>

      <div className="grid gap-px bg-white/10 lg:grid-cols-3">
        {editorConfig.map(({ id, label, icon: Icon, hint }) => {
          const value = id === 'html' ? htmlCode : id === 'css' ? cssCode : javascriptCode;
          const selected = activeEditor === id;
          return (
            <div key={id} className={`min-w-0 bg-[#111318] ${selected ? 'ring-1 ring-inset ring-lime/35' : ''}`}>
              <button type="button" onClick={() => setActiveEditor(id)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left transition hover:bg-white/[0.03]">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75"><Icon size={13} className={selected ? 'text-lime' : 'text-white/45'} /> {label}</span>
                <span className="text-[9px] text-white/30">{selected ? 'ACTIVE' : 'EDIT'}</span>
              </button>
              <textarea
                aria-label={`${label} code editor`}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                value={value}
                onFocus={() => setActiveEditor(id)}
                onChange={(event) => updateEditor(id, event.target.value)}
                placeholder={id === 'html' ? '<h1>Hello, ErnestPath!</h1>\n<p>Start with your page structure.</p>' : id === 'css' ? 'body {\n  font-family: Arial, sans-serif;\n}\n\nh1 {\n  color: #526600;\n}' : 'console.log("Hello from JavaScript!");'}
                className="min-h-[230px] w-full resize-y bg-transparent px-3.5 pb-4 font-mono text-[12px] leading-6 text-[#d7e2f0] outline-none placeholder:text-white/20 selection:bg-lime/30"
              />
              <p className="border-t border-white/[0.06] px-3.5 py-2 text-[9px] text-white/30">{hint}</p>
            </div>
          );
        })}
      </div>

      <div className="grid border-t border-white/10 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,1fr)]">
        <div className="min-w-0 border-b border-white/10 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white/55"><Monitor size={13} /> Live browser preview</div>
          <iframe
            ref={iframeRef}
            key={runVersion}
            title="HTML, CSS and JavaScript live preview"
            sandbox="allow-scripts"
            srcDoc={previewDocument}
            className="h-[320px] w-full border-0 bg-white"
          />
        </div>
        <div className="min-w-0 bg-[#0d0f13]">
          <div className="flex items-center justify-between gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white/55"><span className="flex items-center gap-2"><Terminal size={13} /> Console output</span><button type="button" onClick={() => setConsoleMessages([])} className="text-[9px] font-medium normal-case tracking-normal text-white/35 hover:text-white/75">Clear</button></div>
          <div aria-live="polite" className="h-[320px] overflow-auto px-4 pb-4 font-mono text-[11px] leading-5">
            {consoleMessages.length === 0 ? <p className="text-white/30">Console is ready. Use console.log() in JavaScript to see output here.</p> : consoleMessages.map((item, index) => (
              <pre key={`${index}-${item.message}`} className={`mb-2 whitespace-pre-wrap break-words rounded-md border-l-2 px-3 py-2 ${item.level === 'error' ? 'border-red-400 bg-red-400/10 text-red-300' : item.level === 'warn' ? 'border-amber-300 bg-amber-300/10 text-amber-200' : 'border-lime/50 bg-white/[0.03] text-[#d7e2f0]'}`}>{item.message}</pre>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-3 text-[10px] leading-5 text-white/40">Edit HTML, CSS and JavaScript independently. Select Run code to refresh the preview. Your code runs in an isolated browser frame.</p>
    </section>
  );
}

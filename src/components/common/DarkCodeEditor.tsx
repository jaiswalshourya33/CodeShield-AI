import React, { useState } from 'react';
import { Copy, Check, Code, ShieldAlert, Sparkles } from 'lucide-react';

interface DarkCodeEditorProps {
  code: string;
  language?: string;
  readOnly?: boolean;
  onChange?: (val: string) => void;
  highlightLine?: number;
  filename?: string;
  minHeight?: string;
}

export const DarkCodeEditor: React.FC<DarkCodeEditorProps> = ({
  code,
  language = 'javascript',
  readOnly = false,
  onChange,
  highlightLine,
  filename,
  minHeight = '320px'
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl text-slate-100 font-mono text-sm">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          {filename && (
            <span className="flex items-center gap-1.5 text-slate-300 font-medium tracking-wide">
              <Code className="w-3.5 h-3.5 text-indigo-400" />
              {filename}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 rounded-md bg-indigo-950/80 text-indigo-300 border border-indigo-800/50 uppercase text-[10px] tracking-wider font-semibold">
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="relative overflow-x-auto p-4" style={{ minHeight }}>
        {!readOnly && onChange ? (
          <textarea
            value={code}
            onChange={e => onChange(e.target.value)}
            style={{ minHeight }}
            className="w-full h-full bg-transparent text-slate-200 font-mono text-xs leading-relaxed outline-none resize-y"
            placeholder="// Paste or write code here to scan..."
            spellCheck={false}
          />
        ) : (
          <div className="font-mono text-xs leading-relaxed">
            {lines.map((lineText, idx) => {
              const lineNumber = idx + 1;
              const isHighlighted = highlightLine === lineNumber;

              return (
                <div
                  key={idx}
                  className={`flex items-start group px-2 py-0.5 rounded transition-colors ${
                    isHighlighted
                      ? 'bg-rose-950/70 border-l-2 border-rose-500 text-rose-200 font-medium'
                      : 'hover:bg-slate-900/60 text-slate-300'
                  }`}
                >
                  <span className="w-10 shrink-0 text-slate-600 select-none text-right pr-4 group-hover:text-slate-400">
                    {lineNumber}
                  </span>
                  <div className="flex-1 whitespace-pre overflow-x-auto font-mono">
                    {isHighlighted && (
                      <span className="inline-flex items-center gap-1 mr-2 px-1.5 py-0.2 bg-rose-500/20 text-rose-300 rounded text-[10px] uppercase font-sans">
                        <ShieldAlert className="w-3 h-3 text-rose-400" /> Issue
                      </span>
                    )}
                    {lineText || ' '}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Editor Footer */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/50 border-t border-slate-800/80 text-[11px] text-slate-400">
        <span className="flex items-center gap-1 text-slate-400">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          CodeShield Security Parser v2.4 (AST Mode)
        </span>
        <span>{lines.length} lines</span>
      </div>
    </div>
  );
};

'use client';

import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface CodeTabsProps {
  solutions: {
    java: string;
    python: string;
  };
  complexity: {
    time: string;
    space: string;
  };
}

export function CodeTabs({ solutions, complexity }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState<'java' | 'python'>('java');
  const [copied, setCopied] = useState(false);

  const currentCode = solutions[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code: ', err);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-slate-900 text-slate-100 shadow-md">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 gap-2">
        {/* Language Tabs */}
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('java')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'java'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Java
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('python')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'python'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Python
          </button>
        </div>

        {/* Copy Button */}
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-md border border-slate-700 transition-colors"
          aria-label="Copy solution code"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Block with line numbers */}
      <div className="relative p-4 sm:p-5 overflow-x-auto text-sm font-mono leading-relaxed bg-[#0F172A]">
        <pre className="text-slate-200">
          <code>{currentCode}</code>
        </pre>
      </div>

      {/* Complexity Footer Bar */}
      <div className="px-4 py-3 bg-slate-950 border-t border-slate-800/80 flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-slate-400 font-medium">Time Complexity:</span>
          <span className="font-semibold text-blue-300 bg-blue-950/70 border border-blue-900/60 px-2 py-0.5 rounded">
            {complexity.time}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 font-medium">Space Complexity:</span>
          <span className="font-semibold text-amber-300 bg-amber-950/70 border border-amber-900/60 px-2 py-0.5 rounded">
            {complexity.space}
          </span>
        </div>
      </div>
    </div>
  );
}

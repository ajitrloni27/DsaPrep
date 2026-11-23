'use client';

import React, { useState } from 'react';
import { CodeTabs } from './CodeTabs';
import { Lock, Eye, EyeOff, Lightbulb } from 'lucide-react';

interface SolutionTabProps {
  solutions: {
    java: string;
    python: string;
  };
  complexity: {
    time: string;
    space: string;
  };
}

export function SolutionTab({ solutions, complexity }: SolutionTabProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  if (!isRevealed) {
    return (
      <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm min-h-[380px]">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/70 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-5 shadow-sm">
          <Lock className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          Solution is Hidden
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mb-6 leading-relaxed">
          Try solving it yourself first! Formulate your approach, write your code, and run test cases before looking at the official solution.
        </p>
        <button
          type="button"
          onClick={() => setIsRevealed(true)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm hover:shadow transition-all group"
        >
          <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>Show Solution</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 bg-blue-50/70 dark:bg-blue-950/40 rounded-xl border border-blue-200/70 dark:border-blue-900/60">
        <div className="flex items-center gap-2.5 text-xs text-blue-900 dark:text-blue-200 font-medium">
          <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span>Official optimal implementations with complexity breakdown.</span>
        </div>
        <button
          type="button"
          onClick={() => setIsRevealed(false)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all shrink-0"
        >
          <EyeOff className="w-3.5 h-3.5" />
          <span>Hide</span>
        </button>
      </div>

      <CodeTabs solutions={solutions} complexity={complexity} />
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface SolvedCheckboxProps {
  questionSlug: string;
}

const STORAGE_KEY = 'dsaprep-solved-questions';

export function SolvedCheckbox({ questionSlug }: SolvedCheckboxProps) {
  const [isSolved, setIsSolved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const solvedList: string[] = JSON.parse(stored);
        setIsSolved(solvedList.includes(questionSlug));
      }
    } catch {
      // Ignore JSON error
    }
    setMounted(true);
  }, [questionSlug]);

  const toggleSolved = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      let solvedList: string[] = stored ? JSON.parse(stored) : [];

      if (solvedList.includes(questionSlug)) {
        solvedList = solvedList.filter((s) => s !== questionSlug);
        setIsSolved(false);
      } else {
        solvedList.push(questionSlug);
        setIsSolved(true);
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(solvedList));
      window.dispatchEvent(new Event('storage-solved-updated'));
    } catch (e) {
      console.error('Error toggling solved status:', e);
    }
  };

  if (!mounted) {
    return (
      <div className="h-9 w-36 rounded-lg bg-slate-100 dark:bg-slate-800 animate-pulse" />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleSolved}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-all ${
        isSolved
          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/80 shadow-sm'
          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400'
      }`}
    >
      <div
        className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
          isSolved
            ? 'bg-emerald-600 border-emerald-600 text-white'
            : 'border-slate-400 dark:border-slate-500'
        }`}
      >
        {isSolved && <Check className="w-3 h-3 stroke-[3]" />}
      </div>
      <span>{isSolved ? 'Solved' : 'Mark as Solved'}</span>
    </button>
  );
}

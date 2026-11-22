'use client';

import React from 'react';
import Link from 'next/link';
import { Question } from '@/data/types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  topicSlug: string;
  isSolved?: boolean;
  onToggleSolved?: (slug: string) => void;
}

export function QuestionCard({
  question,
  topicSlug,
  isSolved = false,
  onToggleSolved,
}: QuestionCardProps) {
  const difficultyBadge = (difficulty: Question['difficulty']) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/80';
      case 'Medium':
        return 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/80';
      case 'Hard':
        return 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/80';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div
      className={`group relative flex items-center justify-between p-4 sm:p-5 rounded-xl border bg-white dark:bg-slate-800/90 transition-all duration-200 hover:shadow-md ${
        isSolved
          ? 'border-emerald-300/80 dark:border-emerald-800/60 bg-emerald-50/20 dark:bg-emerald-950/10'
          : 'border-slate-200 dark:border-slate-700/80 hover:border-blue-400/60 dark:hover:border-blue-500/60'
      }`}
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
        {/* Solved Quick Checkbox */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleSolved?.(question.slug);
          }}
          title={isSolved ? 'Mark as Unsolved' : 'Mark as Solved'}
          className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
            isSolved
              ? 'bg-emerald-600 border-emerald-600 text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-blue-500 text-transparent'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 fill-current" />
        </button>

        {/* Question Title & Meta */}
        <Link
          href={`/topics/${topicSlug}/${question.slug}`}
          className="flex-1 min-w-0 block"
        >
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h4
              className={`text-base font-semibold truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${
                isSolved
                  ? 'text-slate-700 dark:text-slate-300'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {question.title}
            </h4>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
            {question.description}
          </p>
        </Link>
      </div>

      {/* Right meta: Badge & Arrow */}
      <div className="flex items-center gap-3 shrink-0">
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${difficultyBadge(
            question.difficulty
          )}`}
        >
          {question.difficulty}
        </span>

        <Link
          href={`/topics/${topicSlug}/${question.slug}`}
          className="p-2 rounded-lg text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          aria-label={`Open ${question.title}`}
        >
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

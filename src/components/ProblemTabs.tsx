'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Topic, Question } from '@/data/types';
import { SolvedCheckbox } from './SolvedCheckbox';
import { SolutionTab } from './SolutionTab';
import {
  FileText,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

interface ProblemTabsProps {
  topic: Topic;
  question: Question;
  prevQuestion: Question | null;
  nextQuestion: Question | null;
}

export function ProblemTabs({
  topic,
  question,
  prevQuestion,
  nextQuestion,
}: ProblemTabsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'solution'>('description');

  const difficultyBadge = (difficulty: string) => {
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
    <div className="flex flex-col h-full bg-white dark:bg-slate-850/90 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Top Bar with Description & Solution Tabs */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('description')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'description'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Description</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('solution')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'solution'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Solution</span>
          </button>
        </div>

        {/* Solved Checkbox */}
        <div className="shrink-0">
          <SolvedCheckbox questionSlug={question.slug} />
        </div>
      </div>

      {/* Tab Content Container */}
      <div className="flex-1 p-6 sm:p-7 overflow-y-auto space-y-6">
        {activeTab === 'description' && (
          <div className="space-y-6">
            {/* Header: Title & Difficulty */}
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {question.title}
                </h1>
                <span
                  className={`px-2.5 py-0.5 text-xs font-semibold rounded-md border ${difficultyBadge(
                    question.difficulty
                  )}`}
                >
                  {question.difficulty}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Topic:{' '}
                <Link
                  href={`/topics/${topic.slug}`}
                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                  {topic.title}
                </Link>
              </p>
            </div>

            {/* Problem Statement */}
            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {question.description}
            </div>

            {/* Input & Output Format */}
            {(question.inputFormat || question.outputFormat) && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {question.inputFormat && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Input Format
                    </h3>
                    <p className="text-xs font-mono bg-slate-50 dark:bg-slate-900/80 p-2.5 rounded-lg border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                      {question.inputFormat}
                    </p>
                  </div>
                )}
                {question.outputFormat && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Output Format
                    </h3>
                    <p className="text-xs font-mono bg-slate-50 dark:bg-slate-900/80 p-2.5 rounded-lg border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                      {question.outputFormat}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Constraints */}
            {question.constraints && question.constraints.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  <span>Constraints</span>
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono">
                  {question.constraints.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Test Cases Section */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Test Cases ({question.testCases.length})</span>
              </h3>

              <div className="space-y-3">
                {question.testCases.map((tc, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs space-y-2"
                  >
                    <div className="font-semibold text-slate-700 dark:text-slate-200">
                      Example {idx + 1}:
                    </div>
                    <div>
                      <span className="font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                        Input (stdin):
                      </span>
                      <pre className="p-2 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre-wrap">
                        <code>{tc.input}</code>
                      </pre>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                        Output:
                      </span>
                      <pre className="p-2 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-emerald-600 dark:text-emerald-400 font-semibold overflow-x-auto whitespace-pre-wrap">
                        <code>{tc.output}</code>
                      </pre>
                    </div>
                    {tc.explanation && (
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                        <strong className="text-slate-700 dark:text-slate-300">Explanation: </strong>
                        {tc.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Solution */}
        {activeTab === 'solution' && (
          <SolutionTab
            solutions={question.solutions}
            complexity={question.complexity}
          />
        )}
      </div>

      {/* Footer Navigation (Prev / Next Buttons) */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 flex items-center justify-between text-xs gap-3">
        {prevQuestion ? (
          <Link
            href={`/topics/${topic.slug}/${prevQuestion.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="truncate max-w-[120px] sm:max-w-[160px]">
              {prevQuestion.title}
            </span>
          </Link>
        ) : (
          <span className="text-slate-400 opacity-50">Beginning of topic</span>
        )}

        <Link
          href={`/topics/${topic.slug}`}
          className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white font-medium"
        >
          All {topic.title} Problems
        </Link>

        {nextQuestion ? (
          <Link
            href={`/topics/${topic.slug}/${nextQuestion.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
          >
            <span className="truncate max-w-[120px] sm:max-w-[160px]">
              {nextQuestion.title}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <span className="text-slate-400 opacity-50">End of topic</span>
        )}
      </div>
    </div>
  );
}

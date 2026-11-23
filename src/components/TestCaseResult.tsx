'use client';

import React from 'react';
import { TestCaseExecutionResult } from '@/app/api/run/route';
import { CheckCircle2, XCircle, AlertTriangle, Clock } from 'lucide-react';

interface TestCaseResultProps {
  result: TestCaseExecutionResult;
}

export function TestCaseResult({ result }: TestCaseResultProps) {
  const getStatusBadge = () => {
    switch (result.status) {
      case 'Accepted':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Passed
          </span>
        );
      case 'Wrong Answer':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            <XCircle className="w-3.5 h-3.5" />
            Failed
          </span>
        );
      case 'Time Limit Exceeded':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
            <Clock className="w-3.5 h-3.5" />
            TLE
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            <AlertTriangle className="w-3.5 h-3.5" />
            {result.status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-3.5 text-xs">
      {/* Header with Case Index, Status & Runtime */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900 dark:text-white">
            Case {result.caseIndex}
          </span>
          {getStatusBadge()}
        </div>
        {result.time && (
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Runtime: <strong className="text-slate-700 dark:text-slate-200">{result.time}</strong>
          </span>
        )}
      </div>

      {/* Input */}
      <div>
        <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">
          Input (stdin):
        </span>
        <pre className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre-wrap">
          <code>{result.input || '(empty)'}</code>
        </pre>
      </div>

      {/* Output Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Expected Output */}
        <div>
          <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">
            Expected Output:
          </span>
          <pre className="p-2.5 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/50 font-mono text-emerald-800 dark:text-emerald-300 overflow-x-auto whitespace-pre-wrap">
            <code>{result.expectedOutput}</code>
          </pre>
        </div>

        {/* Actual Output */}
        <div>
          <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">
            Your Output:
          </span>
          <pre
            className={`p-2.5 rounded-lg font-mono overflow-x-auto whitespace-pre-wrap border ${
              result.passed
                ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200/60 dark:border-rose-800/50 text-rose-800 dark:text-rose-300'
            }`}
          >
            <code>{result.actualOutput || (result.errorDetails ? '(error)' : '(no output)')}</code>
          </pre>
        </div>
      </div>

      {/* Compile or Runtime Error Message Box */}
      {result.errorDetails && (
        <div className="mt-3 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-300 font-mono space-y-1">
          <div className="font-semibold text-[11px] uppercase tracking-wider text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
            <span>Diagnostics &amp; Error Details</span>
          </div>
          <pre className="text-xs overflow-x-auto whitespace-pre-wrap text-rose-700 dark:text-rose-300">
            <code>{result.errorDetails}</code>
          </pre>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { TestCase } from '@/data/types';
import { RunResponseData } from '@/app/api/run/route';
import { TestCaseResult } from './TestCaseResult';
import {
  Terminal,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Loader2,
  Code2,
} from 'lucide-react';

interface ConsolePanelProps {
  testCases: TestCase[];
  activeTab: 'testcases' | 'output';
  setActiveTab: (tab: 'testcases' | 'output') => void;
  isRunning: boolean;
  executionData: RunResponseData | null;
  apiError: string | null;
}

export function ConsolePanel({
  testCases,
  activeTab,
  setActiveTab,
  isRunning,
  executionData,
  apiError,
}: ConsolePanelProps) {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);

  const getOverallStatusBadge = () => {
    if (!executionData) return null;

    const { status, summary } = executionData;

    switch (status) {
      case 'Accepted':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-bold text-sm">Accepted</span>
            <span className="text-xs opacity-80">
              ({summary.passed} / {summary.total} test cases passed)
            </span>
          </div>
        );
      case 'Wrong Answer':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300">
            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <span className="font-bold text-sm">Wrong Answer</span>
            <span className="text-xs opacity-80">
              ({summary.passed} / {summary.total} test cases passed)
            </span>
          </div>
        );
      case 'Time Limit Exceeded':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300">
            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="font-bold text-sm">Time Limit Exceeded</span>
          </div>
        );
      case 'Compilation Error':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <span className="font-bold text-sm">Compilation Error</span>
          </div>
        );
      case 'Runtime Error':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <span className="font-bold text-sm">Runtime Error</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="font-bold text-sm">{status}</span>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      {/* Console Header Tabs */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('testcases')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
              activeTab === 'testcases'
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Test Cases
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('output')}
            className={`relative px-3 py-1.5 rounded-md font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'output'
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>Output</span>
            {isRunning && <Loader2 className="w-3 h-3 animate-spin text-blue-500" />}
            {executionData && !isRunning && (
              <span
                className={`w-2 h-2 rounded-full ${
                  executionData.status === 'Accepted' ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Terminal className="w-3.5 h-3.5" />
          <span className="font-mono text-[11px]">Console</span>
        </div>
      </div>

      {/* Console Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Tab 1: Test Cases */}
        {activeTab === 'testcases' && (
          <div className="space-y-4">
            {/* Case selector chips */}
            <div className="flex items-center gap-2 flex-wrap">
              {testCases.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedCaseIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedCaseIndex === idx
                      ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  Case {idx + 1}
                </button>
              ))}
            </div>

            {/* Selected Test Case Details */}
            {testCases[selectedCaseIndex] && (
              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                    Input (stdin):
                  </span>
                  <pre className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200 whitespace-pre-wrap overflow-x-auto">
                    <code>{testCases[selectedCaseIndex].input}</code>
                  </pre>
                </div>

                <div>
                  <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                    Expected Output:
                  </span>
                  <pre className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-emerald-600 dark:text-emerald-400 font-medium whitespace-pre-wrap overflow-x-auto">
                    <code>{testCases[selectedCaseIndex].output}</code>
                  </pre>
                </div>

                {testCases[selectedCaseIndex].explanation && (
                  <div>
                    <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                      Explanation:
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {testCases[selectedCaseIndex].explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Output */}
        {activeTab === 'output' && (
          <div className="space-y-4">
            {/* Loading state */}
            {isRunning && (
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400" />
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Executing in Judge0 sandbox...
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Running all 3 test cases in parallel
                </p>
              </div>
            )}

            {/* Global API / Server Error */}
            {!isRunning && apiError && (
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-300 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Execution Error</span>
                </div>
                <p className="leading-relaxed">{apiError}</p>
              </div>
            )}

            {/* Execution Results */}
            {!isRunning && executionData && (
              <div className="space-y-4">
                {/* Overall status banner */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  {getOverallStatusBadge()}
                </div>

                {/* Case selector chips with green check / red cross indicators */}
                <div className="flex items-center gap-2 flex-wrap">
                  {executionData.results.map((res, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedCaseIndex(idx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                        selectedCaseIndex === idx
                          ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white border-transparent shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <span>Case {idx + 1}</span>
                      {res.passed ? (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            selectedCaseIndex === idx ? 'text-emerald-300' : 'text-emerald-500'
                          }`}
                        />
                      ) : (
                        <XCircle
                          className={`w-3.5 h-3.5 ${
                            selectedCaseIndex === idx ? 'text-rose-300' : 'text-rose-500'
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Selected result details */}
                {executionData.results[selectedCaseIndex] && (
                  <TestCaseResult result={executionData.results[selectedCaseIndex]} />
                )}
              </div>
            )}

            {/* Empty state: Not yet run */}
            {!isRunning && !executionData && !apiError && (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400 space-y-2">
                <Code2 className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-600" />
                <p className="text-xs leading-relaxed max-w-sm mx-auto">
                  Click <strong className="text-slate-700 dark:text-slate-200">&quot;Run&quot;</strong> to test your code against the 3 test cases, or <strong className="text-slate-700 dark:text-slate-200">&quot;Submit&quot;</strong> to evaluate and mark as solved.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

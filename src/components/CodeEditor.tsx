'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Question } from '@/data/types';
import { useTheme } from './ThemeProvider';
import { ConsolePanel } from './ConsolePanel';
import { RunResponseData } from '@/app/api/run/route';
import {
  Play,
  CheckCircle,
  RotateCcw,
  Loader2,
  Sparkles,
} from 'lucide-react';

// Dynamically import Monaco Editor to avoid SSR window/document issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 w-full bg-slate-950 flex items-center justify-center text-slate-500 font-mono text-xs">
      <Loader2 className="w-5 h-5 animate-spin mr-2 text-blue-500" />
      Loading Editor...
    </div>
  ),
});

interface CodeEditorProps {
  question: Question;
  onQuestionSolved?: () => void;
}

export function CodeEditor({ question, onQuestionSolved }: CodeEditorProps) {
  const { resolvedTheme } = useTheme();
  const [language, setLanguage] = useState<'java' | 'python'>('java');
  const [code, setCode] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  // Execution state
  const [isRunning, setIsRunning] = useState(false);
  const [executionData, setExecutionData] = useState<RunResponseData | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [consoleTab, setConsoleTab] = useState<'testcases' | 'output'>('testcases');
  const [showAcceptedCelebration, setShowAcceptedCelebration] = useState(false);

  // Storage key helper
  const getStorageKey = useCallback(
    (lang: 'java' | 'python') => `dsaprep_user_code_${question.slug}_${lang}`,
    [question.slug]
  );

  // Load code from localStorage or fallback to starter code
  useEffect(() => {
    try {
      const savedCode = localStorage.getItem(getStorageKey(language));
      if (savedCode !== null && savedCode !== undefined) {
        setCode(savedCode);
      } else {
        setCode(question.starterCode[language]);
      }
    } catch {
      setCode(question.starterCode[language]);
    }
    setMounted(true);
  }, [language, question.starterCode, getStorageKey]);

  // Handle code change
  const handleCodeChange = (newVal: string | undefined) => {
    const val = newVal ?? '';
    setCode(val);
    try {
      localStorage.setItem(getStorageKey(language), val);
    } catch (e) {
      console.error('Failed to save code to localStorage:', e);
    }
  };

  // Reset to starter code
  const handleReset = () => {
    const starter = question.starterCode[language];
    setCode(starter);
    try {
      localStorage.removeItem(getStorageKey(language));
    } catch (e) {
      console.error('Failed to clear code from localStorage:', e);
    }
  };

  // Run code against the 3 test cases
  const executeCode = async (isSubmit = false) => {
    setIsRunning(true);
    setApiError(null);
    setConsoleTab('output');
    setShowAcceptedCelebration(false);

    try {
      const response = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          code,
          testCases: question.testCases,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error || `Execution failed with status ${response.status}`);
        setExecutionData(null);
      } else {
        setExecutionData(data);

        // If it was Submit and all test cases passed:
        if (isSubmit && data.status === 'Accepted') {
          markAsSolved();
          setShowAcceptedCelebration(true);
          setTimeout(() => setShowAcceptedCelebration(false), 5000);
        }
      }
    } catch (err: unknown) {
      setApiError(
        err instanceof Error ? err.message : 'Network error communicating with runner.'
      );
      setExecutionData(null);
    } finally {
      setIsRunning(false);
    }
  };

  // Mark question as solved in localStorage
  const markAsSolved = () => {
    try {
      const STORAGE_KEY = 'dsaprep-solved-questions';
      const stored = localStorage.getItem(STORAGE_KEY);
      let solvedList: string[] = stored ? JSON.parse(stored) : [];
      if (!solvedList.includes(question.slug)) {
        solvedList.push(question.slug);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(solvedList));
        window.dispatchEvent(new Event('storage-solved-updated'));
        onQuestionSolved?.();
      }
    } catch (e) {
      console.error('Error saving solved status:', e);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
      {/* Editor Top Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 gap-2 flex-wrap">
        {/* Language Selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="language-select" className="sr-only">
            Programming Language
          </label>
          <select
            id="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'java' | 'python')}
            className="bg-slate-900 text-slate-100 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer"
          >
            <option value="java">Java (OpenJDK)</option>
            <option value="python">Python 3</option>
          </select>
        </div>

        {/* Action Buttons: Reset, Run, Submit */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            title="Reset to starter code"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            disabled={isRunning}
            onClick={() => executeCode(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors disabled:opacity-50"
          >
            {isRunning ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
            ) : (
              <Play className="w-3.5 h-3.5 text-blue-400 fill-current" />
            )}
            <span>Run</span>
          </button>

          <button
            type="button"
            disabled={isRunning}
            onClick={() => executeCode(true)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow transition-all disabled:opacity-50"
          >
            {isRunning ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CheckCircle className="w-3.5 h-3.5" />
            )}
            <span>Submit</span>
          </button>
        </div>
      </div>

      {/* Accepted Celebration Banner */}
      {showAcceptedCelebration && (
        <div className="bg-emerald-500 text-white px-4 py-2 flex items-center justify-between text-xs font-semibold shadow-inner animate-in fade-in slide-in-from-top-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Success! All test cases passed. Question marked as Solved!</span>
          </div>
          <button
            type="button"
            onClick={() => setShowAcceptedCelebration(false)}
            className="text-white/80 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Monaco Code Editor Area */}
      <div className="flex-1 min-h-[300px] w-full relative">
        {mounted && (
          <MonacoEditor
            height="100%"
            language={language}
            value={code}
            onChange={handleCodeChange}
            theme={resolvedTheme === 'dark' ? 'vs-dark' : 'vs'}
            options={{
              fontSize: 13,
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 4,
              lineNumbers: 'on',
              padding: { top: 12, bottom: 12 },
              renderLineHighlight: 'all',
            }}
          />
        )}
      </div>

      {/* Bottom Console Panel */}
      <div className="h-64 shrink-0">
        <ConsolePanel
          testCases={question.testCases}
          activeTab={consoleTab}
          setActiveTab={setConsoleTab}
          isRunning={isRunning}
          executionData={executionData}
          apiError={apiError}
        />
      </div>
    </div>
  );
}

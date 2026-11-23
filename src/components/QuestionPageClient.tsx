'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Topic, Question } from '@/data/types';
import { ProblemTabs } from './ProblemTabs';
import { CodeEditor } from './CodeEditor';
import { ChevronRight, GripVertical, BookOpen, Code2 } from 'lucide-react';

interface QuestionPageClientProps {
  topic: Topic;
  question: Question;
  prevQuestion: Question | null;
  nextQuestion: Question | null;
}

export function QuestionPageClient({
  topic,
  question,
  prevQuestion,
  nextQuestion,
}: QuestionPageClientProps) {
  // Mobile tab state: 'problem' | 'code'
  const [mobileTab, setMobileTab] = useState<'problem' | 'code'>('problem');

  // Desktop resizable split percentage (Left panel width in %)
  const [splitPercent, setSplitPercent] = useState<number>(45);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const startDragging = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const newPercent = ((e.clientX - rect.left) / rect.width) * 100;

      // Restrict between 28% and 72%
      if (newPercent >= 28 && newPercent <= 72) {
        setSplitPercent(newPercent);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] max-w-full px-3 sm:px-6 py-4 space-y-3">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 shrink-0">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href="/topics" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Topics
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link
          href={`/topics/${topic.slug}`}
          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          {topic.title}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
          {question.title}
        </span>
      </nav>

      {/* Mobile Tab Switcher (Visible on mobile/tablet screens only) */}
      <div className="flex lg:hidden items-center p-1 bg-slate-200 dark:bg-slate-800 rounded-xl shrink-0">
        <button
          type="button"
          onClick={() => setMobileTab('problem')}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mobileTab === 'problem'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Problem &amp; Solution</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab('code')}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mobileTab === 'code'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Code &amp; Console</span>
        </button>
      </div>

      {/* Main Panels Container */}
      <div
        ref={containerRef}
        className="flex-1 flex flex-col lg:flex-row relative w-full h-[calc(100vh-8.5rem)] min-h-[580px]"
      >
        {/* Left Panel: Description | Solution */}
        <div
          style={{ width: `${splitPercent}%` }}
          className={`h-full ${
            mobileTab === 'problem' ? 'flex' : 'hidden'
          } lg:flex flex-col min-w-[320px] transition-[width] duration-75`}
        >
          <ProblemTabs
            topic={topic}
            question={question}
            prevQuestion={prevQuestion}
            nextQuestion={nextQuestion}
          />
        </div>

        {/* Draggable Divider (Desktop Only) */}
        <div
          onMouseDown={startDragging}
          onDoubleClick={() => setSplitPercent(45)}
          title="Drag to resize panels (Double-click to reset)"
          className="hidden lg:flex items-center justify-center w-3 cursor-col-resize select-none group relative shrink-0 z-20"
        >
          <div className="w-1 h-12 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-blue-500 group-active:bg-blue-600 transition-colors flex items-center justify-center">
            <GripVertical className="w-2.5 h-2.5 text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100" />
          </div>
        </div>

        {/* Right Panel: Code Editor & Console */}
        <div
          style={{ width: `${100 - splitPercent}%` }}
          className={`h-full ${
            mobileTab === 'code' ? 'flex' : 'hidden'
          } lg:flex flex-col flex-1 min-w-[350px] transition-[width] duration-75`}
        >
          <CodeEditor question={question} />
        </div>
      </div>
    </div>
  );
}

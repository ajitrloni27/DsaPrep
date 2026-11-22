'use client';

import React, { useState, useMemo } from 'react';
import { Topic } from '@/data/types';
import { TopicCard } from './TopicCard';
import { useSolvedQuestions } from '@/hooks/useSolvedQuestions';
import { Search, Sparkles } from 'lucide-react';

interface TopicsListClientProps {
  initialTopics: Topic[];
}

export function TopicsListClient({ initialTopics }: TopicsListClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { solvedSlugs, isLoaded } = useSolvedQuestions();

  const filteredTopics = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return initialTopics;

    return initialTopics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q)
    );
  }, [initialTopics, searchQuery]);

  const totalSolvedCount = useMemo(() => {
    return solvedSlugs.length;
  }, [solvedSlugs]);

  const totalAvailableQuestions = useMemo(() => {
    return initialTopics.reduce((acc, t) => acc + t.questions.length, 0);
  }, [initialTopics]);

  return (
    <div className="space-y-8">
      {/* Search Bar & Progress Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search input */}
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search topics (e.g., Arrays, Trees, DP)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700"
            >
              Clear
            </button>
          )}
        </div>

        {/* Global Solved Counter */}
        {isLoaded && (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-xs font-semibold text-blue-700 dark:text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>
              {totalSolvedCount} of {totalAvailableQuestions} Problems Solved
            </span>
          </div>
        )}
      </div>

      {/* Grid of Topics */}
      {filteredTopics.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => {
            const topicSolvedCount = topic.questions.filter((q) =>
              solvedSlugs.includes(q.slug)
            ).length;

            return (
              <TopicCard
                key={topic.slug}
                topic={topic}
                solvedCount={topicSolvedCount}
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 p-8">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            No topics matched your search for &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-3 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Clear Search Filter
          </button>
        </div>
      )}
    </div>
  );
}

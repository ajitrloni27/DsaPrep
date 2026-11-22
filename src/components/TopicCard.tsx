import React from 'react';
import Link from 'next/link';
import { Topic } from '@/data/types';
import { TopicIcon } from './TopicIcon';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface TopicCardProps {
  topic: Topic;
  solvedCount?: number;
}

export function TopicCard({ topic, solvedCount = 0 }: TopicCardProps) {
  const totalQuestions = topic.questions.length;
  const isComplete = totalQuestions > 0 && solvedCount === totalQuestions;

  return (
    <Link
      href={`/topics/${topic.slug}`}
      className="group relative flex flex-col justify-between p-6 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-200"
    >
      <div>
        {/* Top bar: Icon & Badges */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
            <TopicIcon name={topic.icon} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2">
            {isComplete && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Solved
              </span>
            )}
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300">
              {totalQuestions} {totalQuestions === 1 ? 'Problem' : 'Problems'}
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
          {topic.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
          {topic.description}
        </p>
      </div>

      {/* Card Footer */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between text-sm">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {totalQuestions > 0 ? (
            <span>
              {solvedCount} / {totalQuestions} completed
            </span>
          ) : (
            <span className="text-slate-600 dark:text-slate-300">Coming soon</span>
          )}
        </span>

        <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
          Explore
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}

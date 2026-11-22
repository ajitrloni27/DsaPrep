import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getQuestion, getAllTopics } from '@/data/topics';
import { CodeTabs } from '@/components/CodeTabs';
import { SolvedCheckbox } from '@/components/SolvedCheckbox';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  FileCode2,
  AlertCircle,
} from 'lucide-react';
import type { Metadata } from 'next';

interface QuestionPageProps {
  params: Promise<{
    slug: string;
    'question-slug': string;
  }>;
}

export async function generateStaticParams() {
  const topics = getAllTopics();
  const paths: { slug: string; 'question-slug': string }[] = [];

  for (const topic of topics) {
    for (const q of topic.questions) {
      paths.push({
        slug: topic.slug,
        'question-slug': q.slug,
      });
    }
  }

  return paths;
}

export async function generateMetadata({
  params,
}: QuestionPageProps): Promise<Metadata> {
  const { slug, 'question-slug': questionSlug } = await params;
  const data = getQuestion(slug, questionSlug);

  if (!data) {
    return {
      title: 'Problem Not Found - DSAPrep',
    };
  }

  return {
    title: `${data.question.title} - ${data.topic.title} | DSAPrep`,
    description: data.question.description.slice(0, 155),
  };
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { slug, 'question-slug': questionSlug } = await params;
  const data = getQuestion(slug, questionSlug);

  if (!data) {
    notFound();
  }

  const { topic, question, prevQuestion, nextQuestion } = data;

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6 flex-wrap">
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
        <span className="text-slate-900 dark:text-white font-semibold truncate max-w-xs">
          {question.title}
        </span>
      </nav>

      {/* Question Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/90 dark:border-slate-800 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {question.title}
            </h1>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-md border ${difficultyBadge(
                question.difficulty
              )}`}
            >
              {question.difficulty}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Part of the <span className="text-blue-600 dark:text-blue-400 font-semibold">{topic.title}</span> curriculum
          </p>
        </div>

        {/* Solved Checkbox */}
        <div className="shrink-0">
          <SolvedCheckbox questionSlug={question.slug} />
        </div>
      </div>

      {/* Main Content Layout (2 Columns on large screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Problem, Format, Constraints, Test Cases */}
        <div className="lg:col-span-6 space-y-8">
          {/* Problem Statement Card */}
          <section className="bg-white dark:bg-slate-800/90 rounded-2xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Problem Description</span>
            </h2>
            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {question.description}
            </div>

            {/* Input & Output Format */}
            {(question.inputFormat || question.outputFormat) && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 space-y-3">
                {question.inputFormat && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Input Format
                    </h3>
                    <p className="text-xs font-mono bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                      {question.inputFormat}
                    </p>
                  </div>
                )}
                {question.outputFormat && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Output Format
                    </h3>
                    <p className="text-xs font-mono bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                      {question.outputFormat}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Constraints */}
            {question.constraints && question.constraints.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  <span>Constraints</span>
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono">
                  {question.constraints.map((constraint, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {constraint}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Exactly 3 Test Cases */}
          <section className="bg-white dark:bg-slate-800/90 rounded-2xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Test Cases ({question.testCases.length})</span>
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Verify your logic against these inputs
              </span>
            </div>

            <div className="space-y-4">
              {question.testCases.map((tc, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-200 dark:border-slate-700/70 overflow-hidden text-xs"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/80 px-4 py-2 border-b border-slate-200 dark:border-slate-700/70 font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                    <span>Test Case {index + 1}</span>
                  </div>
                  <div className="p-4 space-y-2.5 bg-white dark:bg-slate-800/50">
                    <div>
                      <span className="font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                        Input:
                      </span>
                      <pre className="p-2 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200 overflow-x-auto">
                        <code>{tc.input}</code>
                      </pre>
                    </div>

                    <div>
                      <span className="font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                        Expected Output:
                      </span>
                      <pre className="p-2 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-emerald-600 dark:text-emerald-400 font-medium overflow-x-auto">
                        <code>{tc.output}</code>
                      </pre>
                    </div>

                    {tc.explanation && (
                      <div className="pt-1">
                        <span className="font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                          Explanation:
                        </span>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {tc.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Code Solutions with Java & Python tabs */}
        <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Official Solutions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clean, fully commented code with optimal time and space complexity in Java and Python.
            </p>
          </div>

          <CodeTabs
            solutions={question.solutions}
            complexity={question.complexity}
          />
        </div>
      </div>

      {/* Previous / Next Question Navigation Buttons */}
      <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevQuestion ? (
          <Link
            href={`/topics/${topic.slug}/${prevQuestion.slug}`}
            className="w-full sm:w-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                Previous
              </span>
              <span>{prevQuestion.title}</span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        <Link
          href={`/topics/${topic.slug}`}
          className="text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          View all {topic.title} problems
        </Link>

        {nextQuestion ? (
          <Link
            href={`/topics/${topic.slug}/${nextQuestion.slug}`}
            className="w-full sm:w-auto inline-flex items-center justify-end gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-all group text-right"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                Next
              </span>
              <span>{nextQuestion.title}</span>
            </div>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}

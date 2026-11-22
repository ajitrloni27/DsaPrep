import Link from 'next/link';
import { getAllTopics, getTotalQuestionsCount } from '@/data/topics';
import { TopicIcon } from '@/components/TopicIcon';
import { ArrowRight, Github, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'DSAPrep - Master Data Structures & Algorithms',
  description:
    'Practice DSA problems from basics to advanced with Java and Python solutions and test cases. Built by the community, for the community.',
};

export default function HomePage() {
  const allTopics = getAllTopics();
  const totalTopicsCount = allTopics.length;
  const totalQuestionsCount = getTotalQuestionsCount();

  // Popular topics: Basics, Arrays, Strings, Linked List (2x2 grid)
  const popularSlugs = ['basics', 'arrays', 'strings', 'linked-list'];
  const popularTopics = popularSlugs
    .map((slug) => allTopics.find((t) => t.slug === slug))
    .filter(Boolean);

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Small pill badge: "Open Source" */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900 text-blue-700 dark:text-blue-300 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>Open Source</span>
          </div>

          {/* Big bold heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight mb-6 leading-[1.15]">
            Master Data Structures <br className="hidden sm:inline" />
            <span className="text-blue-600 dark:text-blue-500">& Algorithms</span>
          </h1>

          {/* Subtext */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10">
            Practice DSA problems from basics to advanced with Java and Python solutions and test cases. Built by the community, for the community.
          </p>

          {/* Two buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/topics"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base shadow-sm hover:shadow-md transition-all group"
            >
              <span>Start Practicing</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="https://github.com/ajitrloni27"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm sm:text-base shadow-sm transition-all"
            >
              <Github className="w-4 h-4" />
              <span>Contribute on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Stats Bar (Centered, with dividers) */}
      <section className="border-y border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 text-center">
            {/* Stat 1: [N]+ Topics */}
            <div className="px-8 py-3 w-full sm:w-auto">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-500">
                {totalTopicsCount}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                Topics
              </div>
            </div>

            {/* Stat 2: [N]+ Questions */}
            <div className="px-8 py-3 w-full sm:w-auto">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-500">
                {totalQuestionsCount}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                Questions
              </div>
            </div>

            {/* Stat 3: 100% Free & Open Source */}
            <div className="px-8 py-3 w-full sm:w-auto">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-500">
                100%
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                Free &amp; Open Source
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Topics Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Popular Topics
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Start with these essential subjects loved by learners.
          </p>
        </div>

        {/* 2x2 grid of cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {popularTopics.map((topic) => {
            if (!topic) return null;
            return (
              <Link
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="group p-6 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-200 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                  <TopicIcon name={topic.icon} className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {topic.title}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {topic.questions.length} {topic.questions.length === 1 ? 'prob' : 'probs'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Button below: "Browse All [N] Topics →" */}
        <div className="text-center">
          <Link
            href="/topics"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold text-sm shadow-sm transition-all group"
          >
            <span>Browse All {totalTopicsCount} Topics</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 4. CTA Section (full-width blue background) */}
      <section className="bg-blue-600 text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-white mb-6 backdrop-blur-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
            Ready to Test Your Knowledge?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Start practicing now and track your progress across all topics.
          </p>
          <Link
            href="/topics"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-blue-600 hover:bg-blue-50 font-bold text-base shadow-lg hover:shadow-xl transition-all group"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}

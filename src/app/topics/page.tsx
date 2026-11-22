import { getAllTopics } from '@/data/topics';
import { TopicsListClient } from '@/components/TopicsListClient';

export const metadata = {
  title: 'All Topics - DSAPrep',
  description:
    'Browse all Data Structures & Algorithms topics from Basics and Arrays to Graphs and Dynamic Programming.',
};

export default function TopicsPage() {
  const topics = getAllTopics();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
          Explore DSA Topics
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base">
          Choose a topic below to start practicing structured problems ordered from Easy to Hard.
        </p>
      </div>

      {/* Interactive Topics List with search & progress */}
      <TopicsListClient initialTopics={topics} />
    </div>
  );
}

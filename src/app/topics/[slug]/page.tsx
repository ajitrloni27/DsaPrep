import { notFound } from 'next/navigation';
import { getTopicBySlug, getAllTopics } from '@/data/topics';
import { TopicDetailClient } from '@/components/TopicDetailClient';
import type { Metadata } from 'next';

interface TopicPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const topics = getAllTopics();
  return topics.map((t) => ({
    slug: t.slug,
  }));
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    return {
      title: 'Topic Not Found - DSAPrep',
    };
  }

  return {
    title: `${topic.title} Problems - DSAPrep`,
    description: topic.description,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <TopicDetailClient topic={topic} />
    </div>
  );
}

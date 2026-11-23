import { notFound } from 'next/navigation';
import { getQuestion, getAllTopics } from '@/data/topics';
import { QuestionPageClient } from '@/components/QuestionPageClient';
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

  return (
    <QuestionPageClient
      topic={data.topic}
      question={data.question}
      prevQuestion={data.prevQuestion}
      nextQuestion={data.nextQuestion}
    />
  );
}

import { ArrowRight } from 'lucide-react';
import type { TopicSummary } from '../types';
import { TopicProgress } from '../features/progress/TopicProgress';
import { BookCover } from './BookCover';
import { topicHref } from '../utils/navigation';

export function TopicCard({ topic }: { topic: TopicSummary }) {
  return (
    <article className="topic-card">
      <a href={topicHref(topic.id)} className="topic-link">
        <BookCover topicId={topic.id} />
        <div className="topic-card-content">
          <h3>{topic.title}</h3>
          <p className="topic-stats">
            {topic.flashcardCount} flashcards <span aria-hidden="true">·</span>{' '}
            {topic.questionCount} questions
          </p>
          <TopicProgress topic={topic} />
          <span className="topic-action">
            Start studying <ArrowRight aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}

import { ArrowLeft, ChevronRight, Layers, CircleHelp } from 'lucide-react';
import type { TopicSummary } from '../types';
import { getCategory } from '../data/library';
import type { ReactNode } from 'react';
import { ProgressBar } from './ProgressBar';
import { BookCover } from './BookCover';

import { topicHref } from '../utils/navigation';

export function TopicHeader({
  topic,
  mode,
}: {
  topic: TopicSummary;
  mode?: 'flashcards' | 'questions';
}) {
  const category = getCategory(topic.id);
  return (
    <header className="study-header topic-header">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <a href="#/">Topic library</a>
        <ChevronRight aria-hidden="true" />
        {category && (
          <>
            <a href={`#/category/${category.id}`}>{category.navTitle}</a>
            <ChevronRight aria-hidden="true" />
          </>
        )}
        {mode ? (
          <a href={topicHref(topic.id)}>{topic.title}</a>
        ) : (
          <span aria-current="page">{topic.title}</span>
        )}
      </nav>
      <BackLink href={mode ? topicHref(topic.id) : category ? `#/category/${category.id}` : '#/'}>
        {mode ? 'Back to topic' : 'Back to topics'}
      </BackLink>
      <div className="study-heading">
        <div>
          <h1 tabIndex={-1}>{topic.title}</h1>
          <p className="subtitle">{topic.description}</p>
        </div>
        <BookCover topicId={topic.id} className="book-small" />
      </div>
      {mode && (
        <nav className="study-tabs" aria-label="Study modes">
          <a
            href={topicHref(topic.id, 'flashcards')}
            aria-current={mode === 'flashcards' ? 'page' : undefined}
          >
            <Layers aria-hidden="true" /> Flashcards
          </a>
          <a
            href={topicHref(topic.id, 'questions')}
            aria-current={mode === 'questions' ? 'page' : undefined}
          >
            <CircleHelp aria-hidden="true" /> Questions
          </a>
        </nav>
      )}
    </header>
  );
}

export function Progress({
  current,
  total,
  label,
  annotation,
  progressValue,
}: {
  current: number;
  total: number;
  label: string;
  annotation?: ReactNode;
  progressValue?: number;
}) {
  return (
    <div className="study-progress">
      <div className="progress-caption">
        <span>
          {label} {current} of {total}
        </span>
        <span className="study-progress-annotation">
          {annotation ?? `${total ? Math.round((current / total) * 100) : 0}%`}
        </span>
      </div>
      <ProgressBar
        label={progressValue === undefined ? `${label} position` : `${label} round coverage`}
        value={progressValue ?? current}
        max={total}
      />
    </div>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="button button-secondary back-link" href={href}>
      <ArrowLeft aria-hidden="true" />
      {children}
    </a>
  );
}

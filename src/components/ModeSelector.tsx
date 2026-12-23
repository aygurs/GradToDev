import { ArrowRight, Layers, CircleHelp } from 'lucide-react';
import type { TopicSummary } from '../types';
import { useProgress } from '../features/progress/ProgressProvider';
import { getCoverage } from '../features/progress/model';
import { topicHref } from '../utils/navigation';

export function ModeSelector({ topic }: { topic: TopicSummary }) {
  const { topicProgress } = useProgress(topic.id);
  const { reviewed, answered } = getCoverage(topic, topicProgress);
  const modes = [
    {
      id: 'flashcards' as const,
      title: 'Flashcards',
      count: topic.flashcardCount,
      label: 'cards',
      progress: `${reviewed} of ${topic.flashcardCount} reviewed`,
      description: 'Review definitions, explanations and code examples at your own pace.',
      icon: Layers,
      action: 'Review flashcards',
    },
    {
      id: 'questions' as const,
      title: 'Questions',
      count: topic.questionCount,
      label: 'questions',
      progress: `${answered} of ${topic.questionCount} answered`,
      description: 'Test your understanding with practice questions and instant feedback.',
      icon: CircleHelp,
      action: 'Start quiz',
    },
  ];
  return (
    <section className="mode-section" aria-labelledby="study-mode">
      <h2 id="study-mode" className="section-heading">
        Choose how to study
      </h2>
      <div className="mode-grid">
        {modes.map(({ id, title, count, label, description, icon: Icon, action, progress }) => (
          <a key={id} className="mode-card panel" href={topicHref(topic.id, id)}>
            <span className="mode-icon">
              <Icon aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p className="resource-count">
              {count} {label}
            </p>
            <p>{description}</p>
            <p className="mode-progress">{progress}</p>
            <span className="topic-action">
              {action}
              <ArrowRight aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

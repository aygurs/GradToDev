import type { TopicSummary } from '../../types';
import { getCoverage, isTopicComplete } from './model';
import { useProgress } from './ProgressProvider';
import { MasteryProgress } from '../mastery/MasteryProgress';
import { InfoTooltip } from '../../components/InfoTooltip';
import { ProgressBar } from '../../components/ProgressBar';

export const COVERAGE_HELP =
  'The percentage of different flashcards and questions you have studied at least once. A topic is completed by finishing a full flashcard round and a full quiz.';

export function TopicProgress({
  topic,
  variant = 'card',
}: {
  topic: TopicSummary;
  variant?: 'card' | 'overview' | 'detail';
}) {
  const { topicProgress } = useProgress(topic.id);
  const { percent, reviewed, answered, total } = getCoverage(topic, topicProgress);
  const complete = isTopicComplete(topicProgress);
  const status = complete ? 'Topic completed' : percent > 0 ? 'In progress' : 'Not started';
  return (
    <div className={`topic-progress topic-progress-${variant}`}>
      <div className="coverage-summary">
        <div className="progress-caption">
          <span className="inline-help">
            {variant === 'overview' ? 'Topic progress' : status}
            {variant !== 'card' && (
              <InfoTooltip label="About topic coverage">{COVERAGE_HELP}</InfoTooltip>
            )}
          </span>
          <span>{percent}% studied</span>
        </div>
        <ProgressBar
          label={`${topic.title} study coverage`}
          value={reviewed + answered}
          max={total}
        />
        {variant === 'overview' && <p className="muted coverage-state">{status}</p>}
      </div>
      {variant === 'overview' && (
        <MasteryProgress topicId={topic.id} topicTitle={topic.title} compact />
      )}
      {variant === 'card' && <MasteryProgress topicId={topic.id} topicTitle={topic.title} />}
      {variant === 'detail' && (
        <>
          <div className="progress-details">
            <span>
              {reviewed} of {topic.flashcardCount} cards reviewed
            </span>
            <span>
              {answered} of {topic.questionCount} questions answered
            </span>
          </div>
          <div className="progress-details">
            <span>
              {topicProgress.flashcardRounds} flashcard{' '}
              {topicProgress.flashcardRounds === 1 ? 'round' : 'rounds'} ·{' '}
              {topicProgress.quizAttempts} {topicProgress.quizAttempts === 1 ? 'quiz' : 'quizzes'}
            </span>
            {topicProgress.bestQuizScore !== null && (
              <span>Best quiz score: {topicProgress.bestQuizScore}%</span>
            )}
          </div>
          <MasteryProgress topicId={topic.id} topicTitle={topic.title} detailed />
        </>
      )}
    </div>
  );
}

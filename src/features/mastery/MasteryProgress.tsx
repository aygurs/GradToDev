import { MasteryIndicator } from './MasteryIndicator';
import { useProgress } from '../progress/ProgressProvider';
import { emptyMastery, formatReviewDay, getRecommendation, masteryLabel, MAX_STAGE } from './model';

export function MasteryProgress({
  topicId,
  topicTitle,
  detailed = false,
  showSyncMessage = false,
  compact = false,
}: {
  topicId: string;
  topicTitle: string;
  detailed?: boolean;
  showSyncMessage?: boolean;
  compact?: boolean;
}) {
  const { topicProgress, status, today } = useProgress(topicId);
  const started = Boolean(
    topicProgress.reviewedCards.length || topicProgress.answeredQuestions.length,
  );
  const state = topicProgress.mastery ?? emptyMastery;
  const recommendation = getRecommendation(state, today);
  const label = masteryLabel(state, started);
  if (compact)
    return <MasteryIndicator stage={state.stage} label={label} topicTitle={topicTitle} />;
  if (!detailed) {
    return started ? (
      <p className="mastery-caption">
        {label} · {state.stage}/{MAX_STAGE} review stages
        {recommendation.needsReview
          ? ' · Needs practice'
          : recommendation.due
            ? ' · Review due'
            : ''}
      </p>
    ) : null;
  }

  return (
    <div className="mastery-progress">
      <MasteryIndicator stage={state.stage} label={label} topicTitle={topicTitle} />
      <div className="progress-details">
        {state.lastQuizScore !== null && <span>Latest quiz: {state.lastQuizScore}%</span>}
        {state.nextReviewOn && (
          <span>
            Next counted review:{' '}
            <time dateTime={state.nextReviewOn}>{formatReviewDay(state.nextReviewOn)}</time>
            {recommendation.due ? ' (due)' : ''}
          </span>
        )}
      </div>
      <p className="muted">
        {recommendation.needsReview ? 'A little more practice will help. ' : ''}
        {recommendation.instruction}
        {recommendation.early
          ? ' Early practice is welcome, but the stage can advance from the scheduled date.'
          : ''}
        {state.stage === MAX_STAGE && !recommendation.early
          ? ' Keep your knowledge fresh with maintenance reviews.'
          : ''}
      </p>
      {showSyncMessage && (status === 'loading' || status === 'saving') && (
        <p className="muted">Updating review guidance…</p>
      )}
      {showSyncMessage && status === 'error' && (
        <p className="muted">Guidance reflects the last synced sessions.</p>
      )}
    </div>
  );
}

import { InfoTooltip } from '../../components/InfoTooltip';
import { StatSummary } from '../../components/StatSummary';
import { REVIEW_INTERVALS, PASS_SCORE } from './model';
import { topics } from '../../data/topics';
import { topicHref } from '../../utils/navigation';
import { useProgress } from '../progress/ProgressProvider';
import { emptyMastery, formatReviewDay, getRecommendation, masteryLabel, MAX_STAGE } from './model';
import { emptyProgress } from '../progress/model';

export function ReviewPlan() {
  const { progress, today } = useProgress();
  const entries = topics
    .flatMap((topic) => {
      const activity = progress[topic.id] ?? emptyProgress;
      if (!activity.reviewedCards.length && !activity.answeredQuestions.length) return [];
      const state = activity.mastery ?? emptyMastery;
      const recommendation = getRecommendation(state, today);
      const priority = recommendation.needsReview
        ? 0
        : recommendation.due
          ? 1
          : recommendation.early
            ? 3
            : 2;
      return [{ topic, state, recommendation, priority }];
    })
    .sort(
      (a, b) =>
        a.priority - b.priority ||
        (a.state.nextReviewOn ?? '').localeCompare(b.state.nextReviewOn ?? '') ||
        a.state.stage - b.state.stage ||
        a.topic.title.localeCompare(b.topic.title),
    );
  const mastered = entries.filter((entry) => entry.state.stage === MAX_STAGE).length;
  const due = entries.filter(
    (entry) => entry.recommendation.due || entry.recommendation.needsReview,
  ).length;
  return (
    <section className="panel progress-topic" aria-labelledby="review-plan">
      <div className="heading-with-help">
        <h2 id="review-plan">Your revision plan</h2>
        <InfoTooltip label="How your revision plan works">{`Complete a fresh flashcard round and score at least ${PASS_SCORE}% on the quiz. Return after ${REVIEW_INTERVALS.slice(0, -1).join(', ')} days, then every ${REVIEW_INTERVALS[MAX_STAGE - 1]} days to maintain mastery. Early practice is welcome, but stages advance on the recommended dates.`}</InfoTooltip>
      </div>
      <StatSummary
        entries={[
          { label: 'Mastered topics', value: `${mastered} of ${topics.length}` },
          { label: 'Reviews due or needing practice', value: due },
        ]}
      />
      <p className="muted">
        Learning takes repetition! Review your flashcards and aim for at least {PASS_SCORE}% in the
        quiz to work towards mastery.
      </p>
      {entries.length === 0 ? (
        <p className="review-plan-intro">
          Start studying a topic to build your personal review plan. <a href="#/">Explore topics</a>
        </p>
      ) : (
        <ul className="study-history review-plan-list">
          {entries.slice(0, 5).map(({ topic, state, recommendation }) => (
            <li key={topic.id}>
              <div>
                <a href={topicHref(topic.id)}>
                  <strong>{topic.title}</strong>
                </a>
                <p>
                  {masteryLabel(state, true)} · {recommendation.timing}
                  {state.nextReviewOn ? ' · ' + formatReviewDay(state.nextReviewOn) : ''}
                </p>
              </div>
              <a
                className="topic-action"
                href={topicHref(topic.id, recommendation.mode)}
                aria-label={`${recommendation.action}: ${topic.title}`}
              >
                {recommendation.action}
              </a>
            </li>
          ))}
        </ul>
      )}
      {entries.length > 5 && (
        <p className="muted">
          Showing the five highest-priority topics. All review stages are listed below.
        </p>
      )}
    </section>
  );
}

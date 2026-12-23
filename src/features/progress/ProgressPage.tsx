import { CloudCheck, Info } from 'lucide-react';
import { topics } from '../../data/topics';
import { topicHref } from '../../utils/navigation';
import { useProgress } from './ProgressProvider';
import { emptyProgress, isTopicComplete } from './model';
import { BADGE_COUNT, earnedIds } from '../achievements/model';
import { ReviewPlan } from '../mastery/ReviewPlan';
import { BackLink } from '../../components/StudyUI';
import { StatSummary } from '../../components/StatSummary';
import { TopicProgressList } from './TopicProgressList';

export function ProgressPage() {
  const { progress, persistent, status, retry, snapshot, importItems, importCoverage } =
    useProgress();
  const completed = topics.filter((topic) =>
    isTopicComplete(progress[topic.id] ?? emptyProgress),
  ).length;
  const studied = topics.filter(
    (topic) =>
      progress[topic.id]?.reviewedCards.length || progress[topic.id]?.answeredQuestions.length,
  );
  const entries = [
    { label: 'Topics started', value: studied.length },
    { label: 'Topics completed', value: `${completed} of ${topics.length}` },
    {
      label: 'Flashcard rounds',
      value: topics.reduce((n, topic) => n + (progress[topic.id]?.flashcardRounds ?? 0), 0),
    },
    {
      label: 'Quizzes completed',
      value: topics.reduce((n, topic) => n + (progress[topic.id]?.quizAttempts ?? 0), 0),
    },
    ...(snapshot?.badges
      ? [
          {
            label: 'Badges earned',
            value: `${earnedIds(snapshot.badges).length} of ${BADGE_COUNT}`,
          },
        ]
      : []),
  ];
  const syncMessage =
    status === 'local'
      ? persistent
        ? 'Progress saved in this browser.'
        : 'Browser storage is unavailable. Progress will be lost on reload.'
      : status === 'loading'
        ? 'Loading your account progress…'
        : status === 'saving'
          ? 'Saving your progress…'
          : status === 'error'
            ? 'Could not sync. Your changes will be retried automatically.'
            : 'Your progress is saved to your account.';

  return (
    <div className="page study-page progress-page">
      <header className="study-header">
        <BackLink href="#/">Back to library</BackLink>
        <h1 tabIndex={-1}>My progress</h1>
        <p className="subtitle">See how far you've come and what to study next.</p>
      </header>
      {Boolean(importItems?.length) && status !== 'loading' && (
        <section className="panel progress-topic" aria-labelledby="import-progress">
          <h2 id="import-progress">Bring your previous study progress</h2>
          <p>
            Import {importItems?.length} cards and questions studied in this browser. Past rounds,
            quiz scores and dates stay in your browser.
          </p>
          <button className="button button-secondary" onClick={importCoverage}>
            Import previous coverage
          </button>
        </section>
      )}
      <section className="panel progress-topic" aria-label="Study totals">
        <StatSummary entries={entries} />
        <div className="progress-sync-row">
          <p
            role="status"
            className={`sync-status ${status === 'error' || !persistent ? 'sync-warning' : ''}`}
          >
            {status === 'synced' ? <CloudCheck aria-hidden="true" /> : <Info aria-hidden="true" />}
            {syncMessage}
          </p>
          {snapshot?.badges && (
            <a href="#/achievements" className="topic-action">
              View achievements
            </a>
          )}
          {status === 'error' && (
            <button className="button button-secondary" onClick={retry}>
              Retry synchronisation
            </button>
          )}
        </div>
        {!persistent && status !== 'local' && (
          <p className="account-error" role="alert">
            Browser storage is unavailable. Unsynced changes may be lost if you leave this page.
          </p>
        )}
      </section>
      <ReviewPlan />
      <TopicProgressList />
      {snapshot && (
        <section className="panel progress-topic" aria-labelledby="study-activity">
          <h2 id="study-activity">Study activity</h2>
          <StatSummary
            entries={[
              { label: 'Study days', value: snapshot.studyDays.length },
              { label: 'Correct answers', value: snapshot.correctAnswers },
              { label: 'Incorrect answers', value: snapshot.incorrectAnswers },
            ]}
          />
          {snapshot.studyDays.length > 0 && (
            <p className="muted">
              Recent activity (UTC):{' '}
              {snapshot.studyDays
                .slice(0, 7)
                .map((day) =>
                  new Date(day + 'T00:00:00Z').toLocaleDateString(undefined, {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  }),
                )
                .join(' · ')}
            </p>
          )}
        </section>
      )}
      {Boolean(snapshot?.recentSessions.length) && (
        <section className="panel progress-topic" aria-labelledby="recent-sessions">
          <h2 id="recent-sessions">Recent completed study sessions</h2>
          <ul className="study-history">
            {snapshot?.recentSessions.map((session) => (
              <li key={session.id}>
                <div>
                  <a href={topicHref(session.topicId)}>
                    {topics.find((topic) => topic.id === session.topicId)?.title ?? session.topicId}
                  </a>
                  <p className="muted">
                    {session.mode === 'flashcards' ? 'Flashcard round' : `Quiz · ${session.score}%`}
                  </p>
                </div>
                <time dateTime={session.completedAt}>
                  {new Date(session.completedAt).toLocaleDateString()}
                </time>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

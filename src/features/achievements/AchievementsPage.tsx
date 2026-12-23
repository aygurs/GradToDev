import { BackLink } from '../../components/StudyUI';
import { supabase } from '../../lib/supabase';
import { useProgress } from '../progress/ProgressProvider';
import { BadgeCard } from './BadgeCard';
import { badgeCatalog, BADGE_COUNT, earnedIds } from './model';

export function AchievementsPage() {
  const { snapshot, status, retry } = useProgress();
  const signedIn = status !== 'local';
  const badges = snapshot?.badges;
  const earned = earnedIds(badges).length;
  return (
    <div className="page study-page achievements-page">
      <header className="study-header">
        <BackLink href="#/progress">Back to progress</BackLink>
        <h1 tabIndex={-1}>Achievements</h1>
        <p className="subtitle">Celebrate the milestones along your learning journey.</p>
      </header>
      <section className="panel achievement-overview" aria-label="Achievement summary">
        {signedIn ? (
          <>
            {badges ? (
              <div className="topic-progress">
                <div className="progress-caption">
                  <span>Badges earned</span>
                  <span>
                    {earned} of {BADGE_COUNT}
                  </span>
                </div>
                <progress aria-label="Badges earned" value={earned} max={BADGE_COUNT} />
                <p className="muted">Earned badges stay with your account.</p>
              </div>
            ) : (
              <p className="muted">Your achievements will appear once your progress has synced.</p>
            )}
            <p className="muted" role="status">
              {status === 'loading'
                ? 'Loading achievements…'
                : status === 'saving'
                  ? 'Checking for new achievements…'
                  : status === 'error'
                    ? 'Could not sync achievements. Showing last saved information.'
                    : badges
                      ? 'Achievements are up to date.'
                      : 'Achievements are not available yet.'}
            </p>
            <a href="#/profile" className="button button-secondary">
              Choose featured badges
            </a>
            {(status === 'error' || (!badges && status === 'synced')) && (
              <button className="button button-secondary" onClick={retry}>
                Retry synchronisation
              </button>
            )}
          </>
        ) : (
          <>
            <p>
              {supabase
                ? 'Sign in to earn and collect badges as you study.'
                : 'Accounts are not configured in this deployment.'}{' '}
              You can still use all learning materials without an account.
            </p>
            {supabase && (
              <a href="#/account" className="button button-primary">
                Sign in to earn badges
              </a>
            )}
          </>
        )}
      </section>
      <section className="achievement-grid" aria-label="All achievements">
        {badgeCatalog.map((badge) => (
          <BadgeCard
            key={badge.id}
            badge={badge}
            signedIn={signedIn}
            progress={badges?.find((item) => item.id === badge.id)}
          />
        ))}
      </section>
    </div>
  );
}

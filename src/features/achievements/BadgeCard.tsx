import { CheckCircle2, Lock } from 'lucide-react';
import { categories } from '../../data/library';
import { BadgeEmblem } from './BadgeEmblem';
import { badgeProgressLabel, type BadgeProgress } from './model';

export function BadgeCard({
  badge,
  progress,
  signedIn,
}: {
  badge: { id: string; name: string; description: string };
  progress?: BadgeProgress;
  signedIn: boolean;
}) {
  const earned = Boolean(progress?.earnedAt);
  const category = categories.find((item) => item.id === progress?.contextId);
  return (
    <article className="panel achievement-card">
      <BadgeEmblem id={badge.id} />
      <h2>{badge.name}</h2>
      <p className="muted">{badge.description}</p>
      {signedIn && (
        <div className="achievement-card-footer">
          {earned && progress?.earnedAt ? (
            <p className="achievement-state achievement-earned">
              <CheckCircle2 aria-hidden="true" />
              <span>
                Earned{' '}
                <time dateTime={progress.earnedAt}>
                  {new Date(progress.earnedAt).toLocaleDateString(undefined, {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
              </span>
            </p>
          ) : (
            <>
              <p className="achievement-state">
                <Lock aria-hidden="true" />
                <span>{progress ? 'Locked' : 'Not yet synced'}</span>
              </p>
              {progress && (
                <div className="achievement-requirement">
                  {category && <p>{category.navTitle}</p>}
                  <p>{badgeProgressLabel(progress)}</p>
                  <progress
                    aria-label={`${badge.name} requirement progress`}
                    value={progress.current}
                    max={progress.target}
                  />
                </div>
              )}
            </>
          )}
        </div>
      )}
    </article>
  );
}

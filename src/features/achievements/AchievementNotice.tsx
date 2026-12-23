import { X } from 'lucide-react';
import { useProgress } from '../progress/ProgressProvider';
import { badgeCatalog } from './model';
import { BadgeEmblem } from './BadgeEmblem';

export function AchievementNotice() {
  const { newBadges, dismissBadges } = useProgress();
  const earned = badgeCatalog.filter((badge) => newBadges?.includes(badge.id));
  if (!earned.length) return null;
  return (
    <div className="panel achievement-notice">
      <BadgeEmblem id={earned[0].id} small />
      <div className="achievement-notice-content">
        <div role="status" aria-live="polite">
          <strong>
            {earned.length === 1 ? 'Badge unlocked!' : `${earned.length} badges unlocked!`}
          </strong>
          <p>{earned.map((badge) => badge.name).join(', ')}</p>
        </div>
        <a href="#/achievements" onClick={dismissBadges}>
          View achievements
        </a>
      </div>
      <button
        type="button"
        className="icon-button"
        aria-label="Dismiss achievement notification"
        onClick={dismissBadges}
      >
        <X aria-hidden="true" />
      </button>
    </div>
  );
}

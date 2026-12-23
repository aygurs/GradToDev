import type { ReactNode } from 'react';
import { StatSummary } from '../../components/StatSummary';
import { UserRound, Award } from 'lucide-react';
import { BadgeEmblem } from '../achievements/BadgeEmblem';
import { badgeCatalog } from '../achievements/model';
import type { BadgeSlots, ProfileStats, PublicProfile } from './model';

export function ProfileIdentity({
  profile,
  fallbackName = 'Study profile',
  loading = false,
}: {
  profile?: PublicProfile;
  fallbackName?: string;
  loading?: boolean;
}) {
  return (
    <header className="study-header profile-identity">
      <span className="profile-avatar" aria-hidden="true">
        <UserRound />
      </span>
      <div>
        <h1 tabIndex={-1}>
          {loading ? (
            <>
              <span className="sr-only">{fallbackName}</span>
              <span className="profile-name-placeholder" aria-hidden="true" />
            </>
          ) : (
            (profile?.displayName ?? fallbackName)
          )}
        </h1>
        {profile?.bio && <p className="subtitle profile-bio">{profile.bio}</p>}
      </div>
    </header>
  );
}

export function ProfileSummary({ stats }: { stats: ProfileStats }) {
  const entries = [
    ['Topics completed', `${stats.completedTopics} of ${stats.totalTopics}`],
    ['Flashcard rounds', stats.flashcardRounds],
    ['Quizzes completed', stats.quizzesCompleted],
    ['Badges earned', stats.badgesEarned],
  ].map(([label, value]) => ({ label: String(label), value }));
  return (
    <section className="panel profile-section" aria-labelledby="profile-stats-heading">
      <h2 id="profile-stats-heading">Learning progress</h2>
      <StatSummary entries={entries} />
    </section>
  );
}

export function FeaturedBadges({
  slots,
  showEmpty = false,
  renderSlot,
  note,
}: {
  slots: BadgeSlots;
  showEmpty?: boolean;
  renderSlot?: (index: number) => ReactNode;
  note?: ReactNode;
}) {
  return (
    <section className="panel profile-section" aria-labelledby="featured-heading">
      <h2 id="featured-heading">Featured badges</h2>
      {renderSlot && (
        <p className="muted">Choose up to four earned badges to display on your profile.</p>
      )}
      {note}
      {!showEmpty && !slots.some(Boolean) ? (
        <p className="muted">No featured badges yet.</p>
      ) : (
        <ul className="featured-badges">
          {slots.map((id, index) => {
            const badge = badgeCatalog.find((item) => item.id === id);
            if (!badge && !showEmpty) return null;
            return (
              <li key={index} className="featured-badge">
                {badge ? (
                  <>
                    <BadgeEmblem id={badge.id} />
                    <strong>{badge.name}</strong>
                    <span className="muted">{badge.description}</span>
                  </>
                ) : (
                  <>
                    <span className="profile-empty-emblem" aria-hidden="true">
                      <Award />
                    </span>
                    <span className="muted">Empty slot {index + 1}</span>
                  </>
                )}
                {renderSlot?.(index)}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

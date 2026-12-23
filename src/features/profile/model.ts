import type { CloudSnapshot } from '../progress/cloudModel';
import { earnedIds } from '../achievements/model';

export type BadgeSlots = [string | null, string | null, string | null, string | null];

export type ProfileStats = {
  totalTopics: number;
  completedTopics: number;
  flashcardRounds: number;
  quizzesCompleted: number;
  badgesEarned: number;
};

export type PublicProfile = {
  slug: string;
  displayName: string;
  bio: string;
  featured: BadgeSlots;
  stats: ProfileStats | null;
};

export type OwnerProfile = PublicProfile & {
  isPublic: boolean;
  shareStats: boolean;
  earnedBadgeIds: string[];
  stats: ProfileStats;
};

export type ProfileSettings = Pick<OwnerProfile, 'isPublic' | 'shareStats' | 'featured'>;

export function settingsFrom(profile: OwnerProfile): ProfileSettings {
  return {
    isPublic: profile.isPublic,
    shareStats: profile.shareStats,
    featured: [...profile.featured],
  };
}

export function setBadgeSlot(slots: BadgeSlots, index: number, id: string | null): BadgeSlots {
  const next: BadgeSlots = [...slots];
  if (index < 0 || index >= next.length || !Number.isInteger(index)) return next;
  if (id && next.some((value, slot) => slot !== index && value === id)) return next;
  next[index] = id;
  return next;
}

export function profileUrl(base: string, slug: string) {
  const url = new URL(base);
  url.hash = '/profile/' + encodeURIComponent(slug);
  return url.href;
}

export function validSlug(slug: string) {
  return /^[a-z0-9][a-z0-9_-]{2,63}$/.test(slug);
}

// The account progress provider already receives this authoritative snapshot
// with every successful study sync. Reuse it instead of fetching the profile
// again on every study event. Never use optimistic/pending progress here.
export function withConfirmedProgress(
  profile: OwnerProfile,
  snapshot: CloudSnapshot,
): OwnerProfile {
  const entries = Object.values(snapshot.progress);
  const ids = snapshot.badges ? earnedIds(snapshot.badges) : profile.earnedBadgeIds;
  return {
    ...profile,
    earnedBadgeIds: ids,
    stats: {
      ...profile.stats,
      completedTopics: entries.filter(
        (topic) => topic.flashcardRounds > 0 && topic.quizAttempts > 0,
      ).length,
      flashcardRounds: entries.reduce((sum, topic) => sum + topic.flashcardRounds, 0),
      quizzesCompleted: entries.reduce((sum, topic) => sum + topic.quizAttempts, 0),
      badgesEarned: ids.length,
    },
  };
}

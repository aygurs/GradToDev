import catalog from './catalog.json' with { type: 'json' };

export const badgeCatalog = catalog;
export const BADGE_COUNT = badgeCatalog.length;

export type BadgeProgress = {
  id: string;
  current: number;
  target: number;
  contextId: string | null;
  earnedAt: string | null;
};

const badgeIds = new Set(badgeCatalog.map((badge) => badge.id));

// Old cached snapshots have no badge field. They cannot be mistaken for an
// empty, freshly confirmed set of achievements.
export function parseBadges(value: unknown): BadgeProgress[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const seen = new Set<string>();
  return value.flatMap((item: BadgeProgress) => {
    if (
      !item ||
      typeof item !== 'object' ||
      !badgeIds.has(item.id) ||
      seen.has(item.id) ||
      !Number.isSafeInteger(item.current) ||
      item.current < 0 ||
      !Number.isSafeInteger(item.target) ||
      item.target <= 0 ||
      item.current > item.target ||
      (item.contextId !== null && typeof item.contextId !== 'string') ||
      (item.earnedAt !== null &&
        (typeof item.earnedAt !== 'string' || !Number.isFinite(Date.parse(item.earnedAt))))
    )
      return [];
    seen.add(item.id);
    return [
      {
        id: item.id,
        current: item.current,
        target: item.target,
        contextId: item.contextId,
        earnedAt: item.earnedAt,
      },
    ];
  });
}

export function earnedIds(badges: BadgeProgress[] | undefined): string[] {
  return (badges ?? []).filter((badge) => badge.earnedAt !== null).map((badge) => badge.id);
}

export function newEarnedIds(
  previous: BadgeProgress[] | undefined,
  next: BadgeProgress[] | undefined,
) {
  if (!previous || !next) return [];
  const known = new Set(earnedIds(previous));
  return earnedIds(next).filter((id) => !known.has(id));
}

export function badgeProgressLabel(badge: BadgeProgress) {
  switch (badge.id) {
    case 'first-chapter':
      return `${badge.current} / ${badge.target} topics completed`;
    case 'bookworm':
      return `${badge.current} / ${badge.target} flashcard rounds`;
    case 'quiz-champion':
      return `${badge.current} / ${badge.target} quizzes completed`;
    case 'perfect-score':
      return `${badge.current}% / 100% best score`;
    case 'dedicated-learner':
      return `${badge.current} / ${badge.target} topic repetitions`;
    case 'subject-specialist':
      return `${badge.current} / ${badge.target} topics completed`;
    case 'curious-mind':
      return `${badge.current} / ${badge.target} topics explored`;
    case 'consistency':
      return `${badge.current} / ${badge.target} study days`;
    case 'gradtodev-scholar':
      return `${badge.current} / ${badge.target} topics mastered`;
    default:
      return `${badge.current} / ${badge.target}`;
  }
}

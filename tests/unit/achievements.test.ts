import { describe, expect, it } from 'vitest';
import {
  badgeCatalog,
  badgeProgressLabel,
  earnedIds,
  newEarnedIds,
  parseBadges,
  type BadgeProgress,
} from '../../src/features/achievements/model';
import { emptySnapshot, readSnapshot } from '../../src/features/progress/cloudModel';

const locked: BadgeProgress = {
  id: 'bookworm',
  current: 0,
  target: 1,
  contextId: null,
  earnedAt: null,
};
const earned: BadgeProgress = { ...locked, current: 1, earnedAt: '2026-12-22T12:00:00Z' };

describe('achievement presentation', () => {
  it('defines exactly nine distinct badges', () => {
    expect(badgeCatalog).toHaveLength(9);
    expect(new Set(badgeCatalog.map((badge) => badge.id)).size).toBe(9);
  });
  it('preserves server-confirmed awards in account cache and handles old cache', () => {
    expect(readSnapshot(JSON.stringify({ ...emptySnapshot, badges: [earned] })).badges).toEqual([
      earned,
    ]);
    expect(readSnapshot(JSON.stringify(emptySnapshot)).badges).toBeUndefined();
  });
  it('ignores malformed or duplicate cached badges', () => {
    expect(
      parseBadges([
        null,
        { ...locked, id: 'fake' },
        { ...locked, current: 2 },
        { ...locked, target: 0 },
        { ...locked, earnedAt: 'not a date' },
        earned,
        locked,
      ]),
    ).toEqual([earned]);
  });
  it('announces only newly confirmed awards, not the initial account load or repeated refreshes', () => {
    expect(newEarnedIds(undefined, [earned])).toEqual([]);
    expect(newEarnedIds([locked], [earned])).toEqual(['bookworm']);
    expect(newEarnedIds([earned], [earned])).toEqual([]);
    expect(newEarnedIds([earned], undefined)).toEqual([]);
  });
  it('retains earned status even when current mastery drops', () => {
    const scholar = { ...earned, id: 'gradtodev-scholar', current: 18, target: 19 };
    expect(earnedIds(parseBadges([scholar]))).toEqual(['gradtodev-scholar']);
    expect(badgeProgressLabel(scholar)).toBe('18 / 19 topics mastered');
  });
});

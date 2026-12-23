import { describe, expect, it, vi } from 'vitest';
import { createQueryClient, PROFILE_STALE_TIME } from '../../src/lib/queryClient';
import { profileKeys, publicProfileQuery } from '../../src/features/profile/profileQueries';
import { withConfirmedProgress, type OwnerProfile } from '../../src/features/profile/model';
import { emptySnapshot } from '../../src/features/progress/cloudModel';
import { emptyProgress } from '../../src/features/progress/model';

describe('profile query cache', () => {
  it('coalesces simultaneous requests and reuses fresh prefetched data', async () => {
    const client = createQueryClient();
    const queryFn = vi.fn(async () => ({ displayName: 'Curious Otter' }));
    const options = { queryKey: profileKeys.owner('a'), queryFn };
    try {
      await Promise.all([client.prefetchQuery(options), client.fetchQuery(options)]);
      await client.fetchQuery(options);
      expect(queryFn).toHaveBeenCalledTimes(1);
      await client.invalidateQueries({ queryKey: options.queryKey });
      await client.fetchQuery(options);
      expect(queryFn).toHaveBeenCalledTimes(2);
    } finally {
      client.clear();
    }
  });

  it('refreshes expired data and keeps account/session caches isolated', async () => {
    const first = createQueryClient();
    const next = createQueryClient();
    try {
      const key = profileKeys.owner('a');
      first.setQueryData(key, 'old name', { updatedAt: Date.now() - PROFILE_STALE_TIME - 1 });
      const queryFn = vi.fn(async () => 'new name');
      expect(await first.fetchQuery({ queryKey: key, queryFn })).toBe('new name');
      expect(queryFn).toHaveBeenCalledTimes(1);
      expect(first.getQueryData(profileKeys.owner('b'))).toBeUndefined();
      expect(first.getQueryData(profileKeys.account('a'))).toBeUndefined();
      expect(next.getQueryData(key)).toBeUndefined();
      first.clear();
      expect(first.getQueryData(key)).toBeUndefined();
    } finally {
      first.clear();
      next.clear();
    }
  });

  it('requires a fresh public lookup and immediately discards inactive results', () => {
    const options = publicProfileQuery('curious-otter');
    expect(options.staleTime).toBe(0);
    expect(options.gcTime).toBe(0);
    expect(options.refetchOnMount).toBe('always');
    expect(options.refetchOnWindowFocus).toBe('always');
    expect(options.queryKey).not.toEqual(profileKeys.owner('curious-otter'));
  });

  it('derives aggregate stats and badges from the confirmed study snapshot', () => {
    const profile: OwnerProfile = {
      slug: 'curious-otter',
      displayName: 'Curious Otter',
      bio: '',
      featured: [null, null, null, null],
      stats: {
        totalTopics: 19,
        completedTopics: 0,
        flashcardRounds: 0,
        quizzesCompleted: 0,
        badgesEarned: 0,
      },
      isPublic: false,
      shareStats: false,
      earnedBadgeIds: [],
    };
    const updated = withConfirmedProgress(profile, {
      ...emptySnapshot,
      progress: {
        a: { ...emptyProgress, flashcardRounds: 2, quizAttempts: 1 },
        b: { ...emptyProgress, flashcardRounds: 1 },
      },
      badges: [
        {
          id: 'bookworm',
          current: 1,
          target: 1,
          contextId: null,
          earnedAt: '2026-12-22T00:00:00Z',
        },
      ],
    });
    expect(updated.stats).toEqual({
      totalTopics: 19,
      completedTopics: 1,
      flashcardRounds: 3,
      quizzesCompleted: 1,
      badgesEarned: 1,
    });
    expect(updated.earnedBadgeIds).toEqual(['bookworm']);
    expect(profile.earnedBadgeIds).toEqual([]);
    expect(updated.isPublic).toBe(false);
  });
});

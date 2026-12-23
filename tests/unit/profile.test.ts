import { describe, expect, it } from 'vitest';
import {
  profileUrl,
  setBadgeSlot,
  validSlug,
  type BadgeSlots,
} from '../../src/features/profile/model';

describe('profile settings', () => {
  it('preserves chosen slot order and does not mutate original slots', () => {
    const slots: BadgeSlots = [null, null, null, null];
    expect(setBadgeSlot(slots, 2, 'bookworm')).toEqual([null, null, 'bookworm', null]);
    expect(slots).toEqual([null, null, null, null]);
  });
  it('rejects duplicates and out-of-range positions and supports clearing', () => {
    const slots: BadgeSlots = ['bookworm', null, null, null];
    expect(setBadgeSlot(slots, 1, 'bookworm')).toEqual(slots);
    expect(setBadgeSlot(slots, 4, 'quiz-champion')).toEqual(slots);
    expect(setBadgeSlot(slots, 0, null)).toEqual([null, null, null, null]);
  });
  it('builds a share URL that supports GitHub Pages and validates slugs', () => {
    expect(profileUrl('https://aygurs.github.io/GradToDev/', 'curious-otter-123')).toBe(
      'https://aygurs.github.io/GradToDev/#/profile/curious-otter-123',
    );
    expect(validSlug('curious-otter-123')).toBe(true);
    expect(validSlug('email@example.com')).toBe(false);
    expect(validSlug('x/y')).toBe(false);
    expect(validSlug('a'.repeat(65))).toBe(false);
  });
});

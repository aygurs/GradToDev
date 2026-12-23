import { expect, test } from '@playwright/test';
import { guestProgressReducer } from '../../src/features/progress/model';
import { badgeCatalog, type BadgeProgress } from '../../src/features/achievements/model';
import { utcDay } from '../../src/features/mastery/model';
import {
  emptySnapshot,
  replayEvents,
  type CloudEvent,
} from '../../src/features/progress/cloudModel';

test('sign in, save private profile, separate guest progress and sign out', async ({ page }) => {
  test.skip(
    process.env.PLAYWRIGHT_AUTH_MOCK !== '1',
    'Requires a build configured with the mock Supabase URL and publishable key.',
  );
  let userId = 'b25d8507-77c4-422d-8ddc-b73cc9012f8b';
  const now = Math.floor(Date.now() / 1000);
  let user = {
    id: userId,
    aud: 'authenticated',
    role: 'authenticated',
    email: 'test@example.com',
    app_metadata: { provider: 'email' },
    user_metadata: {},
    created_at: new Date().toISOString(),
  };
  const b64 = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const makeToken = () =>
    `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: userId, aud: 'authenticated', role: 'authenticated', exp: now + 3600, iat: now, session_id: userId })}.test-signature`;
  const generatedName = 'Curious Otter';
  let profile = {
    profile_slug: 'curious-otter-123456abcdef',
    generated_display_name: generatedName,
    display_name: generatedName,
    bio: '',
  };
  let writes = 0;
  let ownerReads = 0;
  let accountReads = 0;
  let publicReads = 0;
  let settings = {
    isPublic: false,
    shareStats: false,
    featured: [null, null, null, null] as (string | null)[],
  };
  const publicFields = () => ({
    slug: profile.profile_slug,
    displayName: profile.display_name,
    bio: profile.bio,
    featured: settings.featured,
  });
  const stats = () => ({
    totalTopics: 19,
    completedTopics: 0,
    flashcardRounds: 0,
    quizzesCompleted: 1,
    badgesEarned: cloud.badges.filter((badge) => badge.earnedAt).length,
  });
  const myProfile = () => ({
    ...publicFields(),
    ...settings,
    stats: stats(),
    earnedBadgeIds: cloud.badges.filter((badge) => badge.earnedAt).map((badge) => badge.id),
  });
  const initialBadges: BadgeProgress[] = badgeCatalog.map((badge) => ({
    id: badge.id,
    current: 0,
    target:
      badge.id === 'perfect-score'
        ? 100
        : badge.id === 'dedicated-learner'
          ? 10
          : badge.id === 'consistency'
            ? 7
            : ['curious-mind', 'gradtodev-scholar'].includes(badge.id)
              ? 19
              : badge.id === 'subject-specialist'
                ? 3
                : 1,
    contextId: badge.id === 'subject-specialist' ? 'apis' : null,
    earnedAt: null,
  }));
  let cloud = { ...emptySnapshot, badges: initialBadges };
  let failSync = false;
  const received = new Set<string>();
  const quizEvents: CloudEvent[] = [];
  await page.route('https://example.supabase.co/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const headers = {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS',
      'access-control-allow-headers': '*',
      'content-type': 'application/json',
    };
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (url.pathname === '/auth/v1/token')
      return route.fulfill({
        headers,
        body: JSON.stringify({
          access_token: makeToken(),
          token_type: 'bearer',
          expires_in: 3600,
          expires_at: now + 3600,
          refresh_token: 'mock-refresh',
          user,
        }),
      });
    if (url.pathname === '/auth/v1/user')
      return route.fulfill({ headers, body: JSON.stringify(user) });
    if (url.pathname === '/auth/v1/logout') return route.fulfill({ status: 204, headers });
    if (url.pathname === '/rest/v1/rpc/sync_study_progress') {
      if (failSync)
        return route.fulfill({
          status: 400,
          headers,
          body: JSON.stringify({ message: 'Simulated sync failure' }),
        });
      const { events, expected_owner } = request.postDataJSON();
      expect(expected_owner).toBe(userId);
      const batch = (events as CloudEvent[]).filter((event) => !received.has(event.id));
      batch.forEach((event) => received.add(event.id));
      quizEvents.push(
        ...batch.filter(
          (event) => event.type === 'answer-question' || event.type === 'complete-quiz',
        ),
      );
      cloud = {
        ...cloud,
        progress: batch.reduce(
          (progress, event) =>
            event.type === 'import-coverage'
              ? replayEvents(progress, [event])
              : guestProgressReducer(progress, { ...event, day: utcDay(new Date(event.queuedAt)) }),
          cloud.progress,
        ),
      };
      // Mock a server-confirmed quiz award; the SQL suite tests the real eligibility rules.
      if (batch.some((event) => event.type === 'complete-quiz')) {
        cloud.badges = cloud.badges.map((badge) =>
          badge.id === 'quiz-champion' && !badge.earnedAt
            ? { ...badge, current: 1, earnedAt: new Date().toISOString() }
            : badge,
        );
      }
      return route.fulfill({ headers, body: JSON.stringify(cloud) });
    }
    if (url.pathname === '/rest/v1/rpc/get_my_profile') {
      ownerReads += 1;
      expect(request.postDataJSON().expected_owner).toBe(userId);
      return route.fulfill({ headers, body: JSON.stringify(myProfile()) });
    }
    if (url.pathname === '/rest/v1/rpc/save_profile_settings') {
      const { expected_owner, public_enabled, share_stats, featured } = request.postDataJSON();
      expect(expected_owner).toBe(userId);
      settings = { isPublic: public_enabled, shareStats: share_stats, featured };
      return route.fulfill({ headers, body: JSON.stringify(myProfile()) });
    }
    if (url.pathname === '/rest/v1/rpc/get_public_profile') {
      publicReads += 1;
      const { slug } = request.postDataJSON();
      const visible = settings.isPublic && slug === profile.profile_slug;
      return route.fulfill({
        headers,
        body: JSON.stringify(
          visible
            ? {
                ...publicFields(),
                stats: settings.shareStats ? stats() : null,
              }
            : null,
        ),
      });
    }
    if (url.pathname === '/rest/v1/profiles') {
      if (request.method() === 'GET') {
        accountReads += 1;
        return route.fulfill({ headers, body: JSON.stringify([profile]) });
      }
      if (request.method() === 'PATCH') {
        const values = request.postDataJSON();
        expect(Object.keys(values).sort()).toEqual(['bio', 'display_name']);
        profile = { ...profile, ...values };
        writes += 1;
        return route.fulfill({ headers, body: JSON.stringify(profile) });
      }
      if (request.method() === 'POST')
        throw new Error('Profile creation must be handled by the database trigger');
    }
    return route.fulfill({ status: 404, headers, body: '{}' });
  });

  await page.goto('./#/topic/js-core-syntax/flashcards');
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByRole('status')).toContainText('1 of 30 reviewed');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByLabel('Email address').fill('test@example.com');
  await page.getByLabel('Password', { exact: true }).fill('not-a-real-password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your profile' })).toBeVisible();
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  await expect(page.getByLabel('Username')).toHaveCount(0);
  expect(writes).toBe(0);
  expect(accountReads).toBe(1);
  expect(ownerReads).toBe(0);
  // Prefetch on intent; opening the destination shares the same query.
  await page.getByRole('link', { name: 'My profile', exact: true }).hover();
  await expect.poll(() => ownerReads).toBe(1);
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  expect(ownerReads).toBe(1);
  await page.getByRole('link', { name: 'My account' }).click();
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  expect(accountReads).toBe(1);
  await page.getByLabel('Display name (optional)').fill('Test User');
  await page.getByRole('button', { name: 'Save profile' }).click();
  await expect(page.getByRole('status')).toHaveText('Profile saved.');
  expect(profile).toMatchObject({
    profile_slug: 'curious-otter-123456abcdef',
    display_name: 'Test User',
  });
  await page.getByRole('link', { name: 'My profile', exact: true }).focus();
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Test User' })).toBeVisible();
  expect(ownerReads).toBe(1);
  await page.getByRole('link', { name: 'My account' }).click();
  await expect(page.getByLabel('Display name (optional)')).toHaveValue('Test User');
  expect(accountReads).toBe(1);
  await page.getByLabel('Display name (optional)').clear();
  await page.getByRole('button', { name: 'Save profile' }).click();
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  expect(profile.profile_slug).toBe('curious-otter-123456abcdef');

  await page.getByRole('link', { name: 'My progress' }).click();
  const topic = page
    .locator('article.progress-topic-row')
    .filter({ hasText: 'JavaScript Core Syntax' });
  await page
    .locator('.category-accordion')
    .filter({ hasText: 'Core JavaScript & TypeScript' })
    .locator('summary')
    .first()
    .click();
  await topic.locator('summary').click();
  await expect(topic).toContainText('0 of 30 cards reviewed');
  await expect(page.getByText('Your progress is saved to your account.')).toBeVisible();
  await page.getByRole('button', { name: 'Import previous coverage' }).click();
  await expect(topic).toContainText('1 of 30 cards reviewed');
  await expect(page.getByText('Your progress is saved to your account.')).toBeVisible();
  await expect(topic).toContainText('0 flashcard rounds');
  await page.getByRole('link', { name: 'Achievements', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Achievements' })).toBeVisible();
  await expect(page.locator('.achievement-card')).toHaveCount(9);
  await expect(page.locator('.achievement-card').filter({ hasText: 'Bookworm' })).toContainText(
    'Locked',
  );
  await expect(page.getByRole('progressbar', { name: 'Badges earned' })).toHaveAttribute(
    'value',
    '0',
  );
  await page.goto('./#/topic/js-core-syntax/flashcards');
  failSync = true;
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByText('Progress is waiting to sync')).toBeVisible();
  await expect(page.getByText('1 of 30 reviewed')).toBeVisible();
  failSync = false;
  await page.getByRole('button', { name: 'Retry sync' }).click();
  await expect(page.getByText('Progress is waiting to sync')).toHaveCount(0);
  // Delete the cache to simulate a different browser loading server progress.
  await page.evaluate(() => {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith('gradtodev.cloud.v1.') && key.endsWith('.snapshot'))
        localStorage.removeItem(key);
    }
  });
  await page.reload();
  await expect(page.getByText('1 of 30 reviewed')).toBeVisible();
  const beforePrefetch = ownerReads;
  await page.getByRole('link', { name: 'My profile', exact: true }).focus();
  await expect.poll(() => ownerReads).toBe(beforePrefetch + 1);
  await page.getByRole('link', { name: 'Questions', exact: true }).click();
  for (let i = 0; i < 25; i++) {
    await expect(page.locator('.question-title')).toHaveText(`Question ${i + 1}`);
    if (await page.getByRole('radio').count()) await page.getByRole('radio').first().check();
    else await page.getByRole('textbox', { name: 'Type your answer' }).fill('test answer');
    await page.getByRole('button', { name: 'Check answer' }).click();
    await page.locator('.answer-feedback button').click();
  }
  await expect(page.getByRole('heading', { name: 'Quiz complete' })).toBeVisible();
  await expect.poll(() => quizEvents.length).toBe(26);
  await expect(page.getByText('Badge unlocked!', { exact: true })).toBeVisible();
  await page
    .locator('.achievement-notice')
    .getByRole('link', { name: 'View achievements' })
    .click();
  await expect(page.getByRole('progressbar', { name: 'Badges earned' })).toHaveAttribute(
    'value',
    '1',
  );
  await expect(
    page.locator('.achievement-card').filter({ hasText: 'Quiz champion' }),
  ).toContainText('Earned');
  // A profile cached before a quiz shows the confirmed new award without a
  // second profile RPC (using the existing synchronisation response).
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await expect(page.getByLabel('Badge slot 1').locator('option')).toHaveCount(2);
  expect(ownerReads).toBe(beforePrefetch + 1);
  await page.getByRole('link', { name: 'Achievements', exact: true }).click();
  await page.reload();
  await expect(
    page.locator('.achievement-card').filter({ hasText: 'Quiz champion' }),
  ).toContainText('Earned');
  await expect(page.locator('.achievement-notice')).toHaveCount(0);
  expect(
    quizEvents
      .filter((e) => e.type === 'answer-question')
      .every((e) => typeof e.answer === 'string' && Boolean(e.sessionId)),
  ).toBe(true);
  expect(new Set(quizEvents.map((e) => ('sessionId' in e ? e.sessionId : undefined))).size).toBe(1);
  await page.getByRole('link', { name: 'My progress' }).click();
  await expect(topic).toContainText('25 of 25 questions answered');
  await expect(topic).toContainText('1 quiz');
  await expect(topic).toContainText('Latest quiz:');
  await expect(page.getByRole('heading', { name: 'Your revision plan' })).toBeVisible();
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await expect(page.getByText('Private profile', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Badge slot 1')).toBeVisible();
  await expect(page.getByLabel('Badge slot 1').locator('option')).toHaveCount(2);
  await expect(page.getByLabel('Public profile link')).toHaveCount(0);
  await page.getByLabel('Badge slot 3').selectOption('quiz-champion');
  await expect(
    page.getByLabel('Badge slot 1').locator('option[value="quiz-champion"]'),
  ).toBeDisabled();
  await page.getByLabel('Make my profile public').check();
  await page.getByRole('button', { name: 'Save profile settings' }).click();
  await expect(page.getByText('Profile settings saved.')).toBeVisible();
  const link = await page.getByLabel('Public profile link').inputValue();
  expect(link).toContain('/GradToDev/#/profile/');
  const beforePublicRead = publicReads;
  await page.goto(link);
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  expect(publicReads).toBeGreaterThan(beforePublicRead);
  await expect(page.getByText('Quiz champion', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Learning progress' })).toHaveCount(0);
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await page.getByLabel('Share my learning statistics').check();
  await page.getByRole('button', { name: 'Save profile settings' }).click();
  await expect(page.getByText('Profile settings saved.')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Badge slot 3')).toHaveValue('quiz-champion');
  await expect(page.getByLabel('Share my learning statistics')).toBeChecked();
  await page.setViewportSize({ width: 375, height: 812 });
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.getByRole('link', { name: 'My account' }).click();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: 'Sign in', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'My progress' }).click();
  await expect(topic).toContainText('1 of 30 cards reviewed');
  await page.getByRole('link', { name: 'Achievements', exact: true }).click();
  await expect(page.locator('.achievement-card-footer')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Sign in to earn badges' })).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Badges earned' })).toHaveCount(0);
  await page.goto(link);
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Learning progress' })).toBeVisible();
  await expect(page.getByText('Quiz champion', { exact: true })).toBeVisible();
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.getByRole('heading', { name: generatedName })).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() => {
        const width = document.documentElement.clientWidth;
        return [...document.querySelectorAll('body *')]
          .filter((node) => {
            const box = node.getBoundingClientRect();
            return (
              box.right > width + 1 && box.width > 0 && getComputedStyle(node).position !== 'fixed'
            );
          })
          .map((node) => ({
            tag: node.tagName,
            className: node.getAttribute('class'),
            right: node.getBoundingClientRect().right,
            width,
          }))
          .slice(0, 8);
      }),
    )
    .toEqual([]);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true);
  // Simulate the owner's revocation in another browser, then revisit.
  settings.isPublic = false;
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.getByRole('link', { name: 'Back to library' }).click();
  await expect(page.getByRole('heading', { name: 'Build your dev foundations.' })).toBeVisible();
  const beforeRevisit = publicReads;
  await page.goto(link);
  await expect(page.getByText('This profile is unavailable.', { exact: false })).toBeVisible();
  await expect(page.getByText('Quiz champion', { exact: true })).toHaveCount(0);
  expect(publicReads).toBeGreaterThan(beforeRevisit);

  // Log back in without a full reload; the old session's cache must not be reused.
  profile = { ...profile, display_name: 'Name changed elsewhere' };
  const accountReadsBeforeSignIn = accountReads;
  const ownerReadsBeforeSignIn = ownerReads;
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByLabel('Email address').fill('test@example.com');
  await page.getByLabel('Password', { exact: true }).fill('not-a-real-password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Name changed elsewhere' })).toBeVisible();
  expect(accountReads).toBe(accountReadsBeforeSignIn + 1);
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Name changed elsewhere' })).toBeVisible();
  expect(ownerReads).toBe(ownerReadsBeforeSignIn + 1);
  await expect(page.getByText('Private profile', { exact: true })).toBeVisible();

  // A second account in the same SPA receives only its own cached profile.
  await page.getByRole('link', { name: 'My account' }).click();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: 'Sign in', exact: true })).toBeVisible();
  userId = 'ed536817-9088-4f2a-8b9f-374dbcf11755';
  user = { ...user, id: userId, email: 'second@example.com' };
  profile = {
    profile_slug: 'second-user-123',
    generated_display_name: 'Second Learner',
    display_name: 'Second Learner',
    bio: '',
  };
  settings = { isPublic: false, shareStats: false, featured: [null, null, null, null] };
  cloud = { ...emptySnapshot, badges: initialBadges };
  await page.getByLabel('Email address').fill('second@example.com');
  await page.getByLabel('Password', { exact: true }).fill('not-a-real-password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Second Learner' })).toBeVisible();
  await page.getByRole('link', { name: 'My profile', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Second Learner' })).toBeVisible();
  await expect(page.getByLabel('Badge slot 1').locator('option')).toHaveCount(1);
  await expect(page.getByLabel('Badge slot 3')).toHaveValue('');
  await expect(page.getByText('Name changed elsewhere')).toHaveCount(0);
});

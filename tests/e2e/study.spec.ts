import { expect, test, type Page } from '@playwright/test';
import htmlTopic from '../../src/data/topics/html-semantics-good-practices';

async function expectNoOverflow(page: Page) {
  await expect
    .poll(() => page.evaluate(() => document.body.scrollWidth <= document.body.clientWidth + 1))
    .toBe(true);
}

test('search, category navigation and keyboard skip link', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeAttached();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page.locator('.topic-card')).toHaveCount(19);
  await page.getByRole('searchbox').fill('JavaScript Array Methods');
  await expect(page.locator('.topic-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page.locator('.topic-card')).toHaveCount(19);
  await page.getByRole('navigation', { name: 'Main navigation' }).getByText('Async & APIs').click();
  await expect(page.locator('.topic-card')).toHaveCount(3);
  await page.goBack();
  await expect(page.locator('.topic-card')).toHaveCount(19);
});

test('topic navigation and flashcard reveal', async ({ page }) => {
  await page.goto('./#/topic/js-array-methods');
  await page.getByRole('link', { name: /Review flashcards/ }).click();
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.locator('#flashcard-answer')).toBeVisible();
  await page.getByRole('button', { name: 'Next card' }).click();
  await expect(page.locator('#flashcard-answer')).toBeHidden();
  await expect(page.locator('.progress-caption')).toContainText('Card 2 of');
  await page.getByRole('link', { name: 'Questions', exact: true }).click();
  await expect(page.locator('.question-card')).toBeVisible();
  await page.getByRole('link', { name: 'Back to topic', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Choose how to study' })).toBeVisible();
});

test('320px quiz feedback, score, review and retake stay within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByText('Frontend & UI')
    .click();
  await expect(page.locator('.topic-card')).toHaveCount(4);
  await expectNoOverflow(page);
  await page.goto('./#/topic/html-semantics-good-practices/questions');
  let correct = 0;
  const total = htmlTopic.questions.length;
  for (let i = 0; i < total; i++) {
    await expect(page.locator('.question-title')).toHaveText(`Question ${i + 1}`);
    if (await page.getByRole('radio').count()) {
      await page.getByRole('radio').first().check();
    } else {
      await page.getByRole('textbox', { name: 'Type your answer' }).fill('incorrect example');
    }
    await page.getByRole('button', { name: 'Check answer' }).click();
    await expect(page.locator('.answer-feedback')).toBeVisible();
    if (await page.locator('.answer-feedback.correct').count()) correct++;
    await expectNoOverflow(page);
    await page.locator('.answer-feedback button').click();
  }
  await expect(page.getByRole('heading', { name: 'Quiz complete' })).toBeVisible();
  await expect(page.locator('.score')).toContainText(`${correct} of ${total} correct`);
  await expect(page.locator('.review-item')).toHaveCount(total);
  await expectNoOverflow(page);
  await page.getByRole('button', { name: 'Retake quiz' }).click();
  await expect(page.locator('.question-title')).toHaveText('Question 1');
});

test('guest progress survives refresh and counts a revealed card only once', async ({ page }) => {
  await page.goto('./#/topic/js-core-syntax/flashcards');
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByRole('status')).toContainText('1 of 30 reviewed');
  await page.getByRole('button', { name: 'Hide answer' }).click();
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByRole('status')).toContainText('1 of 30 reviewed');
  await page.reload();
  await expect(page.getByRole('status')).toContainText('1 of 30 reviewed');
  await page.getByRole('link', { name: 'My progress' }).click();
  await expect(page.getByRole('heading', { name: 'My progress' })).toBeVisible();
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
  await expect(topic).toContainText('1 of 30 cards reviewed');
  await expect(topic).toContainText('0 of 25 questions answered');
  await expectNoOverflow(page);
});

test('guest review plan recognises a fresh deck and retains recommendations on reload', async ({
  page,
}) => {
  await page.goto('./#/topic/js-core-syntax/flashcards');
  for (let index = 0; index < 30; index++) {
    await page.getByRole('button', { name: 'Show answer' }).click();
    if (index < 29) await page.getByRole('button', { name: 'Next card' }).click();
  }
  await expect(page.getByText('Flashcard round complete!')).toBeVisible();
  await page.getByRole('link', { name: 'My progress' }).click();
  const plan = page.getByRole('region', { name: 'Your revision plan' });
  await expect(
    plan.getByRole('link', { name: 'Take the quiz: JavaScript Core Syntax' }),
  ).toBeVisible();
  await page.reload();
  await expect(
    plan.getByRole('link', { name: 'Take the quiz: JavaScript Core Syntax' }),
  ).toBeVisible();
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
  await expect(topic).toContainText('0 / 5 stages');
  await expect(topic).toContainText('Complete a full quiz and aim for at least 80%');
  await plan.getByRole('link', { name: 'Take the quiz: JavaScript Core Syntax' }).click();
  await expect(page.locator('.question-title')).toHaveText('Question 1');
});

test('guest achievement gallery uses nine accessible cards without requiring sign-in', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('link', { name: 'Achievements', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Achievements' })).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'All achievements' }).locator('article'),
  ).toHaveCount(9);
  await expect(page.getByRole('heading', { name: 'GradToDev scholar' })).toBeVisible();
  await expect(
    page.getByText('You can still use all learning materials without an account.'),
  ).toBeVisible();
  await expect(page.locator('.achievement-card-footer')).toHaveCount(0);
  await expectNoOverflow(page);
  await page.getByRole('link', { name: 'Back to progress' }).click();
  await expect(page.getByRole('heading', { name: 'My progress' })).toBeVisible();
});

test('library disclosure, compact progress and accessible tooltips', async ({ page }) => {
  await page.goto('./');
  const toggle = page.getByRole('button', { name: 'Collapse topic categories' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('link', { name: 'Async & APIs' })).toBeHidden();
  await page.getByRole('button', { name: 'Expand topic categories' }).click();
  await expect(page.getByRole('link', { name: 'Async & APIs' })).toBeVisible();
  await page.goto('./#/topic/js-core-syntax');
  await expect(page.locator('main progress')).toHaveCount(1);
  await expect(page.locator('.mastery-segments > span')).toHaveCount(5);
  const help = page.getByRole('button', { name: 'About mastery' });
  await help.hover();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await help.focus();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await page.getByRole('link', { name: 'My progress' }).click();
  await expect(page.locator('.category-accordion[open]')).toHaveCount(0);
  const category = page
    .locator('.category-accordion')
    .filter({ hasText: 'Core JavaScript & TypeScript' });
  await category.locator('summary').first().click();
  const topic = category
    .locator('.progress-topic-row')
    .filter({ hasText: 'JavaScript Core Syntax' });
  await topic.locator('summary').click();
  await expect(topic.getByText('0 of 30 cards reviewed')).toBeVisible();
  await topic.locator('summary').click();
  await expect(topic.getByText('0 of 30 cards reviewed')).toBeHidden();
  await category.locator('summary').first().click();
  await expect(category).not.toHaveAttribute('open', '');
  await page.setViewportSize({ width: 320, height: 700 });
  await expectNoOverflow(page);
});

test.describe('touch navigation and help', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test('mastery help opens on tap and dismisses outside', async ({ page }) => {
    await page.goto('./#/topic/js-core-syntax');
    const help = page.getByRole('button', { name: 'About mastery' });
    await help.tap();
    await expect(page.getByRole('tooltip')).toBeVisible();
    await expectNoOverflow(page);
    await page.getByRole('heading', { name: 'Choose how to study' }).tap();
    await expect(page.getByRole('tooltip')).toHaveCount(0);
    await page.getByRole('button', { name: 'Open navigation' }).tap();
    const categoryLink = page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'JavaScript & TypeScript' });
    await expect(categoryLink).toBeVisible();
    await page.getByRole('button', { name: 'Collapse topic categories' }).tap();
    await expect(categoryLink).toBeHidden();
    await expectNoOverflow(page);
  });
});

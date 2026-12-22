import { expect, test, type Page } from '@playwright/test';
import htmlTopic from '../../src/data/topics/html-semantics-good-practices';

async function expectNoOverflow(page: Page) {
  expect(
    await page.evaluate(() => document.body.scrollWidth <= document.body.clientWidth + 1),
  ).toBe(true);
}

test('search, category navigation and keyboard skip link', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page.locator('.topic-card')).toHaveCount(19);
  await page.getByRole('searchbox').fill('JavaScript Array Methods');
  await expect(page.locator('.topic-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page.locator('.topic-card')).toHaveCount(19);
  await page.getByRole('navigation', { name: 'Study library' }).getByText('Async & APIs').click();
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
  await page.getByRole('navigation', { name: 'Study library' }).getByText('Frontend & UI').click();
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

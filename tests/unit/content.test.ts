import { describe, expect, it } from 'vitest';
import { topics, loadTopic } from '../../src/data/topics';
import { categories } from '../../src/data/library';
import { isAnswerCorrect } from '../../src/utils/answers';

describe('study library', () => {
  it('lists every topic in exactly one category', () => {
    const ids = topics.map((topic) => topic.id).sort();
    expect(new Set(ids).size).toBe(ids.length);
    expect(categories.flatMap((category) => category.topics).sort()).toEqual(ids);
  });

  it('does not repeat quiz prompts or reuse content IDs across topics', async () => {
    const loaded = await Promise.all(topics.map(loadTopic));
    const prompts = loaded.flatMap((topic) =>
      topic.questions.map((question) => question.prompt.trim().toLowerCase()),
    );
    const ids = loaded.flatMap((topic) =>
      [...topic.flashcards, ...topic.questions].map((item) => item.id),
    );
    expect(new Set(prompts).size).toBe(prompts.length);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(topics)('$title has valid content and counts', async (summary) => {
    const topic = await loadTopic(summary);
    expect(topic.flashcards.length).toBe(summary.flashcardCount);
    expect(topic.questions.length).toBe(summary.questionCount);
    const ids = [...topic.questions, ...topic.flashcards].map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const card of topic.flashcards) {
      expect(card.front.trim()).not.toBe('');
      expect(card.back.trim()).not.toBe('');
    }
    for (const question of topic.questions) {
      expect(question.prompt.trim()).not.toBe('');
      expect(question.explanation.trim()).not.toBe('');
      expect(isAnswerCorrect(question, question.correctAnswer)).toBe(true);
      for (const alias of question.acceptedAnswers ?? []) {
        expect(isAnswerCorrect(question, alias)).toBe(true);
      }
      if (question.options) {
        expect(new Set(question.options).size).toBe(question.options.length);
        expect(question.options.filter((option) => isAnswerCorrect(question, option))).toEqual([
          question.correctAnswer,
        ]);
      }
    }
  });
});

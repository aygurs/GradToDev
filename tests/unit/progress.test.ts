import { describe, expect, it } from 'vitest';
import {
  emptyProgress,
  getCoverage,
  isTopicComplete,
  parseProgress,
  progressReducer,
  progressStorageKey,
  STORAGE_KEY,
  type StudyProgress,
} from '../../src/features/progress/model';

const topic = {
  id: 'sample',
  title: 'Sample',
  description: '',
  flashcardCount: 2,
  questionCount: 2,
};
const review = (state: StudyProgress, cardId: string) =>
  progressReducer(state, { type: 'review-card', topicId: topic.id, cardId, cardCount: 2 });

describe('study progress', () => {
  it('counts distinct cards and records a completed round exactly once', () => {
    let state = review({}, 'a');
    expect(review(state, 'a')).toBe(state);
    expect(state.sample.flashcardRounds).toBe(0);
    state = review(state, 'b');
    expect(state.sample.flashcardRounds).toBe(1);
    expect(review(state, 'b')).toBe(state);
    expect(getCoverage(topic, state.sample).percent).toBe(50);
    state = progressReducer(state, { type: 'new-round', topicId: topic.id, cardCount: 2 });
    state = review(review(state, 'a'), 'b');
    expect(state.sample.flashcardRounds).toBe(2);
    expect(state.sample.reviewedCards).toEqual(['a', 'b']);
  });

  it('separates question coverage, full quiz attempts and best score', () => {
    let state = progressReducer(
      {},
      { type: 'answer-question', topicId: topic.id, questionId: 'q1' },
    );
    expect(
      progressReducer(state, { type: 'answer-question', topicId: topic.id, questionId: 'q1' }),
    ).toBe(state);
    expect(state.sample.quizAttempts).toBe(0);
    state = progressReducer(state, {
      type: 'answer-question',
      topicId: topic.id,
      questionId: 'q2',
    });
    state = progressReducer(state, {
      type: 'complete-quiz',
      topicId: topic.id,
      correct: 2,
      total: 2,
    });
    state = progressReducer(state, {
      type: 'complete-quiz',
      topicId: topic.id,
      correct: 1,
      total: 2,
    });
    expect(state.sample.quizAttempts).toBe(2);
    expect(state.sample.bestQuizScore).toBe(100);
    expect(isTopicComplete(state.sample)).toBe(false);
    state = review(review(state, 'a'), 'b');
    expect(isTopicComplete(state.sample)).toBe(true);
    expect(getCoverage(topic, state.sample).percent).toBe(100);
  });

  it('does not reset an unfinished round', () => {
    const state = review({}, 'a');
    expect(progressReducer(state, { type: 'new-round', topicId: topic.id, cardCount: 2 })).toBe(
      state,
    );
  });

  it('loads valid saved records and handles invalid storage', () => {
    const state = review({}, 'a');
    expect(parseProgress(JSON.stringify(state))).toEqual(state);
    expect(parseProgress('invalid')).toEqual({});
    expect(
      parseProgress(
        JSON.stringify({ sample: { ...emptyProgress, flashcardRounds: -1 }, valid: emptyProgress }),
      ),
    ).toEqual({ valid: emptyProgress });
    expect(parseProgress('{"__proto__":{}}')).toEqual({});
  });
});

it('preserves the original guest key and isolates local progress by account', () => {
  expect(progressStorageKey()).toBe(STORAGE_KEY);
  expect(progressStorageKey('user-a')).not.toBe(STORAGE_KEY);
  expect(progressStorageKey('user-a')).not.toBe(progressStorageKey('user-b'));
});

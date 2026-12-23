import { describe, expect, it } from 'vitest';
import {
  applyReview,
  emptyMastery,
  getRecommendation,
  masteryLabel,
  parseMastery,
} from '../../src/features/mastery/model';
import {
  emptyProgress,
  guestProgressReducer,
  parseProgress,
  type StudyProgress,
} from '../../src/features/progress/model';
import { replayEvents } from '../../src/features/progress/cloudModel';
import scenarios from '../fixtures/mastery-scenarios.json';

describe('spaced mastery', () => {
  for (const scenario of scenarios) {
    it(scenario.name, () => {
      let state = emptyMastery;
      for (const event of scenario.events) {
        state = applyReview(
          state,
          event.type === 'deck'
            ? { type: 'deck' }
            : { type: 'quiz', day: event.day, score: event.score! },
        );
        expect(state).toMatchObject({
          stage: event.stage,
          nextReviewOn: event.due,
          deckReady: event.ready,
        });
      }
    });
  }
  it('makes due dates inclusive and offers the right next study mode', () => {
    const state = { ...emptyMastery, stage: 5, nextReviewOn: '2026-12-22' };
    expect(masteryLabel(state, true)).toBe('Mastered');
    expect(getRecommendation(state, '2026-12-21').early).toBe(true);
    expect(getRecommendation(state, '2026-12-22')).toMatchObject({ due: true, mode: 'flashcards' });
    expect(getRecommendation({ ...state, deckReady: true }, '2026-12-23').mode).toBe('questions');
  });
  it('does not count partial sessions or old browser aggregates as new reviews', () => {
    const day = '2026-12-22';
    let progress: StudyProgress = {
      sample: { ...emptyProgress, flashcardRounds: 9, quizAttempts: 4, bestQuizScore: 100 },
    };
    const initial = guestProgressReducer(progress, {
      type: 'complete-quiz',
      topicId: 'sample',
      correct: 10,
      total: 10,
      day,
    });
    expect(initial.sample.mastery?.stage).toBe(0);
    progress = guestProgressReducer(initial, {
      type: 'review-card',
      topicId: 'sample',
      cardId: 'a',
      cardCount: 2,
      day,
    });
    expect(progress.sample).toMatchObject({ mastery: { deckReady: false } });
    const finished = guestProgressReducer(progress, {
      type: 'review-card',
      topicId: 'sample',
      cardId: 'b',
      cardCount: 2,
      day,
    });
    expect(finished.sample.mastery?.deckReady).toBe(true);
    const passed = guestProgressReducer(finished, {
      type: 'complete-quiz',
      topicId: 'sample',
      correct: 8,
      total: 10,
      day,
    });
    expect(passed.sample.mastery?.stage).toBe(1);
    expect(parseProgress(JSON.stringify(passed))).toEqual(passed);
  });
  it('does not predict mastery from pending account events or imported coverage', () => {
    const base = { sample: { ...emptyProgress, mastery: emptyMastery } };
    const result = replayEvents(base, [
      { id: 'a', queuedAt: 1, type: 'review-card', topicId: 'sample', cardId: 'a', cardCount: 1 },
      { id: 'b', queuedAt: 2, type: 'complete-quiz', topicId: 'sample', total: 1, correct: 1 },
      {
        id: 'c',
        queuedAt: 3,
        type: 'import-coverage',
        items: [{ topicId: 'sample', mode: 'questions', itemId: 'q' }],
      },
    ]);
    expect(result.sample.mastery).toEqual(emptyMastery);
  });
  it('ignores malformed mastery cache while preserving coverage', () => {
    expect(parseMastery({ ...emptyMastery, stage: 99 })).toBeUndefined();
    expect(parseMastery({ ...emptyMastery, nextReviewOn: '2026-02-30' })).toBeUndefined();
    expect(
      parseProgress(
        JSON.stringify({
          sample: { ...emptyProgress, reviewedCards: ['a'], mastery: { stage: 100 } },
        }),
      ),
    ).toEqual({ sample: { ...emptyProgress, reviewedCards: ['a'] } });
  });
});

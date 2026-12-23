import { describe, expect, it } from 'vitest';
import { emptyProgress } from '../../src/features/progress/model';
import {
  missingCoverage,
  replayEvents,
  readSnapshot,
} from '../../src/features/progress/cloudModel';

describe('cloud progress', () => {
  it('imports coverage without creating sessions, scores or rounds', () => {
    const source = {
      sample: {
        ...emptyProgress,
        reviewedCards: ['a'],
        answeredQuestions: ['q'],
        flashcardRounds: 10,
        quizAttempts: 4,
        bestQuizScore: 100,
      },
    };
    const items = missingCoverage(source, {});
    const event = { id: 'event', queuedAt: 1, type: 'import-coverage' as const, items };
    const state = replayEvents({}, [event, event]);
    expect(state.sample).toEqual({
      ...emptyProgress,
      reviewedCards: ['a'],
      answeredQuestions: ['q'],
    });
    expect(missingCoverage(source, state)).toEqual([]);
  });

  it('replays queued activity over a confirmed snapshot', () => {
    const snapshot = { sample: { ...emptyProgress, currentRound: ['a'], reviewedCards: ['a'] } };
    const result = replayEvents(snapshot, [
      {
        id: 'event',
        queuedAt: 1,
        type: 'review-card',
        topicId: 'sample',
        cardId: 'b',
        cardCount: 2,
      },
    ]);
    expect(result.sample.flashcardRounds).toBe(1);
    expect(result.sample.reviewedCards).toEqual(['a', 'b']);
  });

  it('handles missing or corrupt cache', () => {
    expect(readSnapshot('not json').studyDays).toEqual([]);
    expect(readSnapshot(null).progress).toEqual({});
  });
});

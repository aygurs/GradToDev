import type { TopicSummary } from '../../types';
import { applyReview, emptyMastery, parseMastery, type MasteryState } from '../mastery/model';

export type TopicProgress = {
  reviewedCards: string[];
  answeredQuestions: string[];
  currentRound: string[];
  flashcardRounds: number;
  quizAttempts: number;
  bestQuizScore: number | null;
  mastery?: MasteryState;
};

export type StudyProgress = Record<string, TopicProgress>;

export const emptyProgress: TopicProgress = {
  reviewedCards: [],
  answeredQuestions: [],
  currentRound: [],
  flashcardRounds: 0,
  quizAttempts: 0,
  bestQuizScore: null,
};

export type ProgressAction =
  | { type: 'review-card'; topicId: string; cardId: string; cardCount: number }
  | { type: 'new-round'; topicId: string; cardCount: number }
  | {
      type: 'answer-question';
      topicId: string;
      questionId: string;
      sessionId?: string;
      answer?: string;
    }
  | { type: 'complete-quiz'; topicId: string; correct: number; total: number; sessionId?: string };

function addUnique(items: string[], id: string) {
  return items.includes(id) ? items : [...items, id];
}

export function progressReducer(state: StudyProgress, action: ProgressAction): StudyProgress {
  const previous = state[action.topicId] ?? emptyProgress;
  let next: TopicProgress;

  switch (action.type) {
    case 'review-card': {
      if (action.cardCount <= 0 || previous.currentRound.length >= action.cardCount) return state;
      const currentRound = addUnique(previous.currentRound, action.cardId);
      if (currentRound === previous.currentRound) return state;
      next = {
        ...previous,
        reviewedCards: addUnique(previous.reviewedCards, action.cardId),
        currentRound,
        flashcardRounds:
          previous.flashcardRounds + Number(currentRound.length === action.cardCount),
      };
      break;
    }
    case 'new-round':
      if (action.cardCount <= 0 || previous.currentRound.length < action.cardCount) return state;
      next = { ...previous, currentRound: [] };
      break;
    case 'answer-question': {
      const answeredQuestions = addUnique(previous.answeredQuestions, action.questionId);
      if (answeredQuestions === previous.answeredQuestions) return state;
      next = { ...previous, answeredQuestions };
      break;
    }
    case 'complete-quiz': {
      if (action.total <= 0 || action.correct < 0 || action.correct > action.total) return state;
      const score = Math.round((action.correct / action.total) * 100);
      next = {
        ...previous,
        quizAttempts: previous.quizAttempts + 1,
        bestQuizScore: Math.max(previous.bestQuizScore ?? 0, score),
      };
      break;
    }
  }

  return { ...state, [action.topicId]: next };
}

// Guest progress has no server session history. Record only newly completed
// rounds/attempts for scheduling, without guessing dates for old coverage.
export function guestProgressReducer(
  state: StudyProgress,
  action: ProgressAction & { day: string },
): StudyProgress {
  const next = progressReducer(state, action);
  if (next === state) return state;
  const previous = state[action.topicId] ?? emptyProgress;
  const topic = next[action.topicId];
  const mastery = previous.mastery ?? emptyMastery;
  if (topic.flashcardRounds > previous.flashcardRounds) {
    return {
      ...next,
      [action.topicId]: { ...topic, mastery: applyReview(mastery, { type: 'deck' }) },
    };
  }
  if (action.type === 'complete-quiz' && topic.quizAttempts > previous.quizAttempts) {
    const score = Math.round((action.correct / action.total) * 100);
    return {
      ...next,
      [action.topicId]: {
        ...topic,
        mastery: applyReview(mastery, { type: 'quiz', score, day: action.day }),
      },
    };
  }
  return next;
}

export function getCoverage(topic: TopicSummary, progress: TopicProgress) {
  const reviewed = Math.min(progress.reviewedCards.length, topic.flashcardCount);
  const answered = Math.min(progress.answeredQuestions.length, topic.questionCount);
  const total = topic.flashcardCount + topic.questionCount;
  return {
    reviewed,
    answered,
    total,
    percent: total ? Math.round(((reviewed + answered) / total) * 100) : 0,
  };
}

export function isTopicComplete(progress: TopicProgress) {
  return progress.flashcardRounds > 0 && progress.quizAttempts > 0;
}

export const STORAGE_KEY = 'gradtodev.progress.v1';

export function progressStorageKey(owner?: string) {
  return owner ? `${STORAGE_KEY}.account.${owner}` : STORAGE_KEY;
}

export function parseProgress(raw: string | null): StudyProgress {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const validEntries = Object.entries(value).filter(([key, entry]) => {
      if (!/^[a-z0-9-]+$/.test(key) || ['constructor', 'prototype', '__proto__'].includes(key))
        return false;
      if (!entry || typeof entry !== 'object') return false;
      const arrays = [entry.reviewedCards, entry.answeredQuestions, entry.currentRound];
      const counts = [entry.flashcardRounds, entry.quizAttempts];
      return (
        arrays.every(
          (list) =>
            Array.isArray(list) &&
            list.every((id) => typeof id === 'string') &&
            new Set(list).size === list.length,
        ) &&
        counts.every((count) => Number.isSafeInteger(count) && count >= 0) &&
        (entry.bestQuizScore === null ||
          (Number.isInteger(entry.bestQuizScore) &&
            entry.bestQuizScore >= 0 &&
            entry.bestQuizScore <= 100))
      );
    });
    return Object.fromEntries(
      validEntries.map(([key, entry]) => {
        const mastery = parseMastery(entry.mastery);
        const progress = { ...entry };
        if (mastery) progress.mastery = mastery;
        else delete progress.mastery;
        return [key, progress];
      }),
    );
  } catch {
    return {};
  }
}

// The same policy is implemented in the mastery SQL migration for signed-in
// learners. Keep these rules and the shared regression scenarios in sync.
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30] as const;
export const PASS_SCORE = 80;
export const MAX_STAGE = REVIEW_INTERVALS.length;

export type MasteryState = {
  stage: number;
  nextReviewOn: string | null;
  lastQuizScore: number | null;
  deckReady: boolean;
  lastSetbackOn: string | null;
};

export const emptyMastery: MasteryState = {
  stage: 0,
  nextReviewOn: null,
  lastQuizScore: null,
  deckReady: false,
  lastSetbackOn: null,
};

export function utcDay(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function addDays(day: string, days: number) {
  const date = new Date(day + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return utcDay(date);
}

type ReviewEvent = { type: 'deck' } | { type: 'quiz'; score: number; day: string };

// Used only for guest study. The server computes account mastery from actual
// completed study records; it never trusts this client-side state.
export function applyReview(state: MasteryState, event: ReviewEvent): MasteryState {
  if (event.type === 'deck') return { ...state, deckReady: true };
  const { score, day } = event;
  const next = { ...state, lastQuizScore: score };
  if (score < PASS_SCORE) {
    return {
      ...next,
      stage: state.lastSetbackOn === day ? state.stage : Math.max(0, state.stage - 1),
      nextReviewOn: addDays(day, 1),
      deckReady: false,
      lastSetbackOn: day,
    };
  }
  if (!state.deckReady || (state.nextReviewOn && day < state.nextReviewOn)) return next;
  const stage = Math.min(MAX_STAGE, state.stage + 1);
  return {
    ...next,
    stage,
    nextReviewOn: addDays(day, REVIEW_INTERVALS[stage - 1]),
    deckReady: false,
  };
}

function isDay(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value + 'T00:00:00Z')) &&
    utcDay(new Date(value + 'T00:00:00Z')) === value
  );
}

export function parseMastery(value: unknown): MasteryState | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const state = value as MasteryState;
  if (
    !Number.isInteger(state.stage) ||
    state.stage < 0 ||
    state.stage > MAX_STAGE ||
    typeof state.deckReady !== 'boolean' ||
    (state.nextReviewOn !== null && !isDay(state.nextReviewOn)) ||
    (state.lastSetbackOn !== null && !isDay(state.lastSetbackOn)) ||
    (state.lastQuizScore !== null &&
      (!Number.isInteger(state.lastQuizScore) ||
        state.lastQuizScore < 0 ||
        state.lastQuizScore > 100))
  )
    return undefined;
  return {
    stage: state.stage,
    nextReviewOn: state.nextReviewOn,
    lastQuizScore: state.lastQuizScore,
    deckReady: state.deckReady,
    lastSetbackOn: state.lastSetbackOn,
  };
}

export function masteryLabel(state: MasteryState, started: boolean) {
  if (state.stage === MAX_STAGE) return 'Mastered';
  if (state.stage >= 3) return 'Confident';
  if (state.stage >= 1) return 'Reviewing';
  return started ? 'Learning' : 'Not started';
}

export function formatReviewDay(day: string) {
  return new Date(day + 'T00:00:00Z').toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function getRecommendation(state: MasteryState, today: string) {
  const due = state.nextReviewOn !== null && state.nextReviewOn <= today;
  const early = state.nextReviewOn !== null && state.nextReviewOn > today;
  const needsReview = state.lastQuizScore !== null && state.lastQuizScore < PASS_SCORE;
  const mode = state.deckReady ? ('questions' as const) : ('flashcards' as const);
  const action = state.deckReady ? 'Take the quiz' : 'Review flashcards';
  const timing = needsReview
    ? 'Needs practice'
    : due
      ? 'Review due'
      : early
        ? 'Scheduled'
        : 'Ready to study';
  const instruction = state.deckReady
    ? 'Complete a full quiz and aim for at least 80%.'
    : 'Complete a fresh flashcard round, then take the quiz.';
  return { due, early, needsReview, mode, action, timing, instruction };
}

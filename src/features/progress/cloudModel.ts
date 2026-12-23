import { parseBadges, type BadgeProgress } from '../achievements/model';
import {
  parseProgress,
  progressReducer,
  emptyProgress,
  type StudyProgress,
  type ProgressAction,
} from './model';

export type CoverageItem = { topicId: string; mode: 'flashcards' | 'questions'; itemId: string };
type ImportAction = { type: 'import-coverage'; items: CoverageItem[] };
export type CloudEvent = (ProgressAction | ImportAction) & { id: string; queuedAt: number };
export type RecentSession = {
  id: string;
  topicId: string;
  mode: 'flashcards' | 'questions';
  completedAt: string;
  score: number | null;
};
export type CloudSnapshot = {
  progress: StudyProgress;
  studyDays: string[];
  recentSessions: RecentSession[];
  correctAnswers: number;
  incorrectAnswers: number;
  badges?: BadgeProgress[];
};

export const emptySnapshot: CloudSnapshot = {
  progress: {},
  studyDays: [],
  recentSessions: [],
  correctAnswers: 0,
  incorrectAnswers: 0,
};

export function coverageItems(progress: StudyProgress): CoverageItem[] {
  return Object.entries(progress).flatMap(([topicId, value]) => [
    ...value.reviewedCards.map((itemId) => ({ topicId, itemId, mode: 'flashcards' as const })),
    ...value.answeredQuestions.map((itemId) => ({ topicId, itemId, mode: 'questions' as const })),
  ]);
}

export function missingCoverage(source: StudyProgress, target: StudyProgress) {
  return coverageItems(source).filter(
    ({ topicId, mode, itemId }) =>
      !(target[topicId] ?? emptyProgress)[
        mode === 'flashcards' ? 'reviewedCards' : 'answeredQuestions'
      ].includes(itemId),
  );
}

export function replayEvents(progress: StudyProgress, events: CloudEvent[]) {
  return events.reduce((state, event) => {
    if (event.type !== 'import-coverage') return progressReducer(state, event);
    const next = { ...state };
    for (const { topicId, mode, itemId } of event.items) {
      const topic = next[topicId] ?? emptyProgress;
      const field = mode === 'flashcards' ? 'reviewedCards' : 'answeredQuestions';
      if (!topic[field].includes(itemId))
        next[topicId] = { ...topic, [field]: [...topic[field], itemId] };
    }
    return next;
  }, progress);
}

export function readSnapshot(raw: string | null): CloudSnapshot {
  try {
    const parsed = JSON.parse(raw ?? 'null');
    if (!parsed || !Array.isArray(parsed.studyDays)) return emptySnapshot;
    return {
      progress: parseProgress(JSON.stringify(parsed.progress)),
      studyDays: parsed.studyDays.filter(
        (day: unknown) => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day),
      ),
      recentSessions: Array.isArray(parsed.recentSessions)
        ? parsed.recentSessions.filter(
            (s: RecentSession) =>
              s &&
              typeof s.id === 'string' &&
              typeof s.topicId === 'string' &&
              (s.mode === 'flashcards' || s.mode === 'questions') &&
              Number.isFinite(Date.parse(s.completedAt)),
          )
        : [],
      correctAnswers: Number.isSafeInteger(parsed.correctAnswers)
        ? Math.max(0, parsed.correctAnswers)
        : 0,
      badges: parseBadges(parsed.badges),
      incorrectAnswers: Number.isSafeInteger(parsed.incorrectAnswers)
        ? Math.max(0, parsed.incorrectAnswers)
        : 0,
    };
  } catch {
    return emptySnapshot;
  }
}

import type { Question } from '../types';

function normaliseAnswer(answer: string, caseInsensitive = false): string {
  const trimmed = answer
    .trim()
    .replace(/^`([^`]+)`$/, '$1')
    .trim();
  return caseInsensitive ? trimmed.toLowerCase().replace(/\s+/g, ' ') : trimmed;
}

export function isAnswerCorrect(question: Question, selectedAnswer: string): boolean {
  if (question.options?.length) {
    return selectedAnswer === question.correctAnswer;
  }

  const allowedAnswers = [question.correctAnswer, ...(question.acceptedAnswers ?? [])];
  const selected = normaliseAnswer(selectedAnswer, question.caseInsensitive);
  return allowedAnswers.some(
    (answer) => normaliseAnswer(answer, question.caseInsensitive) === selected,
  );
}

import { describe, expect, it } from 'vitest';
import { isAnswerCorrect } from '../../src/utils/answers';
import type { Question } from '../../src/types';

const question: Question = {
  id: 'test',
  prompt: 'Identify the operator.',
  correctAnswer: '?.',
  acceptedAnswers: ['optional chaining'],
  explanation: 'Safe property access.',
};

describe('answer grading', () => {
  it('accepts the canonical answer even if aliases are provided', () => {
    expect(isAnswerCorrect(question, '?.')).toBe(true);
    expect(isAnswerCorrect(question, 'optional chaining')).toBe(true);
  });

  it('preserves syntax and case for code', () => {
    expect(isAnswerCorrect(question, '?')).toBe(false);
    const method = {
      ...question,
      correctAnswer: 'Object.fromEntries',
      acceptedAnswers: ['Object.fromEntries()'],
    };
    expect(isAnswerCorrect(method, 'ObjectfromEntries')).toBe(false);
    expect(isAnswerCorrect(method, 'object.fromEntries')).toBe(false);
    expect(isAnswerCorrect(method, 'Object.fromEntries()')).toBe(true);
    expect(isAnswerCorrect(method, '  `Object.fromEntries`  ')).toBe(true);
  });

  it('supports case-insensitive conceptual answers when explicitly enabled', () => {
    expect(
      isAnswerCorrect(
        { ...question, correctAnswer: 'race condition', caseInsensitive: true },
        'RACE  CONDITION',
      ),
    ).toBe(true);
  });

  it('compares choice answers exactly, regardless of typed aliases', () => {
    const choice = { ...question, options: ['?.', '?'] };
    expect(isAnswerCorrect(choice, '?')).toBe(false);
    expect(isAnswerCorrect(choice, 'optional chaining')).toBe(false);
    expect(isAnswerCorrect(choice, '?.')).toBe(true);
  });
});

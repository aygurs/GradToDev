import { useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import type { QuizResult } from '../types';
import { FormattedText } from './FormattedText';
import { MasteryProgress } from '../features/mastery/MasteryProgress';
import { topicHref } from '../utils/navigation';

export function ResultsSummary({
  results,
  topicTitle,
  topicId,
  onRetakeQuiz,
}: {
  results: QuizResult[];
  topicTitle: string;
  topicId: string;
  onRetakeQuiz: () => void;
}) {
  const correct = results.filter((result) => result.isCorrect).length;
  const percentage = results.length ? Math.round((correct / results.length) * 100) : 0;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <section className="results-summary">
      <div className="results-overview panel">
        <div>
          <h2 ref={heading} tabIndex={-1}>
            Quiz complete
          </h2>
          <p className="muted">{topicTitle}</p>
          <p>
            {percentage === 100
              ? 'Perfect score! Keep up the great work.'
              : 'Review your answers below to reinforce your understanding.'}
          </p>
          <div className="results-actions">
            <button className="button button-primary" onClick={onRetakeQuiz}>
              <RotateCcw aria-hidden="true" />
              Retake quiz
            </button>
            <a className="button button-secondary" href={topicHref(topicId, 'flashcards')}>
              Review flashcards
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="score">
          <strong>{percentage}%</strong>
          <span>
            {correct} of {results.length} correct
          </span>
        </div>
      </div>
      <div className="panel">
        <MasteryProgress topicId={topicId} topicTitle={topicTitle} detailed showSyncMessage />
      </div>
      <h2 className="section-heading">Question review</h2>
      <ol className="review-list">
        {results.map((result, index) => (
          <li key={result.questionId} className="review-item panel">
            <div className={`review-status ${result.isCorrect ? 'correct' : 'incorrect'}`}>
              {result.isCorrect ? (
                <CheckCircle2 aria-hidden="true" />
              ) : (
                <XCircle aria-hidden="true" />
              )}{' '}
              Question {index + 1} · {result.isCorrect ? 'Correct' : 'Incorrect'}
            </div>
            <FormattedText text={result.prompt} className="review-question" />
            <p>
              Your answer: <strong>{result.selectedAnswer}</strong>
            </p>
            {!result.isCorrect && (
              <p>
                Correct answer: <strong>{result.correctAnswer}</strong>
              </p>
            )}
            <FormattedText text={result.explanation} className="review-explanation" />
          </li>
        ))}
      </ol>
    </section>
  );
}

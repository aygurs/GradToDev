import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import type { Question } from '../types';
import { isAnswerCorrect } from '../utils/answers';
import { FormattedText, renderInlineCode } from './FormattedText';
import { Progress } from './StudyUI';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onSubmitAnswer: (answer: string) => void;
  onCheckAnswer: (answer: string) => void;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onSubmitAnswer,
  onCheckAnswer,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const hasOptions = Boolean(question.options?.length);
  const isCorrect = isAnswerCorrect(question, selectedAnswer);

  useEffect(() => {
    promptRef.current?.focus({ preventScroll: questionNumber === 1 });
  }, [questionNumber]);
  useEffect(() => {
    if (submitted) feedbackRef.current?.focus();
  }, [submitted]);

  return (
    <section className="question-card" aria-label="Practice questions">
      <Progress current={questionNumber} total={totalQuestions} label="Question" />
      <form
        className="question-content panel"
        onSubmit={(event) => {
          event.preventDefault();
          if (!submitted && selectedAnswer.trim()) {
            setSubmitted(true);
            onCheckAnswer(selectedAnswer);
          }
        }}
      >
        <h2 ref={promptRef} tabIndex={-1} className="question-title">
          Question {questionNumber}
        </h2>
        <div id="question-prompt">
          <FormattedText text={question.prompt} className="question-prompt" />
        </div>
        {hasOptions ? (
          <fieldset className="options-group" aria-describedby="question-prompt">
            <legend className="sr-only">Select your answer</legend>
            {question.options!.map((option, index) => {
              const correct = submitted && isAnswerCorrect(question, option);
              const incorrect = submitted && selectedAnswer === option && !isCorrect;
              return (
                <label
                  key={index}
                  className={`option-label ${selectedAnswer === option ? 'selected' : ''} ${correct ? 'correct' : ''} ${incorrect ? 'incorrect' : ''}`}
                >
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={selectedAnswer === option}
                    disabled={submitted}
                    onChange={(event) => setSelectedAnswer(event.target.value)}
                  />
                  <span className="option-text">{renderInlineCode(option)}</span>
                  {correct && (
                    <span className="answer-status">
                      <CheckCircle2 aria-hidden="true" />
                      Correct answer
                    </span>
                  )}
                  {incorrect && (
                    <span className="answer-status">
                      <XCircle aria-hidden="true" />
                      Your answer
                    </span>
                  )}
                </label>
              );
            })}
          </fieldset>
        ) : (
          <div className="typed-answer-group">
            <label htmlFor={`answer-${question.id}`}>Type your answer</label>
            <input
              id={`answer-${question.id}`}
              value={selectedAnswer}
              onChange={(event) => setSelectedAnswer(event.target.value)}
              disabled={submitted}
              aria-describedby="question-prompt"
              autoComplete="off"
              spellCheck={false}
              maxLength={2000}
            />
          </div>
        )}
        {!submitted && (
          <div className="study-actions">
            <button
              className="button button-primary"
              type="submit"
              disabled={!selectedAnswer.trim()}
            >
              Check answer
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
        {submitted && (
          <div
            ref={feedbackRef}
            tabIndex={-1}
            className={`answer-feedback ${isCorrect ? 'correct' : 'incorrect'}`}
          >
            <h3>
              {isCorrect ? <CheckCircle2 aria-hidden="true" /> : <XCircle aria-hidden="true" />}
              {isCorrect ? 'Correct!' : 'Not quite'}
            </h3>
            {!isCorrect && !hasOptions && (
              <p>
                Expected answer: <strong>{question.correctAnswer}</strong>
              </p>
            )}
            <FormattedText text={question.explanation} className="explanation-text" />
            <button
              type="button"
              className="button button-primary"
              onClick={() => onSubmitAnswer(selectedAnswer)}
            >
              {questionNumber === totalQuestions ? 'See results' : 'Next question'}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </form>
    </section>
  );
}

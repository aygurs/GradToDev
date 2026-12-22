import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react';
import type { Flashcard } from '../types';
import { FormattedText } from './FormattedText';
import { Progress } from './StudyUI';

interface FlashcardViewerProps {
  flashcards: Flashcard[];
  currentIndex: number;
  onNext: () => void;
  onPrevious: () => void;
}

export function FlashcardViewer({
  flashcards,
  currentIndex,
  onNext,
  onPrevious,
}: FlashcardViewerProps) {
  const [revealed, setRevealed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const answerHeading = useRef<HTMLHeadingElement>(null);
  const previousIndex = useRef(currentIndex);
  const card = flashcards[currentIndex];
  const first = currentIndex === 0;
  const last = currentIndex === flashcards.length - 1;

  useEffect(() => {
    if (previousIndex.current !== currentIndex) {
      heading.current?.focus();
      previousIndex.current = currentIndex;
    }
  }, [currentIndex]);

  useEffect(() => {
    if (revealed) answerHeading.current?.focus();
  }, [revealed]);

  if (!card) return <p>No flashcards are available for this topic yet.</p>;

  const move = (callback: () => void) => {
    setRevealed(false);
    callback();
  };

  return (
    <section className="flashcard-viewer" aria-label="Flashcard practice">
      <Progress current={currentIndex + 1} total={flashcards.length} label="Card" />
      <article className="flashcard panel">
        <p className="section-label">Question</p>
        <h2 ref={heading} tabIndex={-1} className="flashcard-prompt">
          {card.front}
        </h2>
        <div id="flashcard-answer" hidden={!revealed} className="flashcard-answer">
          <h3 ref={answerHeading} tabIndex={-1}>
            Answer
          </h3>
          <FormattedText text={card.back} />
          {card.example && (
            <div className="example-block">
              <p className="example-block-label">Example</p>
              <pre className="code-snippet" tabIndex={0} data-lenis-prevent>
                <code>{card.example}</code>
              </pre>
            </div>
          )}
        </div>
        {!revealed && (
          <p className="muted flashcard-hint">
            Think through your answer, then reveal it to check your understanding.
          </p>
        )}
        <button
          className="button button-secondary reveal-button"
          aria-expanded={revealed}
          aria-controls="flashcard-answer"
          onClick={() => setRevealed((value) => !value)}
        >
          {revealed ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          {revealed ? 'Hide answer' : 'Show answer'}
        </button>
      </article>
      <div className="study-actions">
        <button
          className="button button-secondary"
          disabled={first}
          onClick={() => move(onPrevious)}
        >
          <ArrowLeft aria-hidden="true" />
          Previous
        </button>
        <button className="button button-primary" disabled={last} onClick={() => move(onNext)}>
          Next card
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

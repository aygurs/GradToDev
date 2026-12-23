import { useProgress } from '../features/progress/ProgressProvider';
import { useState } from 'react';
import type { Topic } from '../types';
import { FlashcardViewer } from '../components/FlashcardViewer';

export function FlashcardsPage({ topic }: { topic: Topic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { topicProgress, dispatch } = useProgress(topic.id);
  const complete =
    topic.flashcards.length > 0 && topicProgress.currentRound.length >= topic.flashcards.length;
  const [roundKey, setRoundKey] = useState(0);
  return (
    <>
      <FlashcardViewer
        key={roundKey}
        reviewedCount={topicProgress.currentRound.length}
        roundComplete={complete}
        onRestart={() => {
          dispatch({ type: 'new-round', topicId: topic.id, cardCount: topic.flashcards.length });
          setCurrentIndex(0);
          setRoundKey((key) => key + 1);
        }}
        onReveal={(cardId) =>
          dispatch({
            type: 'review-card',
            topicId: topic.id,
            cardId,
            cardCount: topic.flashcards.length,
          })
        }
        flashcards={topic.flashcards}
        currentIndex={currentIndex}
        onNext={() => setCurrentIndex((index) => Math.min(index + 1, topic.flashcards.length - 1))}
        onPrevious={() => setCurrentIndex((index) => Math.max(index - 1, 0))}
      />
    </>
  );
}

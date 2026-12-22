import { useState } from 'react';
import type { Topic } from '../types';
import { FlashcardViewer } from '../components/FlashcardViewer';

export function FlashcardsPage({ topic }: { topic: Topic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  return (
    <FlashcardViewer
      flashcards={topic.flashcards}
      currentIndex={currentIndex}
      onNext={() => setCurrentIndex((index) => Math.min(index + 1, topic.flashcards.length - 1))}
      onPrevious={() => setCurrentIndex((index) => Math.max(index - 1, 0))}
    />
  );
}

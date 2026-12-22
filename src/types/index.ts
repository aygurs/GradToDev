// Topic and learning materials
export type Flashcard = {
  id: string;
  front: string;
  back: string;
  example?: string;
};

export type QuestionType = 'multiple-choice' | 'true-false' | 'scenario' | 'type-answer';

export type Question = {
  id: string;
  type?: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  caseInsensitive?: boolean;
  explanation: string;
};

export type TopicSummary = {
  id: string;
  title: string;
  description: string;
  flashcardCount: number;
  questionCount: number;
};

export type TopicContent = {
  flashcards: Flashcard[];
  questions: Question[];
};

export type Topic = TopicSummary & TopicContent;
export type StudyMode = 'flashcards' | 'questions';

// Quiz progress and results
export type QuizResult = {
  questionId: string;
  prompt: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
};

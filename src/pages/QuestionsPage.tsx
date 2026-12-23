import { useProgress } from '../features/progress/ProgressProvider';
import { useState } from 'react';
import type { Topic, QuizResult } from '../types';
import { QuestionCard } from '../components/QuestionCard';
import { isAnswerCorrect } from '../utils/answers';
import { ResultsSummary } from '../components/ResultsSummary';

interface QuestionsPageProps {
  topic: Topic;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

const shuffleQuestionOptions = (questions: Topic['questions']) =>
  shuffleArray(questions).map((question) => ({
    ...question,
    options: question.options ? shuffleArray(question.options) : question.options,
  }));

export function QuestionsPage({ topic }: QuestionsPageProps) {
  const { dispatch } = useProgress(topic.id);
  const [sessionId, setSessionId] = useState(() => crypto.randomUUID());
  const [shuffledQuestions, setShuffledQuestions] = useState(() =>
    shuffleQuestionOptions(topic.questions),
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === shuffledQuestions.length - 1;

  const handleSubmitAnswer = (selectedAnswer: string) => {
    const isCorrect = isAnswerCorrect(currentQuestion, selectedAnswer);

    const result: QuizResult = {
      questionId: currentQuestion.id,
      prompt: currentQuestion.prompt,
      selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
      explanation: currentQuestion.explanation,
    };

    const updatedResults = [...quizResults, result];
    setQuizResults(updatedResults);

    if (isLastQuestion) {
      dispatch({
        type: 'complete-quiz',
        sessionId,
        topicId: topic.id,
        correct: updatedResults.filter((answer) => answer.isCorrect).length,
        total: shuffledQuestions.length,
      });
      setQuizComplete(true);
    } else {
      setCurrentQuestionIndex((previousIndex) => previousIndex + 1);
    }
  };

  const handleRetakeQuiz = () => {
    setSessionId(crypto.randomUUID());
    setShuffledQuestions(shuffleQuestionOptions(topic.questions));
    setCurrentQuestionIndex(0);
    setQuizResults([]);
    setQuizComplete(false);
  };

  return quizComplete ? (
    <ResultsSummary
      results={quizResults}
      topicTitle={topic.title}
      onRetakeQuiz={handleRetakeQuiz}
      topicId={topic.id}
    />
  ) : currentQuestion ? (
    <QuestionCard
      key={currentQuestion.id}
      question={currentQuestion}
      questionNumber={currentQuestionIndex + 1}
      totalQuestions={shuffledQuestions.length}
      onCheckAnswer={(answer) =>
        dispatch({
          type: 'answer-question',
          topicId: topic.id,
          questionId: currentQuestion.id,
          sessionId,
          answer,
        })
      }
      onSubmitAnswer={handleSubmitAnswer}
    />
  ) : (
    <p>No practice questions are available for this topic yet.</p>
  );
}

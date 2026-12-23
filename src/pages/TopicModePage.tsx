import { TopicProgress } from '../features/progress/TopicProgress';
import type { TopicSummary } from '../types';
import { TopicHeader } from '../components/StudyUI';
import { ModeSelector } from '../components/ModeSelector';

export function TopicModePage({ topic }: { topic: TopicSummary }) {
  return (
    <div className="page study-page topic-overview-page">
      <TopicHeader topic={topic} />
      <TopicProgress topic={topic} variant="overview" />
      <ModeSelector topic={topic} />
    </div>
  );
}

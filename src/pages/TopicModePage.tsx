import type { TopicSummary } from '../types';
import { TopicHeader } from '../components/StudyUI';
import { ModeSelector } from '../components/ModeSelector';

export function TopicModePage({ topic }: { topic: TopicSummary }) {
  return (
    <div className="page study-page">
      <TopicHeader topic={topic} />
      <ModeSelector topic={topic} />
    </div>
  );
}

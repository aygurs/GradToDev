import { useEffect, useState } from 'react';
import { loadTopic } from '../data/topics';
import type { StudyMode, Topic, TopicSummary } from '../types';
import { TopicHeader } from '../components/StudyUI';
import { FlashcardsPage } from './FlashcardsPage';
import { QuestionsPage } from './QuestionsPage';

export function TopicStudyPage({ topic, mode }: { topic: TopicSummary; mode: StudyMode }) {
  const [content, setContent] = useState<Topic>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    loadTopic(topic).then(
      (result) => {
        if (active) setContent(result);
      },
      () => {
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [topic]);

  return (
    <div className="page study-page">
      <TopicHeader topic={topic} mode={mode} />
      <div className="study-body">
        {failed ? (
          <div className="panel" role="alert">
            <p>Study materials could not load. Please reload the page to try again.</p>
            <button className="button button-secondary" onClick={() => window.location.reload()}>
              Reload page
            </button>
          </div>
        ) : !content ? (
          <p role="status" className="muted">
            Loading study materials…
          </p>
        ) : mode === 'flashcards' ? (
          <FlashcardsPage topic={content} />
        ) : (
          <QuestionsPage topic={content} />
        )}
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { topics } from './data/topics';
import { categories, getCategory } from './data/library';
import { Sidebar } from './components/Sidebar';
import { TopicSelectPage } from './pages/TopicSelectPage';
import { TopicModePage } from './pages/TopicModePage';
import { TopicStudyPage } from './pages/TopicStudyPage';
import { usePageFocus, useSmoothScroll } from './hooks/useMotion';

function App() {
  const [route, setRoute] = useState(() => window.location.hash || '#/');
  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [, section, id, mode] = route.replace(/^#/, '').split('/');
  const topic = section === 'topic' ? topics.find((item) => item.id === id) : undefined;
  const category =
    section === 'category'
      ? categories.find((item) => item.id === id)
      : topic
        ? getCategory(topic.id)
        : undefined;
  const main = useRef<HTMLElement>(null);
  useSmoothScroll(route);
  usePageFocus(route, main);

  useEffect(() => {
    document.title = topic
      ? `${topic.title} | GradToDev`
      : category
        ? `${category.title} | GradToDev`
        : 'GradToDev - Your study library';
  }, [topic, category]);

  return (
    <div className="app">
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
          main.current?.scrollIntoView({ block: 'start' });
        }}
      >
        Skip to content
      </a>
      <Sidebar activeCategory={category?.id} isLibrary={!topic} routeKey={route} />
      <main id="main-content" tabIndex={-1} ref={main} className="main-content">
        {!topic ? (
          <TopicSelectPage key={category?.id ?? 'all'} topics={topics} categoryId={category?.id} />
        ) : mode === 'flashcards' || mode === 'questions' ? (
          <TopicStudyPage key={topic.id} topic={topic} mode={mode} />
        ) : (
          <TopicModePage key={route} topic={topic} />
        )}
      </main>
    </div>
  );
}

export default App;

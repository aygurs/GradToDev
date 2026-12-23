import { useEffect, useRef, useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createQueryClient } from './lib/queryClient';
import { topics } from './data/topics';
import { categories, getCategory } from './data/library';
import { Sidebar } from './components/Sidebar';
import { TopicSelectPage } from './pages/TopicSelectPage';
import { TopicModePage } from './pages/TopicModePage';
import { TopicStudyPage } from './pages/TopicStudyPage';
import { AuthProvider, useAuth } from './features/auth/AuthProvider';
import { AccountPage } from './features/auth/AccountPage';
import { ProgressProvider } from './features/progress/ProgressProvider';
import { AchievementsPage } from './features/achievements/AchievementsPage';
import { AchievementNotice } from './features/achievements/AchievementNotice';
import { ProfilePage } from './features/profile/ProfilePage';
import { PublicProfilePage } from './features/profile/PublicProfilePage';
import { ProgressPage } from './features/progress/ProgressPage';
import { usePageFocus, useSmoothScroll } from './hooks/useMotion';

function StudyApp() {
  const { session, recovery } = useAuth();
  const [route, setRoute] = useState(() => window.location.hash || '#/');
  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [, section, id, mode] = route.replace(/^#/, '').split('/');
  const isProgress = section === 'progress';
  const isAchievements = section === 'achievements';
  const isProfile = section === 'profile';
  const isAccount = section === 'account' || recovery;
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
    document.title = isAccount
      ? 'My account | GradToDev'
      : isProgress
        ? 'My progress | GradToDev'
        : isAchievements
          ? 'Achievements | GradToDev'
          : isProfile
            ? 'Study profile | GradToDev'
            : topic
              ? `${topic.title} | GradToDev`
              : category
                ? `${category.title} | GradToDev`
                : 'GradToDev - Your study library';
  }, [topic, category, isProgress, isAccount, isAchievements, isProfile]);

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
      <Sidebar
        activeCategory={category?.id}
        isLibrary={!topic && !isProgress && !isAccount && !isAchievements && !isProfile}
        isAccount={isAccount}
        isProfile={isProfile && !id}
        signedIn={Boolean(session)}
        isProgress={isProgress}
        isAchievements={isAchievements}
        routeKey={route}
      />
      <main id="main-content" tabIndex={-1} ref={main} className="main-content">
        {isAccount ? (
          <AccountPage />
        ) : isProgress ? (
          <ProgressPage />
        ) : isAchievements ? (
          <AchievementsPage />
        ) : isProfile ? (
          id ? (
            <PublicProfilePage key={id} slug={id} />
          ) : (
            <ProfilePage />
          )
        ) : !topic ? (
          <TopicSelectPage key={category?.id ?? 'all'} topics={topics} categoryId={category?.id} />
        ) : mode === 'flashcards' || mode === 'questions' ? (
          <TopicStudyPage key={topic.id} topic={topic} mode={mode} />
        ) : (
          <TopicModePage key={route} topic={topic} />
        )}
      </main>
      <AchievementNotice />
    </div>
  );
}

function SessionApp() {
  const { session, ready } = useAuth();
  if (!ready)
    return (
      <main className="account-loading">
        <h1>GradToDev</h1>
        <p role="status">Getting your study library ready…</p>
      </main>
    );
  const owner = session?.user.id;
  return <SessionData key={owner ?? 'guest'} owner={owner} />;
}

function SessionData({ owner }: { owner?: string }) {
  // Each account (including guest) gets a fresh memory-only query cache.
  // Queries that finish after a sign-out cannot populate the next session.
  const [client] = useState(createQueryClient);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      // Skip the simulated cleanup/remount in React Strict Mode.
      queueMicrotask(() => {
        if (!mounted.current) client.clear();
      });
    };
  }, [client]);
  return (
    <QueryClientProvider client={client}>
      <ProgressProvider owner={owner}>
        <StudyApp />
      </ProgressProvider>
    </QueryClientProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SessionApp />
    </AuthProvider>
  );
}

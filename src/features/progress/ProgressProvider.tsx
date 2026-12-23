import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  useMemo,
  useRef,
  useCallback,
  type Dispatch,
  type ReactNode,
} from 'react';
import { supabase } from '../../lib/supabase';
import { newEarnedIds } from '../achievements/model';
import { utcDay } from '../mastery/model';
import {
  emptyProgress,
  parseProgress,
  guestProgressReducer,
  progressStorageKey,
  type ProgressAction,
  type StudyProgress,
} from './model';
import {
  replayEvents,
  missingCoverage,
  type CloudEvent,
  type CloudSnapshot,
  type CoverageItem,
} from './cloudModel';
import { loadCloud, loadEvents, storeEvent, confirmEvents } from './cloudStorage';

type SyncStatus = 'local' | 'loading' | 'saving' | 'synced' | 'error';
type ProgressContextValue = {
  progress: StudyProgress;
  dispatch: Dispatch<ProgressAction>;
  persistent: boolean;
  status: SyncStatus;
  retry?: () => void;
  snapshot?: CloudSnapshot;
  snapshotConfirmedAt?: number;
  importItems?: CoverageItem[];
  importCoverage?: () => void;
  newBadges?: string[];
  dismissBadges?: () => void;
};
const ProgressContext = createContext<ProgressContextValue | null>(null);
const StudyDayContext = createContext(utcDay());

function loadProgress(storageKey: string) {
  try {
    return parseProgress(window.localStorage.getItem(storageKey));
  } catch {
    return {};
  }
}

function GuestProgressProvider({ children }: { children: ReactNode }) {
  const storageKey = progressStorageKey();
  const [progress, dispatchGuest] = useReducer(guestProgressReducer, storageKey, loadProgress);
  const dispatch: Dispatch<ProgressAction> = (action) =>
    dispatchGuest({ ...action, day: utcDay() });
  const [persistent, setPersistent] = useState(true);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
      setPersistent(true);
    } catch {
      setPersistent(false);
    }
  }, [progress, storageKey]);

  return (
    <ProgressContext.Provider value={{ progress, dispatch, persistent, status: 'local' }}>
      {children}
    </ProgressContext.Provider>
  );
}

function CloudProgressProvider({ owner, children }: { owner: string; children: ReactNode }) {
  const [snapshot, setSnapshot] = useState(() => loadCloud(owner));
  const [snapshotConfirmedAt, setSnapshotConfirmedAt] = useState(0);
  const [pending, setPending] = useState(() => loadEvents(owner));
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const previousBadges = useRef(snapshot.badges);
  const [status, setStatus] = useState<SyncStatus>('loading');
  const [persistent, setPersistent] = useState(true);
  const queue = useRef(pending);
  const active = useRef(false);
  const running = useRef(false);
  const lastQueuedAt = useRef(pending[pending.length - 1]?.queuedAt ?? 0);

  const sync = useCallback(async () => {
    if (!supabase || !active.current || running.current) return;
    running.current = true;
    try {
      do {
        // Include operations written by other tabs; keep memory-only events too.
        const merged = new Map(loadEvents(owner).map((event) => [event.id, event]));
        for (const event of queue.current) merged.set(event.id, event);
        queue.current = [...merged.values()].sort(
          (a, b) => a.queuedAt - b.queuedAt || a.id.localeCompare(b.id),
        );
        const batch = queue.current.slice(0, 50);
        if (batch.length) setStatus('saving');
        // The backend checks expected_owner against auth.uid(), including during sign-out.
        const { data, error } = await supabase.rpc('sync_study_progress', {
          events: batch,
          expected_owner: owner,
        });
        if (!active.current) return;
        if (error || !data) {
          setStatus('error');
          return;
        }
        const ids = new Set(batch.map((event) => event.id));
        queue.current = queue.current.filter((event) => !ids.has(event.id));
        try {
          confirmEvents(owner, batch, data);
        } catch {
          setPersistent(false);
        }
        const newlyEarned = newEarnedIds(previousBadges.current, data.badges);
        if (newlyEarned.length)
          setNewBadges((current) => [...new Set([...current, ...newlyEarned])]);
        previousBadges.current = data.badges;
        setSnapshot(data);
        setSnapshotConfirmedAt(Date.now());
        setPending(queue.current);
      } while (queue.current.length && active.current);
      setStatus('synced');
    } catch {
      if (active.current) setStatus('error');
    } finally {
      running.current = false;
    }
  }, [owner]);

  useEffect(() => {
    active.current = true;
    void sync();
    const refresh = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) void sync();
    };
    window.addEventListener('online', refresh);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    const timer = window.setInterval(refresh, 30000);
    return () => {
      active.current = false;
      window.removeEventListener('online', refresh);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(timer);
    };
  }, [sync]);

  const enqueue = useCallback(
    (action: ProgressAction | { type: 'import-coverage'; items: CoverageItem[] }) => {
      lastQueuedAt.current = Math.max(Date.now(), lastQueuedAt.current + 1);
      const event: CloudEvent = {
        ...action,
        id: crypto.randomUUID(),
        queuedAt: lastQueuedAt.current,
      };
      try {
        storeEvent(owner, event);
      } catch {
        setPersistent(false);
      }
      queue.current = [...queue.current, event];
      setPending(queue.current);
      void sync();
    },
    [owner, sync],
  );

  const progress = useMemo(() => replayEvents(snapshot.progress, pending), [snapshot, pending]);
  // The previous account-local storage and guest storage are never silently merged.
  const importItems = useMemo(() => {
    const sources = [
      ...missingCoverage(loadProgress(progressStorageKey()), progress),
      ...missingCoverage(loadProgress(progressStorageKey(owner)), progress),
    ];
    return [...new Map(sources.map((item) => [JSON.stringify(item), item])).values()];
  }, [owner, progress]);
  const importCoverage = () => {
    if (importItems.length) enqueue({ type: 'import-coverage', items: importItems.slice(0, 1018) });
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        dispatch: enqueue,
        persistent,
        status,
        retry: sync,
        snapshot,
        snapshotConfirmedAt,
        importItems,
        importCoverage,
        newBadges,
        dismissBadges: () => setNewBadges([]),
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function ProgressProvider({ children, owner }: { children: ReactNode; owner?: string }) {
  const [today, setToday] = useState(utcDay);
  useEffect(() => {
    const refresh = () => setToday(utcDay());
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  return (
    <StudyDayContext.Provider value={today}>
      {owner ? (
        <CloudProgressProvider owner={owner}>{children}</CloudProgressProvider>
      ) : (
        <GuestProgressProvider>{children}</GuestProgressProvider>
      )}
    </StudyDayContext.Provider>
  );
}

export function useProgress(topicId?: string) {
  const context = useContext(ProgressContext);
  const today = useContext(StudyDayContext);
  if (!context) throw new Error('ProgressProvider is missing');
  return {
    ...context,
    today,
    topicProgress: (topicId && context.progress[topicId]) || emptyProgress,
  };
}

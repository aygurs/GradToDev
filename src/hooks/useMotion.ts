import { useEffect, useLayoutEffect, useRef } from 'react';
import Lenis from 'lenis';

export function useSmoothScroll(routeKey: string) {
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      lenis.current?.destroy();
      lenis.current = reduced.matches
        ? null
        : new Lenis({ autoRaf: true, duration: 1.05, smoothWheel: true });
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => {
      reduced.removeEventListener('change', sync);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [routeKey]);
}

export function usePageFocus(routeKey: string, container: React.RefObject<HTMLElement>) {
  const initialRoute = useRef(routeKey);
  useLayoutEffect(() => {
    const main = container.current;
    if (!main) return;
    if (initialRoute.current !== routeKey) {
      main.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
      initialRoute.current = routeKey;
    }
  }, [routeKey, container]);
}

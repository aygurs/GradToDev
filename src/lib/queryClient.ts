import { QueryClient } from '@tanstack/react-query';

export const PROFILE_STALE_TIME = 5 * 60 * 1000;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: PROFILE_STALE_TIME,
        gcTime: 15 * 60 * 1000,
        retry: 1,
      },
      mutations: { retry: false, networkMode: 'always' },
    },
  });
}

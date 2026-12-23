import { queryOptions, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { validSlug } from './model';

export const profileKeys = {
  account: (owner: string) => ['account', owner] as const,
  owner: (owner: string) => ['profile', owner] as const,
  public: (slug: string) => ['public-profile', slug] as const,
};

export type AccountProfileData = {
  profile_slug: string;
  generated_display_name: string;
  display_name: string;
  bio: string;
};

export type AccountFields = Pick<AccountProfileData, 'display_name' | 'bio'>;

export const accountColumns = 'profile_slug,generated_display_name,display_name,bio';

export function accountProfileQuery(owner: string) {
  return queryOptions({
    queryKey: profileKeys.account(owner),
    queryFn: async ({ signal }): Promise<AccountProfileData> => {
      if (!supabase) throw new Error('Accounts are unavailable.');
      const { data, error } = await supabase
        .from('profiles')
        .select(accountColumns)
        .eq('user_id', owner)
        .abortSignal(signal)
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error('Profile not found');
      return data;
    },
  });
}

export function ownerProfileQuery(owner: string) {
  return queryOptions({
    queryKey: profileKeys.owner(owner),
    queryFn: async ({ signal }) => {
      if (!supabase) throw new Error('Accounts are unavailable.');
      const { data, error } = await supabase
        .rpc('get_my_profile', { expected_owner: owner })
        .abortSignal(signal);
      if (error) throw error;
      if (!data) throw new Error('Profile not found');
      return data;
    },
  });
}

export function publicProfileQuery(slug: string) {
  return queryOptions({
    queryKey: profileKeys.public(slug),
    queryFn: async ({ signal }) => {
      if (!supabase || !validSlug(slug)) return null;
      const { data, error } = await supabase
        .rpc('get_public_profile', { slug })
        .abortSignal(signal);
      if (error) throw error;
      return data;
    },
    // A visitor must re-check visibility on revisit. Never show an old public
    // payload during revalidation or after a failed request.
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: 'always',
    refetchOnReconnect: 'always',
    retry: false,
  });
}

// Only fetch destinations with server data, and only for a signed-in user.
// The same query keys/options are used by the actual pages.
export function useProfilePrefetch() {
  const { session, recovery } = useAuth();
  const client = useQueryClient();
  const owner = session?.user.id;
  return {
    prefetchProfile: () => {
      if (owner && !recovery && supabase) void client.prefetchQuery(ownerProfileQuery(owner));
    },
    prefetchAccount: () => {
      if (owner && !recovery && supabase) void client.prefetchQuery(accountProfileQuery(owner));
    },
  };
}

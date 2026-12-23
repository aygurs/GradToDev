import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import {
  accountColumns,
  profileKeys,
  type AccountFields,
  type AccountProfileData,
} from './profileQueries';
import type { OwnerProfile, ProfileSettings } from './model';

// Identity and settings have separate endpoints because only the private
// account query contains the generated fallback name. Patch cached siblings
// without extending the freshness of fields that were not fetched again.
function patchCached<T>(client: QueryClient, key: readonly string[], update: (value: T) => T) {
  const state = client.getQueryState<T>(key);
  if (state?.data !== undefined)
    client.setQueryData<T>(key, update(state.data), { updatedAt: state.dataUpdatedAt });
}

async function cancelProfileReads(client: QueryClient, owner: string) {
  await Promise.all([
    client.cancelQueries({ queryKey: profileKeys.account(owner), exact: true }),
    client.cancelQueries({ queryKey: profileKeys.owner(owner), exact: true }),
  ]);
}

export function useSaveAccountProfile(owner: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (fields: AccountFields): Promise<AccountProfileData> => {
      if (!supabase) throw new Error('Accounts are unavailable.');
      const { data, error } = await supabase
        .from('profiles')
        .update(fields)
        .eq('user_id', owner)
        .select(accountColumns)
        .single();
      if (error) throw error;
      return data;
    },
    onMutate: () => cancelProfileReads(client, owner),
    onSuccess: async (profile) => {
      await cancelProfileReads(client, owner);
      if (!client.getQueryState(profileKeys.account(owner))) return;
      client.setQueryData(profileKeys.account(owner), profile);
      patchCached<OwnerProfile>(client, profileKeys.owner(owner), (current) => ({
        ...current,
        displayName: profile.display_name,
        bio: profile.bio,
      }));
      void client.invalidateQueries({ queryKey: profileKeys.public(profile.profile_slug) });
    },
  });
}

export function useSaveProfileSettings(owner: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (draft: ProfileSettings) => {
      if (!supabase) throw new Error('Accounts are unavailable.');
      const { data, error } = await supabase.rpc('save_profile_settings', {
        expected_owner: owner,
        public_enabled: draft.isPublic,
        share_stats: draft.shareStats,
        featured: draft.featured,
      });
      if (error || !data) throw error ?? new Error('No profile returned');
      return data;
    },
    onMutate: () => cancelProfileReads(client, owner),
    onSuccess: async (profile) => {
      await cancelProfileReads(client, owner);
      if (!client.getQueryState(profileKeys.owner(owner))) return;
      client.setQueryData(profileKeys.owner(owner), profile);
      patchCached<AccountProfileData>(client, profileKeys.account(owner), (current) => ({
        ...current,
        display_name: profile.displayName,
        bio: profile.bio,
      }));
      void client.invalidateQueries({ queryKey: profileKeys.public(profile.slug) });
    },
  });
}

import { createClient } from '@supabase/supabase-js';

import type { CloudEvent, CloudSnapshot } from '../features/progress/cloudModel';

import type { OwnerProfile, PublicProfile, BadgeSlots } from '../features/profile/model';

type ProfileRow = {
  user_id: string;
  profile_slug: string;
  generated_display_name: string;
  display_name: string;
  bio: string;
  is_public: boolean;
  share_learning_stats: boolean;
  created_at: string;
};

// This reflects the automatic profiles migration. More tables will be typed when
// their client-facing features are implemented.
type Database = {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: never;
        Update: { display_name?: string; bio?: string };
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: {
      get_my_profile: {
        Args: { expected_owner: string };
        Returns: OwnerProfile | null;
      };
      get_public_profile: {
        Args: { slug: string };
        Returns: PublicProfile | null;
      };
      save_profile_settings: {
        Args: {
          expected_owner: string;
          public_enabled: boolean;
          share_stats: boolean;
          featured: BadgeSlots;
        };
        Returns: OwnerProfile;
      };
      sync_study_progress: {
        Args: { events: CloudEvent[]; expected_owner: string };
        Returns: CloudSnapshot;
      };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

function initialiseClient() {
  if (!url || !key) return null;
  // A server key must never be included in a Vite bundle.
  if (!key.startsWith('sb_publishable_')) return null;
  try {
    return createClient<Database>(url, key, {
      auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true },
    });
  } catch {
    return null;
  }
}

export const supabase = initialiseClient();

export function authRedirectUrl() {
  return new URL(import.meta.env.BASE_URL, window.location.origin).href;
}

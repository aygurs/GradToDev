import { useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { useQuery } from '@tanstack/react-query';
import {
  accountProfileQuery,
  useProfilePrefetch,
  type AccountFields,
} from '../profile/profileQueries';
import { useSaveAccountProfile } from '../profile/profileMutations';
import { UserRound } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export function AccountProfile({ session }: { session: Session }) {
  const userId = session.user.id;
  const query = useQuery(accountProfileQuery(userId));
  const mutation = useSaveAccountProfile(userId);
  const { prefetchProfile } = useProfilePrefetch();
  const profile = query.data;
  const [edits, setFields] = useState<AccountFields | null>(null);
  const fields = edits ?? {
    display_name:
      profile && profile.display_name !== profile.generated_display_name
        ? profile.display_name
        : '',
    bio: profile?.bio ?? '',
  };
  const loading = query.isPending;
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');
  const busy = mutation.isPending || signingOut;
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile || busy || loading) return;
    setError('');
    setMessage('');
    const values = {
      display_name: fields.display_name.trim() || profile.generated_display_name,
      bio: fields.bio.trim(),
    };
    try {
      await mutation.mutateAsync(values);
      setFields(null);
      setMessage('Profile saved.');
    } catch {
      setError('Could not save your profile. Please try again.');
    }
  }

  async function signOut() {
    if (!supabase || busy) return;
    setSigningOut(true);
    setSignOutError('');
    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error) throw error;
    } catch (cause) {
      setSignOutError(
        cause instanceof Error ? cause.message : 'Could not sign out. Please try again.',
      );
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="account-settings">
      <section className="panel account-panel account-details" aria-labelledby="profile-heading">
        <h2 id="profile-heading">Your profile</h2>
        <p className="muted">Choose how your name and bio appear on your study profile.</p>
        {loading ? (
          <p role="status">
            {query.fetchStatus === 'paused'
              ? 'Waiting for an internet connection…'
              : 'Loading profile…'}
          </p>
        ) : !profile ? (
          <div>
            <p role="alert" className="account-error">
              {error || 'Your profile could not be loaded.'}
            </p>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => void query.refetch()}
            >
              Retry loading profile
            </button>
          </div>
        ) : (
          <>
            <div className="account-identity">
              <span className="mode-icon">
                <UserRound aria-hidden="true" />
              </span>
              <div>
                <h3>{profile.display_name}</h3>
                <p className="muted">Your study profile</p>
              </div>
            </div>
            <form className="account-form" onSubmit={save}>
              <label htmlFor="display-name">Display name (optional)</label>
              <input
                id="display-name"
                autoComplete="nickname"
                maxLength={80}
                placeholder={profile.generated_display_name}
                aria-describedby="display-name-help"
                value={fields.display_name}
                disabled={busy}
                onChange={(e) => setFields({ ...fields, display_name: e.target.value })}
              />
              <p id="display-name-help" className="muted">
                Leave this blank to use your automatically generated name.
              </p>
              <label htmlFor="bio">About you (optional)</label>
              <textarea
                id="bio"
                rows={3}
                maxLength={280}
                value={fields.bio}
                disabled={busy}
                onChange={(e) => setFields({ ...fields, bio: e.target.value })}
              />
              {error && (
                <p role="alert" className="account-error">
                  {error}
                </p>
              )}
              {message && (
                <p role="status" className="account-notice">
                  {message}
                </p>
              )}
              <button type="submit" className="button button-primary" disabled={busy}>
                {busy ? 'Please wait…' : 'Save profile'}
              </button>
            </form>
          </>
        )}
      </section>
      <section
        className="panel account-panel account-session"
        aria-labelledby="account-settings-heading"
      >
        <h2 id="account-settings-heading">Account settings</h2>
        <div className="account-email">
          <strong>Email address</strong>
          <p className="muted">Signed in as {session.user.email ?? 'your account'}.</p>
        </div>
        <hr className="section-divider" />
        <h3>Profile and privacy</h3>
        <p className="muted">
          Manage your featured badges, public profile and sharing preferences.
        </p>
        <a
          href="#/profile"
          className="button button-secondary"
          onFocus={prefetchProfile}
          onPointerEnter={prefetchProfile}
        >
          My profile and privacy settings
        </a>
        <hr className="section-divider" />
        <p className="muted">Your progress stays saved to your account when you sign out.</p>
        <button type="button" className="button button-secondary" disabled={busy} onClick={signOut}>
          Sign out
        </button>
        {signOutError && (
          <p className="account-error" role="alert">
            {signOutError}
          </p>
        )}
      </section>
    </div>
  );
}

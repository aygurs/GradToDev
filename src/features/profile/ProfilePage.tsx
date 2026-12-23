import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useProgress } from '../progress/ProgressProvider';
import { ownerProfileQuery, useProfilePrefetch } from './profileQueries';
import { useSaveProfileSettings } from './profileMutations';
import { Copy, ExternalLink, Globe, LockKeyhole } from 'lucide-react';
import { supabase, authRedirectUrl } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { badgeCatalog } from '../achievements/model';
import { FeaturedBadges, ProfileIdentity, ProfileSummary } from './ProfileDetails';
import {
  profileUrl,
  setBadgeSlot,
  settingsFrom,
  withConfirmedProgress,
  type ProfileSettings,
} from './model';

export function ProfilePage() {
  const { session } = useAuth();
  return session && supabase ? (
    <OwnerProfilePage key={session.user.id} owner={session.user.id} />
  ) : (
    <div className="page study-page">
      <header className="study-header">
        <h1 tabIndex={-1}>My profile</h1>
      </header>
      <section className="panel profile-section">
        <p>
          {supabase
            ? 'Sign in to create your study profile and showcase your achievements.'
            : 'Accounts are not configured in this deployment.'}
        </p>
        {supabase && (
          <a className="button button-primary" href="#/account">
            Sign in
          </a>
        )}
      </section>
    </div>
  );
}

function OwnerProfilePage({ owner }: { owner: string }) {
  const query = useQuery(ownerProfileQuery(owner));
  const mutation = useSaveProfileSettings(owner);
  const { prefetchAccount } = useProfilePrefetch();
  const { snapshot, snapshotConfirmedAt } = useProgress();
  const profile =
    query.data && snapshotConfirmedAt && snapshotConfirmedAt >= query.dataUpdatedAt && snapshot
      ? withConfirmedProgress(query.data, snapshot)
      : query.data;
  // Keep unsaved changes separate from the query cache; background refreshes
  // must never erase the user's form edits.
  const [edits, setDraft] = useState<ProfileSettings | null>(null);
  const draft = edits ?? (profile ? settingsFrom(profile) : null);
  const loading = query.isPending;
  const busy = mutation.isPending;
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const dirty = Boolean(
    profile && draft && JSON.stringify(settingsFrom(profile)) !== JSON.stringify(draft),
  );

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft || busy || !dirty) return;
    setError('');
    setMessage('');
    try {
      await mutation.mutateAsync(draft);
      setDraft(null);
      setMessage('Profile settings saved.');
    } catch {
      setError('Could not save your profile. Check your connection and try again.');
    }
  }

  const shareUrl = profile?.isPublic ? profileUrl(authRedirectUrl(), profile.slug) : '';

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyMessage('Profile link copied.');
    } catch {
      setCopyMessage('Copy the link from the field above.');
    }
  }

  return (
    <div className="page study-page profile-page">
      <ProfileIdentity profile={profile} fallbackName="My profile" loading={loading} />
      {loading || !profile || !draft ? (
        <>
          <section className="panel profile-section">
            {loading ? (
              <p role="status">
                {query.fetchStatus === 'paused'
                  ? 'Waiting for an internet connection…'
                  : 'Loading your profile…'}
              </p>
            ) : (
              <>
                <p role="alert" className="account-error">
                  Could not load your profile. Please try again.
                </p>
                <button className="button button-secondary" onClick={() => void query.refetch()}>
                  Retry loading profile
                </button>
              </>
            )}
          </section>
        </>
      ) : (
        <>
          <div className="profile-actions">
            <span className="profile-visibility">
              {profile.isPublic ? <Globe aria-hidden="true" /> : <LockKeyhole aria-hidden="true" />}{' '}
              {profile.isPublic ? 'Public profile' : 'Private profile'}
            </span>
            <a
              className="button button-secondary"
              href="#/account"
              onFocus={prefetchAccount}
              onPointerEnter={prefetchAccount}
            >
              Edit name and bio
            </a>
          </div>
          <ProfileSummary stats={profile.stats} />
          <form className="profile-settings-form" onSubmit={save}>
            <FeaturedBadges
              slots={draft.featured}
              showEmpty
              note={
                !profile.earnedBadgeIds.length && (
                  <p className="muted">
                    Earn your first badge by studying a topic.{' '}
                    <a href="#/achievements">View achievements</a>.
                  </p>
                )
              }
              renderSlot={(index) => (
                <div className="profile-slot-control">
                  <label htmlFor={`badge-slot-${index}`}>Badge slot {index + 1}</label>
                  <select
                    id={`badge-slot-${index}`}
                    value={draft.featured[index] ?? ''}
                    disabled={busy}
                    onChange={(event) => {
                      setMessage('');
                      setDraft({
                        ...draft,
                        featured: setBadgeSlot(draft.featured, index, event.target.value || null),
                      });
                    }}
                  >
                    <option value="">Empty slot</option>
                    {badgeCatalog
                      .filter((badge) => profile.earnedBadgeIds.includes(badge.id))
                      .map((badge) => (
                        <option
                          key={badge.id}
                          value={badge.id}
                          disabled={draft.featured.some(
                            (selected, slot) => slot !== index && selected === badge.id,
                          )}
                        >
                          {badge.name}
                        </option>
                      ))}
                  </select>
                </div>
              )}
            />
            <section className="panel profile-section account-form">
              <h2>Profile privacy</h2>
              <label className="profile-checkbox">
                <input
                  type="checkbox"
                  checked={draft.isPublic}
                  disabled={busy}
                  onChange={(event) => {
                    setMessage('');
                    setDraft({ ...draft, isPublic: event.target.checked });
                  }}
                />
                Make my profile public
              </label>
              <p className="muted">
                Anyone with the link can see your display name, bio and featured badges. Your email
                and detailed study history stay private. Avoid including sensitive details in your
                name or bio.
              </p>
              <label className="profile-checkbox">
                <input
                  type="checkbox"
                  checked={draft.shareStats}
                  disabled={busy || !draft.isPublic}
                  onChange={(event) => {
                    setMessage('');
                    setDraft({ ...draft, shareStats: event.target.checked });
                  }}
                />
                Share my learning statistics
              </label>
              <p className="muted">
                If enabled on a public profile, visitors can see the summary totals above, but not
                quiz scores or individual study activity.
              </p>
              {dirty && <p className="muted">You have unsaved changes.</p>}
              <button className="button button-primary" type="submit" disabled={busy || !dirty}>
                {busy ? 'Saving…' : 'Save profile settings'}
              </button>
              {error && (
                <p className="account-error" role="alert">
                  {error}
                </p>
              )}
              <p role="status">{message}</p>
            </section>
          </form>
          {shareUrl && (
            <section className="panel profile-section">
              <h2>Share your profile</h2>
              <p className="muted">This link is live until you make your profile private again.</p>
              <label htmlFor="profile-link">Public profile link</label>
              <div className="profile-share account-form">
                <input
                  id="profile-link"
                  value={shareUrl}
                  readOnly
                  onFocus={(event) => event.target.select()}
                />
                <button className="button button-secondary" onClick={copyLink}>
                  <Copy aria-hidden="true" /> Copy link
                </button>
              </div>
              <a
                className="button button-secondary"
                href={shareUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open public profile <ExternalLink aria-hidden="true" />
              </a>
              <p role="status">{copyMessage}</p>
            </section>
          )}
        </>
      )}
    </div>
  );
}

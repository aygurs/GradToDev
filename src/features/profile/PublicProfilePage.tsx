import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BackLink } from '../../components/StudyUI';
import { FeaturedBadges, ProfileIdentity, ProfileSummary } from './ProfileDetails';
import { publicProfileQuery } from './profileQueries';

export function PublicProfilePage({ slug }: { slug: string }) {
  const query = useQuery(publicProfileQuery(slug));
  const { refetch } = query;
  useEffect(() => {
    // Browser focus can change without a visibilitychange event. Deduplicate
    // overlapping focus/visibility revalidations.
    const refresh = () => {
      if (document.visibilityState === 'visible') void refetch({ cancelRefetch: false });
    };
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, [refetch]);
  const loading = query.isPending || query.isFetching || query.fetchStatus === 'paused';
  const profile = !loading && !query.isError ? query.data : null;

  return (
    <div className="page study-page profile-page">
      <BackLink href="#/">Back to library</BackLink>
      {profile ? (
        <>
          <ProfileIdentity profile={profile} />
          <FeaturedBadges slots={profile.featured} />
          {profile.stats && <ProfileSummary stats={profile.stats} />}
        </>
      ) : (
        <>
          <ProfileIdentity loading={loading} />
          <section className="panel profile-section">
            {loading ? (
              <p role="status">
                {query.fetchStatus === 'paused'
                  ? 'Waiting for an internet connection…'
                  : 'Loading profile…'}
              </p>
            ) : query.isError ? (
              <>
                <p role="alert">Could not load this profile. Please try again.</p>
                <button className="button button-secondary" onClick={() => void refetch()}>
                  Retry
                </button>
              </>
            ) : (
              <p>This profile is unavailable. It may be private or the link may be incorrect.</p>
            )}
          </section>
        </>
      )}
    </div>
  );
}

import { BackLink } from '../../components/StudyUI';
import { supabase } from '../../lib/supabase';
import { useAuth } from './AuthProvider';
import { AuthForm } from './AuthForm';
import { AccountProfile } from './AccountProfile';
import { RecoveryForm } from './RecoveryForm';

export function AccountPage() {
  const { session, recovery } = useAuth();
  return (
    <div className={`page study-page account-page ${!session || recovery ? 'account-auth' : ''}`}>
      <header className="study-header">
        <BackLink href="#/">Back to library</BackLink>
        <h1 tabIndex={-1}>{session ? 'My account' : 'Your learning account'}</h1>
        <p className="subtitle">
          {session && !recovery
            ? 'Manage your profile details and account settings.'
            : recovery
              ? 'Choose a new password for your account.'
              : 'Create a profile or continue studying without an account.'}
        </p>
      </header>
      {!supabase ? (
        <div className="panel account-panel">
          <p>
            Accounts aren't configured in this deployment. You can still use the entire study
            library as a guest.
          </p>
          <a href="#/" className="button button-primary">
            Continue studying
          </a>
        </div>
      ) : recovery && session ? (
        <RecoveryForm />
      ) : session ? (
        <AccountProfile key={session.user.id} session={session} />
      ) : (
        <AuthForm />
      )}
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from './AuthProvider';

export function RecoveryForm() {
  const { finishRecovery } = useAuth();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true);
    setError('');
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not update your password.');
    } finally {
      setPassword('');
      setBusy(false);
    }
  }

  return (
    <section className="panel account-panel" aria-labelledby="recovery-heading">
      <h2 id="recovery-heading">Choose a new password</h2>
      {done ? (
        <>
          <p role="status">Password updated successfully.</p>
          <button type="button" className="button button-primary" onClick={finishRecovery}>
            Continue to account
          </button>
        </>
      ) : (
        <form className="account-form" onSubmit={submit}>
          <label htmlFor="new-password">New password</label>
          <input
            id="new-password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            aria-describedby="new-password-help"
            disabled={busy}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p id="new-password-help" className="muted">
            Use at least 8 characters.
          </p>
          {error && (
            <p className="account-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button button-primary" disabled={busy}>
            {busy ? 'Updating…' : 'Update password'}
          </button>
        </form>
      )}
    </section>
  );
}

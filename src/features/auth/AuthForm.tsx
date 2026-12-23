import { useState, type FormEvent } from 'react';
import { authRedirectUrl, supabase } from '../../lib/supabase';

type Mode = 'signin' | 'signup' | 'reset';

export function AuthForm() {
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function chooseMode(next: Mode) {
    setMode(next);
    setPassword('');
    setMessage('');
    setError('');
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true);
    setMessage('');
    setError('');
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: authRedirectUrl() },
        });
        if (error) throw error;
        if (!data.session)
          setMessage(
            'Check your email for a confirmation link. Open it in the same browser, then sign in.',
          );
      } else if (mode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: authRedirectUrl(),
        });
        if (error) throw error;
        setMessage(
          'If the address is registered, a reset email will be sent. Open the link in this browser.',
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Unable to complete the request. Please try again.',
      );
    } finally {
      setPassword('');
      setBusy(false);
    }
  }

  const title =
    mode === 'signup' ? 'Create an account' : mode === 'reset' ? 'Reset your password' : 'Sign in';
  return (
    <section className="panel account-panel" aria-labelledby="auth-heading">
      <h2 id="auth-heading">{title}</h2>
      <p className="muted">
        {mode === 'signup'
          ? 'Create a free account for your learning profile.'
          : mode === 'reset'
            ? 'Enter your email to request a password reset.'
            : 'Welcome back to GradToDev.'}
      </p>
      <form className="account-form" onSubmit={onSubmit}>
        <label htmlFor="auth-email">Email address</label>
        <input
          id="auth-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={busy}
        />
        {mode !== 'reset' && (
          <>
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              minLength={mode === 'signup' ? 8 : undefined}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={busy}
              aria-describedby={mode === 'signup' ? 'password-help' : undefined}
            />
            {mode === 'signup' && (
              <p id="password-help" className="muted">
                Use at least 8 characters.
              </p>
            )}
          </>
        )}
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
        <button className="button button-primary" type="submit" disabled={busy}>
          {busy ? 'Please wait…' : mode === 'reset' ? 'Send reset email' : title}
        </button>
      </form>
      <div className="account-links">
        {mode === 'signin' ? (
          <>
            <button
              type="button"
              className="button button-secondary"
              disabled={busy}
              onClick={() => chooseMode('signup')}
            >
              Create an account
            </button>
            <button
              type="button"
              className="button button-secondary"
              disabled={busy}
              onClick={() => chooseMode('reset')}
            >
              Forgot password?
            </button>
          </>
        ) : (
          <button
            type="button"
            className="button button-secondary"
            disabled={busy}
            onClick={() => chooseMode('signin')}
          >
            Back to sign in
          </button>
        )}
      </div>
    </section>
  );
}

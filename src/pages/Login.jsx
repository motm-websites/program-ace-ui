import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Bot } from 'lucide-react';
import { supabase } from '../supabaseClient.js';
import { useAuth } from '../hooks/useAuth.js';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';

// Reuses the exact same Supabase Auth project/flow as the rest of this
// repo (email/password + Google OAuth) — no second auth system, no second
// users table. Only the branding differs from the old client's Login.jsx.
export default function Login() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Covers every "already authenticated" path landing here: a successful
  // sign-in below re-renders this component once useAuth's session updates
  // (this redirect fires then), but also direct navigation to /login while
  // already signed in, and the Google OAuth redirect completing while this
  // page happened to still be mounted.
  if (!authLoading && user) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    const { data, error: authError } = isSignUp
      ? await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName.trim() } } })
      : await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError(authError.message);
    } else if (isSignUp && !data.session) {
      // Email confirmation is required before a session exists — nothing to
      // redirect to yet.
      setMessage('Check your email to confirm your account, then sign in.');
    } else {
      // Either a sign-in, or a sign-up that got an immediate session
      // (email confirmation disabled) — navigate explicitly rather than
      // waiting on the re-render from the guard above, so this is instant.
      navigate('/', { replace: true });
    }
    setLoading(false);
  }

  async function handleGoogle() {
    setError('');
    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (authError) setError(authError.message);
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_40rem_at_50%_-10%,rgba(99,102,241,0.14),transparent_70%)]"
      />
      <div className="relative w-full max-w-[400px]">
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-sm shadow-indigo-600/30">
            <Bot className="w-[18px] h-[18px] text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-900">PSEO Agent</span>
        </div>

        <Card padding="lg">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 mb-1.5">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            {isSignUp ? 'Start generating PSEO pages in minutes.' : 'Sign in to manage your PSEO strategies.'}
          </p>

          <button
            type="button"
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-2.5 border border-slate-300 rounded-lg h-10 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 hover:border-slate-400"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-slate-200 flex-1" />
            <span className="text-xs text-slate-400">or</span>
            <div className="h-px bg-slate-200 flex-1" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {isSignUp && (
              <input
                placeholder="Your name (optional)"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-10 rounded-lg border-slate-300 bg-white text-sm shadow-sm placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/25"
              />
            )}
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 rounded-lg border-slate-300 bg-white text-sm shadow-sm placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-10 rounded-lg border-slate-300 bg-white text-sm shadow-sm placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
            {error && (
              <p className="rounded-lg bg-danger-soft px-3 py-2 text-[13px] text-red-700 ring-1 ring-inset ring-red-600/10">{error}</p>
            )}
            {message && (
              <p className="rounded-lg bg-success-soft px-3 py-2 text-[13px] text-emerald-700 ring-1 ring-inset ring-emerald-600/10">{message}</p>
            )}
            <Button type="submit" size="lg" loading={loading} fullWidth>
              {isSignUp ? 'Sign up' : 'Sign in'}
            </Button>
          </form>

          <p className="text-sm text-slate-500 text-center mt-5">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => {
                setIsSignUp((v) => !v);
                setError('');
                setMessage('');
              }}
              className="text-primary font-medium hover:underline"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </Card>
      </div>
    </div>
  );
}

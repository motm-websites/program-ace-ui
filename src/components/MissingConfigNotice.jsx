import { AlertTriangle } from 'lucide-react';

// Shown only when the Supabase auth env values are absent, in place of the
// blank screen that used to appear. Purely presentational.
export default function MissingConfigNotice() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6 text-amber-500" />
        </div>
        <h1 className="text-lg font-semibold text-slate-900">Sign-in isn’t configured yet</h1>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          The app can’t reach the account service because its connection details are missing.
          Add <code className="text-slate-700">VITE_SUPABASE_URL</code> and{' '}
          <code className="text-slate-700">VITE_SUPABASE_ANON_KEY</code> to a{' '}
          <code className="text-slate-700">.env</code> file (see <code className="text-slate-700">.env.example</code>),
          then restart the dev server.
        </p>
      </div>
    </div>
  );
}

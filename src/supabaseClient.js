import { createClient } from '@supabase/supabase-js';

// Anon-key client, used only for auth (sign up/in/out, session, Google
// OAuth redirect) — never for direct table access. All data access goes
// through the backend API (api.js), which enforces per-user ownership.
// Reuses the SAME Supabase project as the rest of this repo (same
// VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY values as client/.env) — no
// second project, no second auth system.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// When the two env values are missing (e.g. a fresh checkout with no .env),
// createClient() throws at import time and the whole app renders a blank
// white screen. Fall back to a harmless placeholder so the UI still renders
// and MissingConfigNotice can explain what's missing. No behaviour change
// whenever the real values are present.
export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase = createClient(
  url || 'http://localhost:54321',
  anonKey || 'public-anon-key-placeholder'
);

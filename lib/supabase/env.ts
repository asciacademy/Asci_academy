// Public Supabase settings. Both values are safe to expose to the browser;
// data is protected by the row level security rules in supabase/migrations.
// `||` (not `??`) so an empty line like `NEXT_PUBLIC_SUPABASE_ANON_KEY=` falls through to the next option.
export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
export const SUPABASE_ANON_KEY = (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || ''
).trim();

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

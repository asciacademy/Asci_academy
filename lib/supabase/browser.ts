import { createBrowserClient } from '@supabase/ssr';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './env';

/** Browser client (signed-in user's session from cookies). Used for direct file uploads to Storage. */
export const browserSupabase = () => createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);

import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_URL } from './env';

/** Returns normalized Supabase URL + service role credentials without throwing. */
export function getServiceRoleConfig(): { url: string; serviceRoleKey: string } {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || SUPABASE_URL || '').trim();
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { url, serviceRoleKey };
}

/** True when a Supabase service-role client can be constructed safely. */
export function isServiceRoleConfigured(): boolean {
  const { url, serviceRoleKey } = getServiceRoleConfig();
  return Boolean(url && serviceRoleKey);
}

/**
 * Privileged server-only Supabase client using the Service Role key.
 * Never falls back to the anon key; fails closed if misconfigured.
 */
export function createServiceRoleClient(): SupabaseClient {
  const { url, serviceRoleKey } = getServiceRoleConfig();
  if (!url || !serviceRoleKey) {
    throw new Error('Server storage configuration error: SUPABASE_SERVICE_ROLE_KEY is missing.');
  }
  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

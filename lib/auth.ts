import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';
import type { Profile, Role } from '@/lib/types';

export class AuthError extends Error {
  status: 401 | 403;

  constructor(message: string, status: 401 | 403) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
  }
}

export type AuthMode = 'throw' | 'redirect' | 'api' | 'api-text';

export interface RequireUserOptions {
  mode?: AuthMode;
  loginPath?: string;
  next?: string;
  requireOnboarded?: boolean;
  onboardingPath?: string;
  fetchProfile?: boolean;
  allowBanned?: boolean;
}

export interface RequireRoleOptions extends RequireUserOptions {
  forbiddenRedirect?: string;
}

export type VerifiedUserContext = {
  ok: true;
  supabase: SupabaseClient;
  user: User;
  userId: string;
  email: string | null;
  role: Role;
  rawRole: string;
  profile: Profile | null;
};

export type ApiAuthFailure = {
  ok: false;
  response: NextResponse;
};

async function hasAuthCookie(): Promise<boolean> {
  try {
    const store = await cookies();
    if (typeof store?.getAll !== 'function') return false;
    return store.getAll().some((c) => c.name.startsWith('sb-') || c.name.includes('-auth-token'));
  } catch {
    return false;
  }
}

export function normalizeRole(raw: unknown): Role {
  const r = String(raw ?? 'student').toLowerCase().trim();
  if (r === 'admin' || r === 'super_admin' || r === 'superadmin') return 'admin';
  if (r === 'employer') return 'employer';
  if (r === 'instructor') return 'instructor';
  return 'student';
}

function normalizeProfile(row: Record<string, unknown> | null): (Profile & { is_banned?: boolean; rawRole?: string }) | null {
  if (!row) return null;
  const rawRole = String(row.role ?? 'student');
  const role = normalizeRole(rawRole);
  const fullName = (row.full_name as string | null) ?? (row.name as string | null) ?? null;
  // Profiles created before the onboarding flag existed default to onboarded when a name is present
  const onboarded = typeof row.onboarded === 'boolean' ? row.onboarded : Boolean(fullName);
  return {
    ...(row as unknown as Profile),
    role,
    rawRole,
    full_name: fullName,
    onboarded,
    skills: Array.isArray(row.skills) ? (row.skills as string[]) : [],
  };
}

/** Queries profiles row while remaining compatible with mocks that implement only .single() or .maybeSingle(). */
async function fetchProfileRow(
  supabase: SupabaseClient,
  userId: string
): Promise<{ row: Record<string, unknown> | null; error: unknown }> {
  try {
    const query = supabase.from('profiles').select('*').eq('id', userId) as unknown as {
      maybeSingle?: () => Promise<{ data: Record<string, unknown> | null; error: unknown }>;
      single?: () => Promise<{ data: Record<string, unknown> | null; error: unknown }>;
    };
    const res =
      typeof query.maybeSingle === 'function'
        ? await query.maybeSingle()
        : typeof query.single === 'function'
          ? await query.single()
          : { data: null, error: null };
    return { row: res?.data ?? null, error: res?.error ?? null };
  } catch (err) {
    return { row: null, error: err };
  }
}

function buildLoginRedirect(loginPath: string, next?: string): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return loginPath;
  const sep = loginPath.includes('?') ? '&' : '?';
  return `${loginPath}${sep}next=${encodeURIComponent(next)}`;
}

function unauthorizedFailure(options: RequireUserOptions): ApiAuthFailure {
  const mode = options.mode ?? 'throw';
  if (mode === 'redirect') {
    redirect(buildLoginRedirect(options.loginPath ?? '/auth/login', options.next));
  }
  if (mode === 'api-text') {
    return { ok: false, response: new NextResponse('Unauthorized', { status: 401 }) };
  }
  if (mode === 'api') {
    return { ok: false, response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }
  throw new AuthError('Unauthorized: Not authenticated', 401);
}

function forbiddenFailure(options: RequireRoleOptions, message = 'Forbidden'): ApiAuthFailure {
  const mode = options.mode ?? 'throw';
  if (mode === 'redirect') {
    redirect(options.forbiddenRedirect ?? '/');
  }
  if (mode === 'api-text') {
    return { ok: false, response: new NextResponse('Forbidden', { status: 403 }) };
  }
  if (mode === 'api') {
    return { ok: false, response: NextResponse.json({ error: message }, { status: 403 }) };
  }
  throw new AuthError(`Unauthorized: ${message}`, 403);
}

/** Lightweight check for signed-in state without hitting the profiles table when signed out. */
export const getViewerId = cache(async () => {
  if (!(await hasAuthCookie())) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data?.user?.id ?? null;
});

/** The signed-in user and their profile, fetched once per request. */
export const getSession = cache(async () => {
  const supabase = await createClient();
  if (!(await hasAuthCookie())) return { supabase, userId: null, profile: null };
  const { data, error } = await supabase.auth.getUser();
  if (error) return { supabase, userId: null, profile: null };
  const userId = data?.user?.id ?? null;
  if (!userId) return { supabase, userId: null, profile: null };
  const { row, error: profileError } = await fetchProfileRow(supabase, userId);
  if (profileError) return { supabase, userId, profile: null };
  return { supabase, userId, profile: normalizeProfile(row) };
});

/**
 * Shared server-side authentication guard for every private page, API route, and Server Action.
 * Verifies the user strictly with Supabase Auth (never trusts unverified cookies or client input).
 */
export async function requireUser(options: RequireUserOptions & { mode: 'api' | 'api-text' }): Promise<VerifiedUserContext | ApiAuthFailure>;
export async function requireUser(options?: RequireUserOptions): Promise<VerifiedUserContext>;
export async function requireUser(options: RequireUserOptions = {}): Promise<VerifiedUserContext | ApiAuthFailure> {
  let supabase: SupabaseClient;
  let user: User | null = null;
  let authError: unknown = null;

  try {
    supabase = await createClient();
    const res = await supabase.auth.getUser();
    user = res.data?.user ?? null;
    authError = res.error ?? null;
  } catch {
    return unauthorizedFailure(options);
  }

  if (authError || !user) {
    return unauthorizedFailure(options);
  }

  let profile: (Profile & { is_banned?: boolean; rawRole?: string }) | null = null;
  if (options.fetchProfile !== false) {
    const { row, error: profileError } = await fetchProfileRow(supabase, user.id);
    if (profileError) {
      profile = null;
    } else {
      profile = normalizeProfile(row);
    }
  }

  if (!options.allowBanned && profile?.is_banned === true) {
    return forbiddenFailure(options, 'Account is suspended');
  }

  if (options.mode === 'redirect' && options.requireOnboarded) {
    if (!profile || !profile.onboarded) {
      redirect(options.onboardingPath ?? '/onboarding');
    }
  }

  const rawRole = profile?.rawRole ?? String((user.app_metadata as Record<string, unknown> | undefined)?.role ?? 'student');
  const role = profile?.role ?? normalizeRole(rawRole);

  return {
    ok: true,
    supabase,
    user,
    userId: user.id,
    email: user.email ?? profile?.email ?? null,
    role,
    rawRole,
    profile,
  };
}

/**
 * Shared server-side RBAC guard for admin, studio (instructor), and employer resources.
 * Fails closed on auth errors, profile lookup errors, or missing/disallowed roles.
 */
export async function requireRole(
  allowedRoles: Role | readonly Role[],
  options: RequireRoleOptions & { mode: 'api' | 'api-text' }
): Promise<VerifiedUserContext | ApiAuthFailure>;
export async function requireRole(
  allowedRoles: Role | readonly Role[],
  options?: RequireRoleOptions
): Promise<VerifiedUserContext>;
export async function requireRole(
  allowedRoles: Role | readonly Role[],
  options: RequireRoleOptions = {}
): Promise<VerifiedUserContext | ApiAuthFailure> {
  const allowed = (Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]) as Role[];

  let supabase: SupabaseClient;
  let user: User | null = null;
  let authError: unknown = null;

  try {
    supabase = await createClient();
    const res = await supabase.auth.getUser();
    user = res.data?.user ?? null;
    authError = res.error ?? null;
  } catch {
    return unauthorizedFailure(options);
  }

  if (authError || !user) {
    return unauthorizedFailure(options);
  }

  // Must successfully look up the DB profile to confirm role (never rely on stale metadata or cookies)
  const { row, error: profileError } = await fetchProfileRow(supabase, user.id);
  if (profileError || !row) {
    return forbiddenFailure(options, 'Insufficient permissions');
  }

  const profile = normalizeProfile(row);
  if (!profile) {
    return forbiddenFailure(options, 'Insufficient permissions');
  }

  if (!options.allowBanned && profile.is_banned === true) {
    return forbiddenFailure(options, 'Account is suspended');
  }

  if (!allowed.includes(profile.role)) {
    return forbiddenFailure(options, 'Insufficient permissions');
  }

  if (options.mode === 'redirect' && options.requireOnboarded && !profile.onboarded) {
    redirect(options.onboardingPath ?? '/onboarding');
  }

  return {
    ok: true,
    supabase,
    user,
    userId: user.id,
    email: user.email ?? profile.email ?? null,
    role: profile.role,
    rawRole: profile.rawRole ?? profile.role,
    profile,
  };
}

/** Use in dashboard pages: guarantees a signed-in, onboarded user (optionally with a given role). */
export async function requireProfile(roles?: Role[]) {
  const auth = roles?.length
    ? await requireRole(roles, {
        mode: 'redirect',
        loginPath: '/auth/login',
        requireOnboarded: true,
        forbiddenRedirect: '/dashboard',
      })
    : await requireUser({
        mode: 'redirect',
        loginPath: '/auth/login',
        requireOnboarded: true,
      });

  if (!auth.profile) {
    redirect('/onboarding');
  }

  return { supabase: auth.supabase, profile: auth.profile };
}

/** The site's own origin, for auth email links and OAuth callbacks. */
export async function getOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

/** Only allow redirects to paths on this site. */
export function safeNext(next: unknown, fallback = '/dashboard') {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : fallback;
}

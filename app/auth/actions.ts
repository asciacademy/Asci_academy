'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { supabaseConfigured } from '@/lib/supabase/env';
import { getOrigin, safeNext } from '@/lib/auth';

export type AuthState = { error?: string; message?: string; sentTo?: string; email?: string } | null;

const NOT_CONFIGURED: AuthState = {
  error: "Supabase isn't connected yet. Add your project URL and anon key to app/.env.local, then restart the dev server.",
};
const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

async function callbackUrl(next: string) {
  return `${await getOrigin()}/auth/callback?next=${encodeURIComponent(next)}`;
}

export async function signInWithPassword(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const supabase = await createClient();
  const email = str(form, 'email');
  const { error } = await supabase.auth.signInWithPassword({ email, password: String(form.get('password') ?? '') });
  if (error) return { email, error: error.message === 'Invalid login credentials' ? 'That email and password don’t match.' : error.message };
  redirect(safeNext(form.get('next')));
}

export async function signUp(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const password = String(form.get('password') ?? '');
  if (password.length < 8) return { email: str(form, 'email'), error: 'Use at least 8 characters for your password.' };
  const role = str(form, 'as') === 'employer' ? 'employer' : 'student';
  const next = role === 'employer' ? '/onboarding/employer' : '/onboarding/student';
  const email = str(form, 'email');
  const fullName = str(form, 'full_name');
  const supabase = await createClient();
  const { data: settings } = await supabase.from('site_settings').select('signups_open').maybeSingle();
  if (settings && !settings.signups_open) return { email, error: 'New sign-ups are paused right now. Please check back soon.' };
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: await callbackUrl(next), data: { full_name: fullName, role } },
  });
  if (error) return { email, error: error.message };
  if (data.session) redirect(next);
  redirect(`/auth/verify?email=${encodeURIComponent(email)}&role=${role}&next=${encodeURIComponent(next)}`);
}

export async function resendVerificationEmail(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const email = str(form, 'email');
  const next = safeNext(form.get('next'), '/onboarding');
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email,
    options: { emailRedirectTo: await callbackUrl(next) },
  });
  if (error) return { email, error: error.message };
  return { email, message: `Verification email resent to ${email}. Please check your inbox and spam folder.` };
}

export async function sendEmailCode(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const email = str(form, 'email');
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, emailRedirectTo: await callbackUrl(safeNext(form.get('next'))) },
  });
  if (error) return { email, error: error.message };
  return { sentTo: email, message: `We emailed a sign-in code to ${email}. Enter it below, or click the link in the email.` };
}

export async function verifyEmailCode(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const email = str(form, 'email');
  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ email, token: str(form, 'token'), type: 'email' });
  if (error) return { sentTo: email, error: 'That code is wrong or has expired. Try again or request a new one.' };
  redirect(safeNext(form.get('next')));
}

export async function signInWithProvider(form: FormData) {
  const provider = str(form, 'provider');
  if (!supabaseConfigured) redirect('/auth/login?error=config');
  if (provider !== 'google' && provider !== 'github') redirect('/auth/login?error=provider');
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: await callbackUrl(safeNext(form.get('next'))) },
  });
  if (error || !data.url) redirect('/auth/login?error=provider');
  redirect(data.url);
}

export async function sendPasswordReset(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(str(form, 'email'), {
    redirectTo: await callbackUrl('/auth/update-password'),
  });
  if (error) return { error: error.message };
  return { message: 'If that email has an account, a reset link is on its way.' };
}

export async function updatePassword(_: AuthState, form: FormData): Promise<AuthState> {
  if (!supabaseConfigured) return NOT_CONFIGURED;
  const password = String(form.get('password') ?? '');
  if (password.length < 8) return { error: 'Use at least 8 characters for your password.' };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: error.message };
  redirect('/dashboard');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}

import Link from 'next/link';
import AuthShell from '../AuthShell';
import { Divider, LoginForms, SocialButtons } from '../forms';
import { Notice } from '@/components/ui';
import { safeNext } from '@/lib/auth';

export const metadata = {
  title: 'Log In',
  description: 'Sign in to your ASCI Academy student or employer workspace.',
};

const ERRORS: Record<string, string> = {
  link: 'That sign-in link is invalid or has expired. Please try again.',
  provider: 'We couldn’t start that sign-in. Check that the provider is enabled in Supabase.',
  config: 'Authentication service is not configured yet.',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next: rawNext, error } = await searchParams;
  const next = safeNext(rawNext);

  return (
    <AuthShell
      title="Sign in"
      subtitle={
        <span>
          New here?{' '}
          <Link href="/auth/signup/student" className="font-semibold text-blue hover:underline">
            Create a student account
          </Link>{' '}
          or{' '}
          <Link href="/auth/signup/employer" className="font-semibold text-navy hover:underline">
            hire with ASCI
          </Link>
        </span>
      }
      panelTitle="Continue where you left off."
      panelDescription="Your courses, saved progress, application tracker, and upcoming mentor sessions are ready."
    >
      {error && ERRORS[error] && (
        <div className="mb-5">
          <Notice tone="error">{ERRORS[error]}</Notice>
        </div>
      )}

      <SocialButtons next={next} />
      <Divider>or sign in with email</Divider>
      <LoginForms next={next} />
    </AuthShell>
  );
}

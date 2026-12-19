import Link from 'next/link';
import AuthShell, { RoleSwitch } from '../../AuthShell';
import { Divider, SocialButtons, StudentSignupForm } from '../../forms';
import { safeNext } from '@/lib/auth';

export const metadata = {
  title: 'Student Sign Up',
  description: 'Join ASCI Academy to learn software engineering, practice coding problems, and track applications.',
};

export default async function StudentSignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next: rawNext } = await searchParams;
  const returnTo = rawNext ? safeNext(rawNext) : undefined;
  const postSignup = returnTo && returnTo !== '/dashboard'
    ? `/onboarding/student?next=${encodeURIComponent(returnTo)}`
    : '/onboarding/student';
  const loginHref = returnTo && returnTo !== '/dashboard'
    ? `/auth/login?next=${encodeURIComponent(returnTo)}`
    : '/auth/login';

  return (
    <AuthShell
      title="Create your account"
      subtitle={
        <span>
          Already registered?{' '}
          <Link href={loginHref} className="font-semibold text-[var(--ds-primary)] hover:underline">
            Sign in
          </Link>
        </span>
      }
      panelBadge="For students"
      panelTitle="Build verifiable engineering skills and land your first role."
    >
      <RoleSwitch active="student" next={returnTo && returnTo !== '/dashboard' ? returnTo : undefined} />
      <SocialButtons next={postSignup} />
      <Divider>or sign up with email</Divider>
      <StudentSignupForm next={postSignup} />
    </AuthShell>
  );
}

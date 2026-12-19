import Link from 'next/link';
import AuthShell, { RoleSwitch } from '../../AuthShell';
import { Divider, SocialButtons, EmployerSignupForm } from '../../forms';
import { safeNext } from '@/lib/auth';

export const metadata = {
  title: 'Employer Sign Up',
  description: 'Post internships, jobs, hackathons and competitions on ASCI Academy and review applicants in one place.',
};

export default async function EmployerSignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next: rawNext } = await searchParams;
  const returnTo = rawNext ? safeNext(rawNext) : undefined;
  const postSignup = returnTo && returnTo !== '/dashboard'
    ? `/onboarding/employer?next=${encodeURIComponent(returnTo)}`
    : '/onboarding/employer';
  const loginHref = returnTo && returnTo !== '/dashboard'
    ? `/auth/login?next=${encodeURIComponent(returnTo)}`
    : '/auth/login';

  return (
    <AuthShell
      title="Hire with ASCI"
      panelPoints={[
        'Post internships, jobs, hackathons, or competitions',
        'Review applicants and verified portfolios in one view',
        'Receive notifications when candidates apply',
      ]}
      subtitle={
        <span>
          Already have an employer account?{' '}
          <Link href={loginHref} className="font-semibold text-[var(--ds-primary)] hover:underline">
            Sign in
          </Link>
        </span>
      }
      panelBadge="For employers"
      panelTitle="Hire student builders by what they have shipped."
    >
      <RoleSwitch active="employer" next={returnTo && returnTo !== '/dashboard' ? returnTo : undefined} />
      <SocialButtons next={postSignup} />
      <Divider>or sign up with company email</Divider>
      <EmployerSignupForm next={postSignup} />
    </AuthShell>
  );
}

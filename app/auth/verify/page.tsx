import Link from 'next/link';
import AuthShell from '../AuthShell';
import { VerifyEmailForm } from '../forms';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Verify Your Email',
  description: 'Enter your verification code or follow the link sent to your inbox to activate your account.',
};

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; next?: string; role?: string }>;
}) {
  const params = await searchParams;
  const email = params.email || 'your email address';
  const role = params.role === 'employer' ? 'employer' : 'student';
  const next = params.next || (role === 'employer' ? '/onboarding/employer' : '/onboarding/student');

  return (
    <AuthShell
      title="Verify your email"
      subtitle="We sent a 6-digit security code and a direct confirmation link to your email."
      panelBadge="Email verification"
      panelTitle="Confirm your email to activate your workspace."
      panelDescription="Check your inbox for the 6-digit verification code or click the confirmation link directly."
    >
      <VerifyEmailForm email={email} next={next} />

      <div className="mt-6 border-t border-line pt-5 text-center">
        <Link
          href="/auth/signup"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy-muted transition-colors hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Wrong email? Register again</span>
        </Link>
      </div>
    </AuthShell>
  );
}

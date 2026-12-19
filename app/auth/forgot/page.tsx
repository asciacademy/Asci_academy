import Link from 'next/link';
import AuthShell from '../AuthShell';
import { ForgotForm } from '../forms';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Reset Password',
  description: 'Request a password reset link for your ASCI Academy account.',
};

export default function ForgotPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email you signed up with and we will send a password reset link."
      panelBadge="Account recovery"
      panelTitle="Securely recover access to your account."
      panelDescription="Reset links expire automatically and never expose your existing credentials."
    >
      <ForgotForm />

      <div className="mt-6 border-t border-line pt-5 text-center">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy transition-colors hover:text-blue"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to sign in</span>
        </Link>
      </div>
    </AuthShell>
  );
}

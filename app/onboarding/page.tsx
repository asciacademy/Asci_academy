import { redirect } from 'next/navigation';
import { getSession, safeNext } from '@/lib/auth';

export const metadata = {
  title: 'Onboarding',
};

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ as?: string; role?: string; next?: string }>;
}) {
  const params = await searchParams;
  const next = params.next ? safeNext(params.next) : undefined;
  const qs = next && next !== '/dashboard' ? `?next=${encodeURIComponent(next)}` : '';

  const { userId, profile } = await getSession();
  if (!userId) redirect(`/auth/login${qs}`);
  if (profile?.onboarded) redirect(next || '/dashboard');

  const requestedRole = params.as || params.role;

  if (requestedRole === 'employer' || profile?.role === 'employer') {
    redirect(`/onboarding/employer${qs}`);
  }

  if (requestedRole === 'student') {
    redirect(`/onboarding/student${qs}`);
  }

  redirect(`/onboarding/role${qs}`);
}

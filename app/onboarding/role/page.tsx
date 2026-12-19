import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import OnboardingShell from '../OnboardingShell';
import RoleSelectionForm from '../RoleSelectionForm';

export const metadata = {
  title: 'Choose Your Role',
  description: 'Select whether you are joining ASCI Academy as a student or an employer.',
};

export default async function RoleSelectionPage({
  searchParams,
}: {
  searchParams: Promise<{ as?: string }>;
}) {
  const { userId, profile } = await getSession();
  if (!userId) redirect('/auth/login');
  if (profile?.onboarded) redirect('/dashboard');

  const params = await searchParams;
  const defaultRole = params.as === 'employer' || profile?.role === 'employer' ? 'employer' : 'student';

  return (
    <OnboardingShell
      currentStep={1}
      stepTitle="How will you use ASCI Academy?"
      stepDescription="Select your primary platform role. This customizes your dashboard tools, recommendation feeds, and recruitment capabilities."
    >
      <RoleSelectionForm defaultRole={defaultRole} />
    </OnboardingShell>
  );
}

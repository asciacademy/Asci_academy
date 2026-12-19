import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import OnboardingShell from '../OnboardingShell';
import CompleteOnboardingCard from '../CompleteOnboardingCard';

export const metadata = {
  title: 'Profile Ready',
  description: 'Your ASCI Academy workspace is configured and ready for launch.',
};

export default async function OnboardingCompletePage() {
  const { userId, profile, supabase } = await getSession();
  if (!userId) redirect('/auth/login');
  if (profile?.onboarded) redirect('/dashboard');

  let orgName = '';
  if (profile?.organization_id) {
    const { data: org } = await supabase
      .from('organizations')
      .select('name')
      .eq('id', profile.organization_id)
      .single();
    if (org) orgName = org.name ?? '';
  }

  return (
    <OnboardingShell
      currentStep={3}
      role={profile?.role === 'employer' ? 'employer' : 'student'}
      stepTitle="Ready to Launch!"
      stepDescription="Review your configured details and enter your ASCI Academy workspace."
    >
      <CompleteOnboardingCard
        role={profile?.role === 'employer' ? 'employer' : 'student'}
        fullName={profile?.full_name || ''}
        college={profile?.college || ''}
        headline={profile?.headline || ''}
        skillsCount={profile?.skills?.length || 0}
        orgName={orgName}
      />
    </OnboardingShell>
  );
}

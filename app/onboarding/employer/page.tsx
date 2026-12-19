import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import OnboardingShell from '../OnboardingShell';
import EmployerOnboardingForm from '../EmployerOnboardingForm';

export const metadata = {
  title: 'Employer Organization Setup',
  description: 'Set up your company profile, industry, website, and verification details to hire top student developers.',
};

export default async function EmployerOnboardingPage() {
  const { userId, profile, supabase } = await getSession();
  if (!userId) redirect('/auth/login');
  if (profile?.onboarded) redirect('/dashboard');

  // If user already has an organization linked, fetch its details
  let orgName = '';
  let orgWebsite = '';
  let orgLocation = '';
  if (profile?.organization_id) {
    const { data: org } = await supabase
      .from('organizations')
      .select('name, website, location')
      .eq('id', profile.organization_id)
      .single();
    if (org) {
      orgName = org.name ?? '';
      orgWebsite = org.website ?? '';
      orgLocation = org.location ?? '';
    }
  }

  return (
    <OnboardingShell
      currentStep={2}
      role="employer"
      stepTitle="Set up your Hiring Organization"
      stepDescription="Configure your company identity, industry focus, and official verification details so university talent can discover and apply to your roles."
    >
      <EmployerOnboardingForm
        initialName={profile?.full_name || ''}
        initialEmail={profile?.email || ''}
        initialOrgName={orgName}
        initialWebsite={orgWebsite}
        initialLocation={orgLocation || profile?.location || ''}
      />
    </OnboardingShell>
  );
}

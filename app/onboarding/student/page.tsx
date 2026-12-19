import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import OnboardingShell from '../OnboardingShell';
import StudentOnboardingForm from '../StudentOnboardingForm';

export const metadata = {
  title: 'Student Profile Setup',
  description: 'Complete your student profile with your education, skills, interests, and career goals.',
};

export default async function StudentOnboardingPage() {
  const { userId, profile } = await getSession();
  if (!userId) redirect('/auth/login');
  if (profile?.onboarded) redirect('/dashboard');

  return (
    <OnboardingShell
      currentStep={2}
      role="student"
      stepTitle="Set up your Student Profile"
      stepDescription="Tell us about your university, technical skills, and career interests so Axel can recommend the best internships and hackathons for you."
    >
      <StudentOnboardingForm
        initialName={profile?.full_name || ''}
        initialEmail={profile?.email || ''}
        initialCollege={profile?.college || ''}
        initialGradYear={profile?.graduation_year || 2026}
        initialSkills={profile?.skills || []}
      />
    </OnboardingShell>
  );
}

import { PageHeader } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import ProfileForm from './ProfileForm';

export const metadata = { title: 'Profile' };

export default async function ProfilePage() {
  const { profile } = await requireProfile();
  const isStudent = profile.role === 'student';
  return (
    <>
      <PageHeader
        handwrittenBadge={isStudent ? 'Candidate profile' : 'Account'}
        title={isStudent ? 'Your profile' : 'Account details'}
        subtitle={isStudent ? 'This is attached to every application you send. Changes save to all future applications.' : 'Your personal details on ASCI Academy.'}
      />
      <ProfileForm p={profile} />
    </>
  );
}

import { ButtonLink, EmptyState, PageHeader } from '@/components/ui';
import ListingForm from '../../ListingForm';
import { requireProfile } from '@/lib/auth';

export const metadata = { title: 'Post a listing' };

export default async function NewListingPage() {
  const { profile } = await requireProfile(['employer']);
  if (!profile.organization_id) {
    return <EmptyState title="Create your organisation first" action={<ButtonLink href="/dashboard/employer/organization" variant="primary">Set up organisation</ButtonLink>} />;
  }
  return (
    <>
      <PageHeader title="Post a listing" subtitle="Fill in what you can — you can save a draft and come back later." />
      <ListingForm />
    </>
  );
}

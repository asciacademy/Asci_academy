import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/ui';
import ListingForm from '../../../ListingForm';
import { requireProfile } from '@/lib/auth';
import type { Opportunity } from '@/lib/types';

export const metadata = { title: 'Edit listing' };

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile(['employer']);
  const { data } = await supabase.from('opportunities').select('*').eq('id', id).eq('organization_id', profile.organization_id ?? '').maybeSingle();
  const opp = data as Opportunity | null;
  if (!opp) notFound();
  return (
    <>
      <Link href={`/dashboard/employer/listings/${opp.id}`} className="text-[13.5px] font-medium text-navy-muted hover:text-navy">← Back to listing</Link>
      <div className="mt-3"><PageHeader title="Edit listing" /></div>
      <ListingForm opp={opp} />
    </>
  );
}

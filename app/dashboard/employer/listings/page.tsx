import Link from 'next/link';
import {
  PlusCircle, Users, ExternalLink, Edit3, Briefcase,
  Clock, CheckCircle2, AlertCircle, FileText, ChevronRight
} from 'lucide-react';
import {
  ButtonLink, Card, EmptyState, PageHeader,
  StatusBadge, formatDate
} from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { KIND_META, type Opportunity } from '@/lib/types';

export const metadata = { title: 'My Listings' };

export default async function EmployerListingsPage() {
  const { supabase, profile } = await requireProfile(['employer']);

  if (!profile.organization_id) {
    return (
      <EmptyState
        title="Set up your organization first"
        action={
          <ButtonLink href="/dashboard/employer/organization" variant="primary">
            Set up Organization
          </ButtonLink>
        }
      >
        You must create an organization profile before you can post or manage listings.
      </EmptyState>
    );
  }

  const { data } = await supabase
    .from('opportunities')
    .select('*, applications(count)')
    .eq('organization_id', profile.organization_id)
    .order('created_at', { ascending: false });

  const listings = (data ?? []) as (Opportunity & { applications: { count: number }[] })[];

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>My Listings</span>
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[13px] border border-blue/20">
              {listings.length} Total
            </span>
          </span>
        }
        subtitle="Manage open roles, monitor review status, and evaluate candidate applications."
        action={
          <ButtonLink href="/dashboard/employer/listings/new" variant="primary" className="shadow-soft-sm">
            <PlusCircle className="h-4 w-4 mr-1 inline" /> Post a Listing
          </ButtonLink>
        }
      />

      {listings.length === 0 ? (
        <EmptyState
          title="No listings created yet"
          action={
            <ButtonLink href="/dashboard/employer/listings/new" variant="primary">
              Post Your First Listing
            </ButtonLink>
          }
        >
          Post internships, full-time jobs, hackathons, or student competitions. Each listing is verified by our team before going live.
        </EmptyState>
      ) : (
        <Card className="overflow-hidden bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-[14px]">
              <thead className="border-b border-ink/10 bg-paper-50 text-[12px] font-bold uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Listing Title</th>
                  <th scope="col" className="px-4 py-3.5">Status</th>
                  <th scope="col" className="px-4 py-3.5">Applicants</th>
                  <th scope="col" className="px-4 py-3.5">Deadline</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {listings.map((l) => {
                  const applicantCount = l.applications?.[0]?.count ?? 0;
                  return (
                    <tr key={l.id} className="hover:bg-paper-50 transition-colors">
                      <td className="px-5 py-4">
                        <Link
                          href={`/dashboard/employer/listings/${l.id}`}
                          className="font-bold text-[15px] text-ink hover:text-blue transition-colors block"
                        >
                          {l.title}
                        </Link>
                        <div className="mt-1 flex items-center gap-2 text-[12px] text-muted">
                          <span className="pill-tag text-[11px] py-0">{KIND_META[l.kind].label}</span>
                          {l.mode && <span>{l.mode}</span>}
                          {l.compensation && <span>· {l.compensation}</span>}
                        </div>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <StatusBadge status={l.status} />
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <Link
                          href={`/dashboard/employer/listings/${l.id}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-soft text-blue font-bold text-[13px] hover:bg-blue hover:text-white transition-colors"
                        >
                          <Users className="h-3.5 w-3.5" />
                          <span>{applicantCount} Candidate{applicantCount === 1 ? '' : 's'}</span>
                        </Link>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap text-muted text-[13px]">
                        {formatDate(l.deadline) || 'No deadline'}
                      </td>

                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/dashboard/employer/listings/${l.id}/edit`}
                            className="p-1.5 rounded-lg border border-ink/15 hover:bg-paper text-muted hover:text-ink"
                            title="Edit Listing"
                          >
                            <Edit3 className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/dashboard/employer/listings/${l.id}`}
                            className="doodle-btn doodle-btn-sm"
                          >
                            Pipeline →
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  );
}

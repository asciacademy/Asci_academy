import { ConfirmButton } from '@/components/forms';
import { Card, Chip, OrgMark, PageHeader, formatDate } from '@/components/ui';
import { setOrgVerified } from '../../actions';
import { requireProfile } from '@/lib/auth';
import type { Organization } from '@/lib/types';
import { Building2, ShieldCheck, CheckCircle2, AlertCircle, ExternalLink, MapPin } from 'lucide-react';

export const metadata = { title: 'Manage Organizations' };

export default async function AdminOrganizationsPage() {
  const { supabase } = await requireProfile(['admin']);
  const { data } = await supabase
    .from('organizations')
    .select('*, opportunities(count)')
    .order('verified')
    .order('created_at', { ascending: false });

  const orgs = (data ?? []) as (Organization & { opportunities: { count: number }[] })[];
  const unverifiedCount = orgs.filter((o) => !o.verified).length;

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Organizations Management</span>
            {unverifiedCount > 0 && (
              <span className="pill-tag bg-coral-soft text-coral font-bold text-[13px] border border-coral/30">
                {unverifiedCount} Unverified
              </span>
            )}
          </span>
        }
        subtitle="Verify company identity and website authenticity. Verified organizations receive a badge across candidate listings."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {orgs.map((o) => (
          <Card key={o.id} className="p-5 bg-white shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <OrgMark text={o.logo_text} className="h-12 w-12 text-[15px]" />
                  <div className="min-w-0">
                    <p className="font-extrabold text-[17px] text-ink leading-tight truncate">
                      {o.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-muted flex items-center gap-1">
                      {o.location && <span>{o.location} · </span>}
                      <span>{o.opportunities?.[0]?.count ?? 0} listings</span>
                    </p>
                  </div>
                </div>

                {o.verified ? (
                  <span className="pill-tag bg-mint-soft text-mint-dark font-bold text-[11px] border border-mint-dark/20 shrink-0">
                    <ShieldCheck className="h-3 w-3 inline mr-0.5" /> Verified
                  </span>
                ) : (
                  <span className="pill-tag bg-sun-soft text-ink font-bold text-[11px] border border-sun-dark/20 shrink-0">
                    <AlertCircle className="h-3 w-3 inline mr-0.5" /> Unverified
                  </span>
                )}
              </div>

              {o.description && (
                <p className="mt-3 text-[13.5px] text-ink-soft leading-relaxed line-clamp-3">
                  {o.description}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-ink/10 flex items-center justify-between gap-3">
              {o.website ? (
                <a
                  href={o.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-bold text-blue hover:underline flex items-center gap-1 truncate max-w-[180px]"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" /> {o.website.replace(/^https?:\/\//, '')}
                </a>
              ) : (
                <span className="text-[12px] text-muted">No website link</span>
              )}

              <form action={setOrgVerified}>
                <input type="hidden" name="id" value={o.id} />
                <input type="hidden" name="verified" value={o.verified ? '0' : '1'} />
                <ConfirmButton
                  variant={o.verified ? 'default' : 'primary'}
                  size="sm"
                  className={!o.verified ? 'shadow-soft-sm' : ''}
                >
                  {o.verified ? 'Remove Verification' : 'Verify Organization'}
                </ConfirmButton>
              </form>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

import { ActionForm, SubmitButton } from '@/components/forms';
import { Card, Field, Input, Notice, OrgMark, PageHeader, Textarea } from '@/components/ui';
import { createOrganization, updateOrganization } from '../../actions';
import { requireProfile } from '@/lib/auth';
import type { Organization } from '@/lib/types';
import { Building2, Globe, MapPin, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

export const metadata = { title: 'Organization Profile' };

export default async function OrganizationPage() {
  const { supabase, profile } = await requireProfile(['employer']);
  let org: Organization | null = null;

  if (profile.organization_id) {
    const { data } = await supabase.from('organizations').select('*').eq('id', profile.organization_id).single();
    org = data as Organization | null;
  }

  return (
    <>
      <PageHeader
        title="Organization Profile"
        subtitle="This profile is presented to students across all published listings, search results, and applicant communications."
      />

      <div className="mb-6">
        {org && (org.verified ? (
          <div className="p-4 rounded-xl border border-mint-dark/30 bg-mint-soft text-mint-dark flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0" />
            <div>
              <p className="font-bold text-[14px]">Verified Organization</p>
              <p className="text-[12.5px] opacity-90">Your organization has been checked and verified by the ASCI team. A verification badge appears on all your listings.</p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl border border-sun-dark/30 bg-sun-soft text-ink flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-sun-dark shrink-0" />
            <div>
              <p className="font-bold text-[14px]">Verification Pending</p>
              <p className="text-[12.5px] text-ink-soft">Our moderation team is reviewing your organization. You can post and draft listings right now; they will go live once verified.</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px] items-start">
        {/* Main Settings Form */}
        <Card className="bg-white p-6 sm:p-8 shadow-sm">
          <ActionForm action={org ? updateOrganization : createOrganization} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-[1fr_160px]">
              <Field label="Organization Name" htmlFor="name" required hint="Legal entity or brand name">
                <Input
                  id="name"
                  name="name"
                  defaultValue={org?.name}
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="e.g. Acme Technologies"
                />
              </Field>

              {org && (
                <Field label="Initials (Monogram)" htmlFor="logo_text" hint="Max 4 letters">
                  <Input
                    id="logo_text"
                    name="logo_text"
                    defaultValue={org.logo_text ?? ''}
                    maxLength={4}
                    placeholder="e.g. ACME"
                  />
                </Field>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Website URL" htmlFor="website" hint="Official homepage or careers page">
                <Input
                  id="website"
                  name="website"
                  type="url"
                  placeholder="https://acme.com"
                  defaultValue={org?.website ?? ''}
                />
              </Field>

              <Field label="Headquarters / Location" htmlFor="location" hint="City or Primary Office">
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g. Bengaluru, India"
                  defaultValue={org?.location ?? ''}
                />
              </Field>
            </div>

            <Field
              label="About Organization"
              htmlFor="description"
              hint="Mission, industry focus, and team culture (up to 4,000 characters)"
            >
              <Textarea
                id="description"
                name="description"
                rows={6}
                defaultValue={org?.description ?? ''}
                maxLength={4000}
                placeholder="Share your company vision, product suite, and what makes working at your organization rewarding..."
              />
            </Field>

            <div className="pt-2">
              <SubmitButton variant="primary" className="shadow-soft-sm px-6">
                {org ? 'Save Organization Changes' : 'Create Organization'}
              </SubmitButton>
            </div>
          </ActionForm>
        </Card>

        {/* Live Preview Card */}
        <aside className="space-y-4">
          <div className="text-[13px] font-bold text-muted uppercase tracking-wider">
            Live Preview on Opportunities
          </div>

          <div className="doodle-card p-5 bg-white shadow-sm border border-ink/15 space-y-3">
            <div className="flex items-center gap-3">
              <OrgMark text={org?.logo_text || org?.name?.slice(0, 2) || 'OR'} className="h-12 w-12 text-[16px]" />
              <div className="min-w-0">
                <p className="font-extrabold text-[16px] text-ink truncate">
                  {org?.name || 'Your Company Name'}
                </p>
                <p className="text-[12px] text-muted flex items-center gap-1">
                  {org?.verified && <CheckCircle2 className="h-3.5 w-3.5 text-blue" />}
                  <span>{org?.location || 'Location'}</span>
                </p>
              </div>
            </div>

            <p className="text-[13px] text-ink-soft line-clamp-3 leading-relaxed">
              {org?.description || 'Your organization description will appear here for candidates applying to your listings.'}
            </p>

            {org?.website && (
              <p className="text-[12px] text-blue font-bold truncate">
                {org.website}
              </p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

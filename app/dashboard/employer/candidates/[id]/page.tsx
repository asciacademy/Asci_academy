import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft, User, GraduationCap, MapPin, Calendar, FileText,
  Github, Linkedin, Globe, Mail, Sparkles, CheckCircle2, Clock,
  MessageSquare, Briefcase, ChevronRight, AlertCircle, ShieldCheck
} from 'lucide-react';
import { ButtonLink, Card, Chip, EmptyState, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { ActionForm, SubmitButton } from '@/components/forms';
import { updateApplication } from '../../../actions';
import { requireProfile } from '@/lib/auth';
import type { Application, Profile, Opportunity } from '@/lib/types';

export const metadata = {
  title: 'Candidate Profile',
  description: 'Evaluate candidate credentials, review resume, and record recruitment decisions.',
};

export default async function CandidateProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ appId?: string }>;
}) {
  const { id: candidateId } = await params;
  const { appId } = await searchParams;
  const { supabase, profile: me } = await requireProfile(['employer']);

  if (!me.organization_id) {
    notFound();
  }

  // Security Check: Candidate must have applied to at least one opportunity belonging to this employer's organization
  const { data: appsData } = await supabase
    .from('applications')
    .select(
      'id, status, cover_note, resume_url, employer_note, created_at, ' +
      'opportunity:opportunities!inner(id, title, kind, category, mode, location, organization_id)'
    )
    .eq('applicant_id', candidateId)
    .eq('opportunity.organization_id', me.organization_id)
    .order('created_at', { ascending: false });

  const orgApps = (appsData ?? []) as unknown as Application[];

  if (orgApps.length === 0) {
    // Recruiter does not have permission to view arbitrary students who have not applied to their organization
    notFound();
  }

  // Fetch candidate profile
  const { data: profileData } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', candidateId)
    .maybeSingle();

  const candidate = profileData as Profile | null;
  if (!candidate) notFound();

  // Active application (either selected via query param or default to the most recent)
  const activeApp = appId ? orgApps.find((a) => a.id === appId) || orgApps[0] : orgApps[0];
  const resumeUrl = activeApp.resume_url || candidate.resume_url;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link
          href="/dashboard/employer/applicants"
          className="text-[13px] font-bold text-muted hover:text-ink flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Applicant Pool
        </Link>
      </div>

      {/* Candidate Header Card */}
      <Card className="p-6 bg-white shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
          <div className="flex items-start gap-4 min-w-0">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[22px] font-bold text-[#0D6EFD]">
              {(candidate.full_name || 'U').split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-[24px] sm:text-[28px] font-extrabold text-ink leading-tight">
                  {candidate.full_name || 'Anonymous Candidate'}
                </h1>
                <span className="pill-tag bg-mint-soft text-mint-dark font-bold text-[11.5px] border border-mint-dark/20">
                  <ShieldCheck className="h-3 w-3 inline mr-1" /> Verified Student
                </span>
              </div>

              {candidate.headline && (
                <p className="mt-1 text-[15px] font-medium text-ink-soft">
                  {candidate.headline}
                </p>
              )}

              <div className="mt-2 flex items-center gap-3 text-[13px] text-muted flex-wrap">
                {candidate.email && (
                  <span className="flex items-center gap-1 text-ink font-medium">
                    <Mail className="h-3.5 w-3.5 text-muted" /> {candidate.email}
                  </span>
                )}
                {candidate.college && (
                  <span className="flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5 text-muted" /> {candidate.college}
                    {candidate.graduation_year && ` (${candidate.graduation_year})`}
                  </span>
                )}
                {candidate.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-muted" /> {candidate.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick links & resume */}
          <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="doodle-btn doodle-btn-primary shadow-soft-sm text-[13px]"
              >
                <FileText className="h-4 w-4 mr-1 inline" /> View Full Resume ↗
              </a>
            ) : (
              <span className="text-[12px] text-muted italic">No resume link uploaded</span>
            )}

            <Link
              href={`/dashboard/employer/interviews?application=${activeApp.id}`}
              className="doodle-btn doodle-btn-sm bg-sun-soft text-ink hover:bg-sun"
            >
              <Calendar className="h-3.5 w-3.5 mr-1 inline" /> Schedule Interview
            </Link>
          </div>
        </div>

        {/* Social / External Profile Links */}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-ink/10 text-[13px]">
          {candidate.github_url && (
            <a
              href={candidate.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-ink hover:text-blue transition-colors"
            >
              <Github className="h-4 w-4" /> GitHub Profile ↗
            </a>
          )}
          {candidate.linkedin_url && (
            <a
              href={candidate.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-ink hover:text-blue transition-colors"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn ↗
            </a>
          )}
          {candidate.portfolio_url && (
            <a
              href={candidate.portfolio_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-ink hover:text-blue transition-colors"
            >
              <Globe className="h-4 w-4" /> Portfolio Site ↗
            </a>
          )}
        </div>
      </Card>

      {/* Two Column Layout: Application details & Evaluation form */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] items-start">
        {/* Left Column: Application Details & Candidate Profile */}
        <div className="space-y-6">
          {/* Active Application Context */}
          <Card className="p-6 bg-white shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-ink/10 pb-4">
              <div>
                <span className="text-[12px] font-bold text-muted uppercase tracking-wider block">
                  Application for Opportunity
                </span>
                <h2 className="text-[20px] font-extrabold text-ink leading-tight mt-0.5">
                  {activeApp.opportunity?.title}
                </h2>
                <p className="text-[12.5px] text-muted mt-1">
                  Submitted on {formatDate(activeApp.created_at)}
                </p>
              </div>
              <StatusBadge status={activeApp.status} />
            </div>

            {/* Candidate Cover Note */}
            <div>
              <h3 className="text-[14px] font-extrabold text-ink mb-1.5">
                Statement of Purpose / Cover Letter:
              </h3>
              {activeApp.cover_note ? (
                <div className="rounded-xl border border-ink/15 bg-paper-50 p-4 text-[14px] text-ink-soft leading-relaxed whitespace-pre-wrap">
                  {activeApp.cover_note}
                </div>
              ) : (
                <p className="text-[13px] text-muted italic">
                  Candidate did not provide an optional cover note.
                </p>
              )}
            </div>

            {/* Resume Callout */}
            {resumeUrl && (
              <div className="p-4 rounded-xl border border-blue/20 bg-blue-soft/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-blue" />
                  <div>
                    <p className="text-[13.5px] font-bold text-ink">Candidate Resume Document</p>
                    <p className="text-[12px] text-muted truncate max-w-sm">{resumeUrl}</p>
                  </div>
                </div>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doodle-btn doodle-btn-sm doodle-btn-primary shrink-0"
                >
                  Open Document ↗
                </a>
              </div>
            )}
          </Card>

          {/* Candidate Skills & Profile Details */}
          <Card className="p-6 bg-white shadow-sm space-y-5">
            <div>
              <h2 className="text-[17px] font-extrabold text-ink mb-2">Technical Skills &amp; Stack</h2>
              {candidate.skills && candidate.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg border border-ink/15 bg-paper-2 font-bold text-[13px] text-ink shadow-soft-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[13px] text-muted">No skills listed yet.</p>
              )}
            </div>

            {candidate.bio && (
              <div className="border-t border-ink/10 pt-4">
                <h2 className="text-[17px] font-extrabold text-ink mb-1.5">About Candidate</h2>
                <p className="text-[14px] text-ink-soft leading-relaxed whitespace-pre-wrap">
                  {candidate.bio}
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Recruiter Decision Panel & Application History */}
        <div className="space-y-6">
          {/* Recruiter Decision & Notes Card */}
          <Card className="p-6 bg-white shadow-sm space-y-4 border border-line shadow-soft">
            <div className="border-b border-ink/10 pb-3">
              <h2 className="text-[18px] font-black text-ink">Recruiter Evaluation</h2>
              <p className="text-[12px] text-muted">Update candidate recruitment stage and record private internal notes.</p>
            </div>

            <form action={updateApplication} className="space-y-4">
              <input type="hidden" name="id" value={activeApp.id} />

              <div>
                <label htmlFor="eval-status" className="block text-[13px] font-bold text-ink mb-1">
                  Recruitment Pipeline Stage
                </label>
                <select
                  id="eval-status"
                  name="status"
                  defaultValue={activeApp.status}
                  className="doodle-input text-[13.5px] font-bold cursor-pointer"
                >
                  <option value="applied">Received / Awaiting Review</option>
                  <option value="shortlisted">Shortlisted for Interviews ✨</option>
                  <option value="hired">Selected / Extended Offer 🎉</option>
                  <option value="rejected">Archived / Rejected</option>
                </select>
              </div>

              <div>
                <label htmlFor="employer_note" className="block text-[13px] font-bold text-ink mb-1">
                  Internal Recruiter Note
                </label>
                <textarea
                  id="employer_note"
                  name="employer_note"
                  rows={4}
                  defaultValue={activeApp.employer_note ?? ''}
                  placeholder="Record interview notes, technical screening feedback, or reason for decision (private to your organization)..."
                  className="doodle-textarea text-[13px]"
                />
              </div>

              <SubmitButton variant="primary" className="w-full shadow-soft-sm">
                Save Decision &amp; Note
              </SubmitButton>
            </form>
          </Card>

          {/* Other Applications to this organization */}
          {orgApps.length > 1 && (
            <Card className="p-5 bg-white shadow-sm space-y-3">
              <h3 className="text-[15px] font-extrabold text-ink">
                Other Applications ({orgApps.length - 1})
              </h3>
              <p className="text-[12px] text-muted">Candidate also applied to these roles at your organization:</p>
              <div className="space-y-2">
                {orgApps.filter((a) => a.id !== activeApp.id).map((other) => (
                  <Link
                    key={other.id}
                    href={`/dashboard/employer/candidates/${candidateId}?appId=${other.id}`}
                    className="block p-2.5 rounded-lg border border-ink/10 hover:border-blue bg-paper-50 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[12.5px] font-bold text-ink">
                      <span className="truncate">{other.opportunity?.title}</span>
                      <StatusBadge status={other.status} />
                    </div>
                    <span className="text-[11px] text-muted mt-0.5 block">
                      Applied {formatDate(other.created_at)}
                    </span>
                  </Link>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

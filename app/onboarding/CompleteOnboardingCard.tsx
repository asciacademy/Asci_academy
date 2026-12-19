'use client';

import React, { useTransition } from 'react';
import { finishOnboarding } from './actions';
import { Button } from '@/components/design-system/actions/Button';
import {
  GraduationCap,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export default function CompleteOnboardingCard({
  role = 'student',
  fullName = '',
  college = '',
  headline = '',
  skillsCount = 0,
  orgName = '',
}: {
  role?: 'student' | 'employer';
  fullName: string;
  college?: string;
  headline?: string;
  skillsCount?: number;
  orgName?: string;
}) {
  const [isPending, startTransition] = useTransition();

  const handleLaunch = () => {
    startTransition(async () => {
      await finishOnboarding();
    });
  };

  const isStudent = role === 'student';

  return (
    <div className="space-y-7 text-left">
      {/* Header */}
      <div className="flex flex-col items-start gap-4 rounded-xl border border-line bg-canvas p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-mint-dark/20 bg-mint-soft text-mint-dark">
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-mint-dark">
            Profile configured
          </span>

          <h2 className="text-[22px] font-bold leading-tight text-navy sm:text-[26px]">
            Your workspace is ready, {fullName || 'there'}
          </h2>

          <p className="text-[14px] leading-relaxed text-navy-muted">
            {isStudent
              ? 'Your student profile is active. Course recommendations, practice modules, and opportunity feeds are ready.'
              : 'Your employer workspace is ready. You can now publish internships, launch hackathons, and review applicants.'}
          </p>
        </div>
      </div>

      {/* Profile Overview Card */}
      <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2.5">
            {isStudent ? (
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-soft text-blue">
                <GraduationCap className="h-4 w-4" />
              </span>
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-paper-2 text-navy">
                <Building2 className="h-4 w-4" />
              </span>
            )}
            <span className="text-[14px] font-semibold text-navy">
              {isStudent ? 'Student Account' : 'Employer Partner'}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-mint-dark">
            <ShieldCheck className="h-4 w-4" />
            <span>Active</span>
          </span>
        </div>

        <div className="mt-4 grid gap-4 text-left sm:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] font-medium text-navy-muted">Full name</p>
            <p className="mt-0.5 text-[14.5px] font-semibold text-navy">{fullName || 'Candidate'}</p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium text-navy-muted">
              {isStudent ? 'Institution' : 'Organization'}
            </p>
            <p className="mt-0.5 truncate text-[14.5px] font-semibold text-navy">
              {isStudent ? college || 'University' : orgName || 'Company'}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium text-navy-muted">
              {isStudent ? 'Skills tagged' : 'Headline'}
            </p>
            <p className="mt-0.5 text-[14.5px] font-semibold tabular-nums text-navy">
              {isStudent ? `${skillsCount} skills` : headline || 'Talent Lead'}
            </p>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="space-y-3">
        <h3 className="text-[14.5px] font-semibold text-navy">
          Recommended next steps
        </h3>

        <div className="grid gap-3 sm:grid-cols-3">
          {isStudent ? (
            <>
              <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
                <p className="text-[13px] font-semibold text-navy">1. Browse opportunities</p>
                <p className="text-[12.5px] leading-relaxed text-navy-muted">
                  Explore internships, jobs, and hackathons matched to your skills.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
                <p className="text-[13px] font-semibold text-navy">2. Start a course</p>
                <p className="text-[12.5px] leading-relaxed text-navy-muted">
                  Watch free lessons and run Python or JS exercises in your browser.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
                <p className="text-[13px] font-semibold text-navy">3. Earn certificates</p>
                <p className="text-[12.5px] leading-relaxed text-navy-muted">
                  Complete courses to generate publicly verifiable proof of work.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
                <p className="text-[13px] font-semibold text-navy">1. Post a listing</p>
                <p className="text-[12.5px] leading-relaxed text-navy-muted">
                  Publish an internship or engineering role in under two minutes.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
                <p className="text-[13px] font-semibold text-navy">2. Review candidates</p>
                <p className="text-[12.5px] leading-relaxed text-navy-muted">
                  Evaluate applicants by GitHub profiles, projects, and verified certificates.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
                <p className="text-[13px] font-semibold text-navy">3. Schedule interviews</p>
                <p className="text-[12.5px] leading-relaxed text-navy-muted">
                  Coordinate interview slots directly with shortlisted applicants.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Launch Workspace CTA */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-5 sm:flex-row">
        <p className="text-[13px] text-navy-muted">
          You can update these details anytime from your profile settings.
        </p>

        <Button
          type="button"
          onClick={handleLaunch}
          disabled={isPending}
          loading={isPending}
          variant="primary"
          size="lg"
          className="w-full sm:w-auto px-8 text-[14.5px] font-semibold"
        >
          <span>Enter Workspace</span>
          <ArrowRight className="h-4 w-4 ml-1.5" />
        </Button>
      </div>
    </div>
  );
}

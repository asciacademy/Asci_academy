import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Play,
} from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { BrandLogo, TechnologyIcon } from '@/components/ui/brand-ecosystem';
import type { LearningPath } from '@/lib/learning-paths-data';

export function StaticPathDetail({ path }: { path: LearningPath }) {
  const currentMilestoneIndex = path.milestones.findIndex((m) => m.status === 'current');
  const activeMilestone =
    currentMilestoneIndex >= 0 ? path.milestones[currentMilestoneIndex] : path.milestones[0];
  const nextMilestone =
    currentMilestoneIndex >= 0 && currentMilestoneIndex + 1 < path.milestones.length
      ? path.milestones[currentMilestoneIndex + 1]
      : null;

  const completedCount = path.milestones.filter((m) => m.status === 'completed').length;
  const progressPercent = Math.round((completedCount / path.milestones.length) * 100);

  return (
    <PublicShell>
      <div className="space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-mono text-xs text-[#667085]">
          <Link href="/" className="transition-colors hover:text-[#0F172A]">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/paths" className="transition-colors hover:text-[#0F172A]">
            Learning Paths
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-[#0F172A]">{path.title}</span>
        </nav>

        <div className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#F5F9FF]">
                <BrandLogo name={path.brand} size={36} />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D6EFD]">
                    {path.difficulty}
                  </span>
                  <span className="text-xs text-[#667085]">• {path.duration}</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
                  {path.title}
                </h1>
                <p className="max-w-xl text-xs leading-relaxed text-[#667085] sm:text-sm">
                  {path.description}
                </p>
              </div>
            </div>

            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-[#0D6EFD] px-6 py-3 text-xs font-semibold text-white transition-all hover:bg-[#0B5ED7] sm:self-auto sm:text-sm"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Continue Path</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-4 text-center sm:grid-cols-4 sm:text-left">
            <div>
              <div className="font-mono text-base font-bold text-[#0F172A] sm:text-lg">{path.coursesCount} Courses</div>
              <div className="text-xs text-[#667085]">Structured Curricula</div>
            </div>
            <div>
              <div className="font-mono text-base font-bold text-[#0F172A] sm:text-lg">{path.projectsCount} Projects</div>
              <div className="text-xs text-[#667085]">Production Capstones</div>
            </div>
            <div>
              <div className="font-mono text-base font-bold text-[#0F172A] sm:text-lg">{path.challengesCount} Challenges</div>
              <div className="text-xs text-[#667085]">Coding Katas</div>
            </div>
            <div>
              <div className="font-mono text-base font-bold text-[#0D6EFD] sm:text-lg">Certificate</div>
              <div className="text-xs text-[#667085]">Verifiable Credential</div>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/40 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0D6EFD]" />
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D6EFD]">
                Track Milestone Overview
              </h2>
            </div>
            <div className="font-mono text-xs text-[#667085]">
              {completedCount} of {path.milestones.length} Stages ({progressPercent}%)
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#0D6EFD] transition-all duration-300"
              style={{ width: `${Math.max(progressPercent, 16)}%` }}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                CURRENT FOCUS
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0F172A]">
                  Stage {activeMilestone.step}: {activeMilestone.title}
                </span>
              </div>
              <p className="mt-1 truncate text-xs text-[#667085]">{activeMilestone.skills}</p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                UP NEXT
              </span>
              {nextMilestone ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0F172A]">
                      Stage {nextMilestone.step}: {nextMilestone.title}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-[#667085]">{nextMilestone.skills}</p>
                </>
              ) : (
                <div className="text-xs font-bold text-[#0F172A]">Final Capstone &amp; Certification</div>
              )}
            </div>
          </div>
        </div>

        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              Roadmap Progression
            </h2>
            <p className="text-xs text-[#667085] sm:text-sm">
              Follow this linear, step-by-step engineering roadmap to complete the track.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {path.milestones.map((milestone, index) => {
              const isLast = index === path.milestones.length - 1;
              const techKey = milestone.technology || 'algorithm';
              const isCompleted = milestone.status === 'completed';
              const isCurrent = milestone.status === 'current';

              return (
                <div key={milestone.step} className="space-y-3">
                  <div
                    className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition-all sm:p-5 ${
                      isCurrent
                        ? 'border-[#0D6EFD]/60 bg-white ring-1 ring-[#0D6EFD]/20'
                        : 'border-[#E2E8F0] bg-white'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F9FF]">
                        {isCompleted ? (
                          <CheckCircle2 className="h-5 w-5 text-[#0D6EFD]" />
                        ) : (
                          <TechnologyIcon name={techKey} size={22} />
                        )}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D6EFD]">
                            Step {milestone.step}
                          </span>
                          <span className="text-xs font-bold text-[#0F172A] sm:text-sm">{milestone.title}</span>
                        </div>
                        <p className="max-w-lg truncate text-xs text-[#667085]">{milestone.skills}</p>
                      </div>
                    </div>

                    <Link
                      href="/courses"
                      className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                        isCurrent
                          ? 'bg-[#0D6EFD] text-white hover:bg-[#0B5ED7]'
                          : 'border border-[#E2E8F0] bg-[#F5F9FF] text-[#0F172A] hover:border-[#CBD5E1]'
                      }`}
                    >
                      {isCurrent ? 'Continue' : isCompleted ? 'Review' : 'Explore'}
                    </Link>
                  </div>

                  {!isLast && (
                    <div className="flex justify-center py-0.5">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F5F9FF]">
                        <ArrowDown className="h-3.5 w-3.5 text-[#0D6EFD]" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-5 sm:flex-row sm:items-center">
          <div className="space-y-0.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#667085]">
              Target Career Outcome
            </span>
            <div className="text-sm font-semibold text-[#0F172A]">{path.careerOutcome}</div>
            <div className="text-xs text-[#667085]">Credential: {path.certificate}</div>
          </div>

          <Link
            href="/career"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-all hover:border-[#CBD5E1]"
          >
            <span>View Matching Roles</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </PublicShell>
  );
}

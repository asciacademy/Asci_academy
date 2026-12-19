import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, BookOpen, ChevronRight, Code2, FolderGit2 } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';
import { LEARNING_LANGUAGES } from '@/lib/academy/catalog';
import { GUIDED_PROJECTS } from '@/lib/projects-data';

export const metadata: Metadata = {
  title: 'Learning Outcomes & Standards',
  description:
    'How ASCI Academy measures learning progress through working code checks, guided CS projects, and verifiable certificates.',
};

const STANDARDS = [
  {
    icon: BookOpen,
    title: 'Structured CS curricula',
    detail: `Published courses and ${LEARNING_LANGUAGES.length} free language tutorial tracks organized from fundamentals to applied engineering.`,
    href: '/courses',
    cta: 'Browse courses',
  },
  {
    icon: Code2,
    title: 'Honest browser execution',
    detail: 'JavaScript runs in isolated Web Workers and Python runs via Pyodide. Every check reports real pass/fail output instead of simulated grades.',
    href: '/practice',
    cta: 'Try practice labs',
  },
  {
    icon: FolderGit2,
    title: 'Portfolio project evidence',
    detail: `${GUIDED_PROJECTS.length} guided Computer Science projects include clear implementation briefs and checklists so learners finish with real code artifacts.`,
    href: '/projects',
    cta: 'Explore projects',
  },
  {
    icon: BadgeCheck,
    title: 'Verifiable certificates',
    detail: 'Completion certificates carry a unique lookup code anyone can check directly against the ASCI Academy registry.',
    href: '/verify',
    cta: 'Verify a certificate',
  },
] as const;

export default function ResultsPage() {
  return (
    <PublicShell>
      <div className="space-y-10">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-[var(--ds-heading)]">
                Learning Outcomes
              </span>
            </nav>
          }
          title="Evidence Over Claims"
          description="We do not publish synthetic placement percentages or unverified reviews. Here is how ASCI Academy measures real Computer Science progress."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="us-card flex flex-col justify-between p-6">
                <div>
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#BFDBFE] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display mt-4 text-xl font-bold text-[var(--ds-heading)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--ds-text-muted)]">
                    {item.detail}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-primary)] hover:underline"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="us-navy-band flex flex-col items-start justify-between gap-5 rounded-3xl p-8 sm:flex-row sm:items-center">
          <div className="max-w-[56ch] space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-white">
              Ready to build your first CS artifact?
            </h2>
            <p className="text-sm text-[#DCEBFE]">
              Start free with structured courses, tutorials, and interactive coding exercises.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#FFC700] px-6 text-sm font-bold text-[#1C4980] transition-opacity hover:opacity-95"
          >
            <span>Explore courses</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </PublicShell>
  );
}

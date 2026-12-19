import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';

export const metadata: Metadata = {
  title: 'About ASCI Academy — Craft, Rigor, and Engineering Education',
  description:
    'Learn about ASCI Academy: structured courses, browser code execution, guided projects, and open opportunity discovery without noise.',
};

const PRINCIPLES = [
  {
    title: 'Clarity over noise',
    desc: 'Concise lessons, readable columns, and structured paths eliminate clutter so you know where to start right away.',
  },
  {
    title: 'Learn by building',
    desc: 'Core concepts connect directly to browser Web Worker execution (JavaScript & Python), honest test verdicts, and guided portfolio projects.',
  },
  {
    title: 'Transparent opportunities',
    desc: 'Public job, internship, hackathon, and contest listings cite their source directly, alongside employer posts reviewed on ASCI.',
  },
];

const ECOSYSTEMS = [
  {
    title: 'Courses & learning paths',
    href: '/courses',
    desc: 'Structured programming courses and ordered tracks with free reading lessons and optional Course Passes.',
  },
  {
    title: 'Practice & 474 DSA sheet',
    href: '/practice',
    desc: 'Browser JavaScript and Python sandboxes alongside the structured DSA interview sheet.',
  },
  {
    title: 'Guided projects',
    href: '/projects',
    desc: 'Portfolio project briefs with clear skills, milestones, and submission checklists.',
  },
  {
    title: 'Hackathons & contests',
    href: '/opportunities?type=competition',
    desc: 'Live hackathons and coding competitions pulled from public feeds such as Devpost and Codeforces.',
  },
  {
    title: 'Career & resume workspace',
    href: '/career',
    desc: 'Save jobs, track applications, review resume feedback, and manage career goals.',
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <div className="space-y-12">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">
                About
              </span>
            </nav>
          }
          title="About ASCI Academy"
          description="Academy of Software Craft & Intelligence — Learn. Build. Become. Structured developer education without marketing bloat."
        />

        <section aria-labelledby="principles-heading" className="space-y-5">
          <h2 id="principles-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
            How we build
          </h2>
          <div className="grid gap-6 border-y border-[var(--ds-border)] py-6 md:grid-cols-3 md:gap-8 md:divide-x md:divide-[var(--ds-border)]">
            {PRINCIPLES.map((p, idx) => (
              <div key={p.title} className={idx > 0 ? 'md:pl-8' : undefined}>
                <h3 className="text-base font-semibold text-[var(--ds-text)]">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--ds-text-muted)]">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ecosystem-heading" className="space-y-5">
          <h2 id="ecosystem-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
            How the platform is organized
          </h2>
          <div className="divide-y divide-[var(--ds-border)] rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
            {ECOSYSTEMS.map((eco) => (
              <Link
                key={eco.title}
                href={eco.href}
                className="group flex flex-col justify-between gap-2 p-5 transition-colors hover:bg-[var(--ds-canvas)] sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[var(--ds-text)] group-hover:text-[var(--ds-primary)]">
                    {eco.title}
                  </h3>
                  <p className="max-w-[66ch] text-sm leading-6 text-[var(--ds-text-muted)]">{eco.desc}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--ds-primary)] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Ready to start learning?</h2>
            <p className="text-sm text-[var(--ds-text-muted)]">
              Explore structured courses or open the tutorials library for free.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-5 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)]"
          >
            <span>Explore courses</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </PublicShell>
  );
}

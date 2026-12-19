import Link from 'next/link';
import { Briefcase, FileSearch, Sparkles, Target, Wrench } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import PublicOpportunityMarketplace from '@/components/marketplace/PublicOpportunityMarketplace';
import { Breadcrumbs } from '@/components/tactile';
import { getCachedCoursesCatalog } from '@/lib/catalog';
import { getUnifiedOpportunities } from '@/lib/public-opportunities';

export const metadata = {
  title: 'Career Tools & Opportunities',
  description:
    'Find engineering internships, early-career software jobs, ATS resume tools, goal engine, and guided career pathways on ASCI Academy.',
};

const CAREER_TOOLS = [
  { href: '/career/resume-analyzer', label: 'Resume / ATS Analyzer', desc: 'Benchmark against job descriptions', icon: FileSearch },
  { href: '/career/resume-optimizer', label: 'Resume Optimizer', desc: 'Tailor bullets & keywords', icon: Wrench },
  { href: '/career/goal-engine', label: 'Career Goal Engine', desc: 'Map role gaps & milestones', icon: Target },
  { href: '/career/assistant', label: 'Career AI Assistant', desc: 'Interview & application prep', icon: Sparkles },
  { href: '/career/workspace', label: 'Application Workspace', desc: 'Track tailored applications', icon: Briefcase },
];

export default async function CareerPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const params = await searchParams;
  const [{ signedIn, items: interns }, { items: jobs }, { courses }] = await Promise.all([
    getUnifiedOpportunities('internship', 30),
    getUnifiedOpportunities('job', 30),
    getCachedCoursesCatalog(),
  ]);

  const courseCountByTopic: Record<string, number> = {};
  for (const c of courses) {
    if (c.topic?.slug) {
      courseCountByTopic[c.topic.slug] = (courseCountByTopic[c.topic.slug] ?? 0) + 1;
    }
  }

  return (
    <PublicShell>
      <div className="space-y-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Career' }]} />
        <section aria-label="ASCI Career Tools" className="rounded-2xl border border-[#BFDBFE] bg-[var(--ds-primary-soft)]/70 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ds-primary)]">
                ASCI Career Intelligence Suite
              </p>
              <h2 className="us-section-accent font-display mt-1 text-xl font-bold text-[var(--ds-heading)]">
                Prepare before you apply
              </h2>
            </div>
            <Link href="/dashboard/applications" className="text-sm font-semibold text-[var(--ds-primary)] hover:underline">
              My applications →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CAREER_TOOLS.map(({ href, label, desc, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="us-card us-card-hover group flex items-start gap-3 p-3.5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#BFDBFE] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">{label}</p>
                  <p className="mt-0.5 text-[12px] text-[var(--ds-text-muted)]">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <PublicOpportunityMarketplace
          mode="career"
          initialKind={params.kind}
          items={[...interns, ...jobs]}
          signedIn={signedIn}
          courseCountByTopic={courseCountByTopic}
        />
      </div>
    </PublicShell>
  );
}

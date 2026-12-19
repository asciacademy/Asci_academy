import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Library,
  PlayCircle,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ButtonLink, EmptyState, Notice, StatTile, StatusBadge, formatDate, daysLeft } from '@/components/ui';
import OpportunityCard from '@/components/OpportunityCard';
import { CourseCover, LearnProgress } from '@/components/learn/CourseCard';
import {
  LiveFeedsDeck,
  StudentInteractivePracticeDeck,
} from '@/components/dashboard/StudentCommandDeck';
import {
  UnstopCategoryStrip,
  UnstopCoursesShelf,
  UnstopMobileMomentumStrip,
  UnstopPracticeAccordion,
  UnstopRightRail,
  UnstopSectionHeading,
  UnstopSprintAndCareerDuo,
  type DashboardCertLite,
  type DiscoverCourseItem,
} from '@/components/dashboard/UnstopDashboardWidgets';
import { requireProfile } from '@/lib/auth';
import { getFeedListings } from '@/lib/feeds';
import type { Application, Course, LiveClass, Opportunity, Organization, Profile } from '@/lib/types';

export const metadata = {
  title: 'Dashboard',
  description: 'Your ASCI Academy workspace.',
};

export default async function DashboardHome() {
  const { profile } = await requireProfile();
  if (profile.role === 'employer') return <EmployerHome profile={profile} />;
  if (profile.role === 'admin') return <AdminHome profile={profile} />;
  if (profile.role === 'instructor') redirect('/studio');
  return <StudentHome profile={profile} />;
}

/* ───────────── shared bits ───────────── */
function greetingFor(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat('en-IN', { hour: 'numeric', hour12: false, timeZone: 'Asia/Kolkata' }).format(date),
  );
  return hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
}

function Hero({
  name,
  note,
  subtitle,
  children,
}: {
  name: string;
  note: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  const first = name.split(' ')[0] || 'there';
  return (
    <section
      data-reveal
      className="relative overflow-hidden rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 shadow-[var(--ds-shadow-sm)] sm:p-7"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ds-primary-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--ds-primary)]" aria-hidden />
            {note}
          </span>
          <h1 className="font-display mt-2.5 text-balance text-[25px] font-bold leading-[1.16] tracking-[-0.025em] text-[var(--ds-heading)] sm:text-[30px]">
            {greetingFor()}, {first}
          </h1>
          <p className="mt-1.5 max-w-[60ch] text-pretty text-[14px] leading-relaxed text-[var(--ds-text-muted)]">
            {subtitle}
          </p>
        </div>
        {children && <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">{children}</div>}
      </div>
    </section>
  );
}

/* ───────────── Student ───────────── */
const OPP_FIELDS =
  'id, title, kind, category, mode, location, commitment, compensation, deadline, tags, status, created_at, organization:organizations(id, name, logo_text, verified)';

type LearningRow = {
  course_id: string;
  completed_at: string | null;
  course: Pick<Course, 'id' | 'slug' | 'title' | 'subtitle' | 'cover_url' | 'level' | 'instructor_name'> & {
    topic: { name: string } | null;
  };
};
const COURSE_CARD_FIELDS = 'id, slug, title, subtitle, cover_url, level, instructor_name, topic:topics(name)';

async function StudentHome({ profile }: { profile: Profile }) {
  const { supabase } = await requireProfile();
  const now = new Date().toISOString();

  const [
    { data: enr },
    { data: progress },
    { data: apps },
    { data: saved },
    { data: fresh },
    { data: nextClass },
    { data: newest },
    { data: certsData },
    { count: pathCount },
    liveFeeds,
  ] = await Promise.all([
    supabase
      .from('enrollments')
      .select(`course_id, completed_at, course:courses(${COURSE_CARD_FIELDS})`)
      .eq('user_id', profile.id)
      .order('last_activity_at', { ascending: false }),
    supabase.from('lesson_progress').select('lesson_id, course_id').eq('user_id', profile.id),
    supabase
      .from('applications')
      .select(`id, status, created_at, opportunity:opportunities(${OPP_FIELDS})`)
      .eq('applicant_id', profile.id)
      .order('created_at', { ascending: false }),
    supabase.from('saved_opportunities').select('opportunity_id').eq('user_id', profile.id),
    supabase
      .from('opportunities')
      .select(OPP_FIELDS)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(24),
    supabase
      .from('live_classes')
      .select('*')
      .eq('status', 'scheduled')
      .gte('starts_at', now)
      .order('starts_at')
      .limit(1)
      .maybeSingle(),
    supabase
      .from('courses')
      .select(COURSE_CARD_FIELDS)
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(8),
    supabase
      .from('certificates')
      .select('id, code, title, kind, issued_at, revoked_at')
      .eq('user_id', profile.id)
      .order('issued_at', { ascending: false })
      .limit(6),
    supabase
      .from('path_enrollments')
      .select('path_id', { count: 'exact', head: true })
      .eq('user_id', profile.id),
    getFeedListings('all', '', 18).catch(() => []),
  ]);

  const learning = ((enr ?? []) as unknown as LearningRow[]).filter((r) => r.course);
  const enrolledIds = new Set(learning.map((r) => r.course_id));
  const active = learning.filter((r) => !r.completed_at);
  const current = active[0];
  const done = new Set((progress ?? []).map((p) => p.lesson_id));
  const certificates = ((certsData ?? []) as DashboardCertLite[]).filter((c) => !c.revoked_at);

  const newestCourses = (newest ?? []) as unknown as LearningRow['course'][];
  const courseIds = [...new Set([...learning.map((r) => r.course_id), ...newestCourses.map((c) => c.id)])];
  const { data: lessons } = courseIds.length
    ? await supabase.from('lessons').select('id, course_id, required, est_minutes').in('course_id', courseIds)
    : { data: [] as { id: string; course_id: string; required: boolean; est_minutes: number | null }[] };

  const pct = (cid: string) => {
    const req = (lessons ?? []).filter((l) => l.course_id === cid && l.required);
    return req.length ? (req.filter((l) => done.has(l.id)).length / req.length) * 100 : 0;
  };
  const meta = (cid: string) => {
    const ls = (lessons ?? []).filter((l) => l.course_id === cid);
    return { lessonCount: ls.length, minutes: ls.reduce((n, l) => n + (l.est_minutes ?? 0), 0) };
  };
  const discover: DiscoverCourseItem[] = newestCourses
    .filter((c) => !enrolledIds.has(c.id))
    .slice(0, 8)
    .map((c) => ({
      ...c,
      topic: c.topic ? { name: c.topic.name } : null,
      ...meta(c.id),
    }));

  const applications = (apps ?? []) as unknown as Application[];
  const savedIds = new Set((saved ?? []).map((s) => s.opportunity_id as string));
  const appliedMap = new Map(applications.map((a) => [a.opportunity?.id, a.status]));

  const skills = new Set((profile.skills ?? []).map((s) => s.toLowerCase()));
  const ranked = ((fresh ?? []) as unknown as Opportunity[])
    .map((o) => ({ o, score: (o.tags ?? []).filter((t) => skills.has(t.toLowerCase())).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const checklist = [
    { label: 'Add your college', done: Boolean(profile.college), href: '/dashboard/profile' },
    { label: 'Write a headline', done: Boolean(profile.headline), href: '/dashboard/profile' },
    { label: 'Tag 3+ skills', done: (profile.skills?.length ?? 0) >= 3, href: '/dashboard/profile' },
    {
      label: 'Link GitHub, portfolio or résumé',
      done: Boolean(profile.github_url || profile.portfolio_url || profile.resume_url),
      href: '/dashboard/profile',
    },
    { label: 'Write a short bio', done: Boolean(profile.bio), href: '/dashboard/profile' },
  ];
  const profilePct = Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100);
  const live = nextClass as LiveClass | null;

  const profileExtras = profile as Profile & { streak_count?: number | null; xp?: number | null };
  const streakCount = profileExtras.streak_count ?? 0;
  const xpCount = profileExtras.xp ?? done.size * 50;

  const kpiCards = [
    {
      label: 'Courses in progress',
      value: active.length,
      href: '/dashboard/learning',
      icon: BookOpen,
      tone: 'bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]',
    },
    {
      label: 'Lessons completed',
      value: done.size,
      href: '/dashboard/learning',
      icon: CheckCircle2,
      tone: 'bg-[var(--ds-success-soft)] text-[var(--ds-success)]',
    },
    {
      label: 'Certificates',
      value: certificates.length,
      href: '/dashboard/certificates',
      icon: Award,
      tone: 'bg-[var(--ds-surface-muted)] text-[var(--ds-primary-text)]',
    },
    {
      label: 'Saved items',
      value: savedIds.size,
      href: '/dashboard/saved',
      icon: Bookmark,
      tone: 'bg-[var(--ds-surface-muted)] text-[var(--ds-primary-text)]',
    },
  ] as const;

  return (
    <div className="space-y-6">
      <Hero
        name={profile.full_name || 'Student'}
        note={learning.length ? `CS Learner · ${streakCount}d streak` : 'Welcome to ASCI Academy'}
        subtitle={
          current
            ? `Pick up ${current.course.title} where you left off, run live coding drills, or explore your next CS track.`
            : 'Every reading and tutorial lesson is free. Pick a CS course, run browser code checks, and track your certificates here.'
        }
      >
        {current ? (
          <Link
            href={`/learn/${current.course.slug}`}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-[13.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97] sm:h-10 sm:w-auto"
          >
            <PlayCircle className="h-4 w-4" aria-hidden />
            Resume learning
          </Link>
        ) : (
          <Link
            href="/dashboard/courses"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-[13.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97] sm:h-10 sm:w-auto"
          >
            <Library className="h-4 w-4" aria-hidden />
            Browse CS courses
          </Link>
        )}
        <Link
          href="/dashboard/learning"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-[13.5px] font-semibold text-[var(--ds-heading)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--ds-primary)]/40 hover:bg-[var(--ds-primary-soft)] active:scale-[0.97] sm:h-10 sm:w-auto"
        >
          <BookOpen className="h-4 w-4 text-[var(--ds-primary)]" aria-hidden />
          My learning
        </Link>
      </Hero>

      {/* 4-Tile Real Learner KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              className="us-card us-card-hover flex items-center gap-3.5 p-4"
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${kpi.tone}`}>
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[22px] font-bold leading-none tabular-nums text-[var(--ds-heading)]">
                  {kpi.value}
                </p>
                <p className="mt-1 truncate text-[12px] font-medium text-[var(--ds-text-muted)]">
                  {kpi.label}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Unstop CS-First Category Quick-Tiles Strip */}
      <UnstopCategoryStrip
        courseCount={newestCourses.length}
        pathCount={pathCount ?? 0}
        liveFeedCount={liveFeeds.length}
        activeCourses={active.length}
        certCount={certificates.length}
      />

      {/* Mobile-First Momentum & Target Strip */}
      <UnstopMobileMomentumStrip
        streakCount={streakCount}
        xpCount={xpCount}
        activeCount={active.length}
        lessonsDone={done.size}
        completedCount={learning.length - active.length}
      />

      {/* 2-Column Unstop Split Workspace: 8 Col Main + 4 Col Sticky Utility Rail */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-7 xl:col-span-8">
          {/* Active Course Resume Spotlight OR CS Starter Banner */}
          {current ? (
            <section>
              <UnstopSectionHeading
                title="Continue Learning"
                subtitle="Resume right where you left off"
                href="/dashboard/learning"
                linkLabel="My Courses"
              />
              <Link
                href={`/learn/${current.course.slug}`}
                className="us-card us-card-hover group flex flex-col overflow-hidden sm:flex-row"
              >
                <div className="aspect-[16/9] border-b border-[var(--ds-border)] bg-[var(--ds-canvas)] sm:aspect-auto sm:w-[260px] sm:shrink-0 sm:border-b-0 sm:border-r">
                  <CourseCover course={current.course} />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  {current.course.topic?.name && (
                    <span className="inline-block w-fit rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ds-primary)]">
                      {current.course.topic.name}
                    </span>
                  )}
                  <p className="font-display mt-2 text-[18px] font-bold leading-snug text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                    {current.course.title}
                  </p>
                  {current.course.instructor_name && (
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--ds-text-muted)]">
                      {current.course.instructor_name}
                    </p>
                  )}
                  <LearnProgress value={pct(current.course_id)} className="mt-4 max-w-[400px]" />
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--ds-primary)]">
                    <PlayCircle className="h-4 w-4" aria-hidden />
                    <span>Resume lesson</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </section>
          ) : (
            <section className="us-navy-band flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center">
              <div className="max-w-[50ch] space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold text-white">
                  Recommended First Step
                </span>
                <h2 className="font-display text-xl font-bold leading-snug text-white">
                  Enroll in your first Computer Science course
                </h2>
                <p className="text-[13px] leading-relaxed text-white/80">
                  All readings and language tutorials are free. Your progress saves automatically across lessons and browser code labs.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/dashboard/courses"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-[13px] font-semibold text-[#063992] transition-opacity hover:opacity-95"
                >
                  <span>Browse courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/tutorials"
                  className="inline-flex h-10 items-center rounded-full border border-white/25 bg-white/10 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Free tutorials
                </Link>
              </div>
            </section>
          )}

          {/* Interactive Pill-Tabbed CS Courses Shelf */}
          <UnstopCoursesShelf
            title={learning.length ? 'Recommended CS Courses' : 'Start With a CS Course'}
            subtitle="Filter by difficulty and jump straight into structured lessons"
            courses={discover}
          />

          {/* Unstop Promo Duo: Practice Sprint & Resume ATS */}
          <UnstopSprintAndCareerDuo
            skillCount={skills.size}
            profilePct={profilePct}
          />

          {/* Interactive Practice Sprint Accordion */}
          <UnstopPracticeAccordion />

          {/* Interactive Live Browser Sandbox */}
          <StudentInteractivePracticeDeck />

          {/* Matched Partner Opportunities */}
          <section>
            <UnstopSectionHeading
              title="Matched Partner Roles"
              subtitle={skills.size ? 'Ranked against skills on your profile' : 'Verified partner listings on ASCI'}
              href="/dashboard/opportunities"
            />
            {ranked.length ? (
              <div data-stagger className="grid gap-4 sm:grid-cols-2">
                {ranked.map(({ o, score }) => (
                  <OpportunityCard
                    key={o.id}
                    opp={o}
                    saved={savedIds.has(o.id)}
                    applied={appliedMap.get(o.id)}
                    matchScore={score ? `${score} skill match${score > 1 ? 'es' : ''}` : undefined}
                  />
                ))}
              </div>
            ) : (
              <EmptyState title="No partner listings yet" icon={<Briefcase className="h-6 w-6" />}>
                Organisations publishing directly on ASCI appear here alongside live feeds below.
              </EmptyState>
            )}
          </section>
        </div>

        {/* Sticky Right Utility Rail */}
        <div className="xl:col-span-4">
          <UnstopRightRail
            profile={profile}
            streakCount={streakCount}
            xpCount={xpCount}
            activeCount={active.length}
            lessonsDone={done.size}
            completedCount={learning.length - active.length}
            profilePct={profilePct}
            checklist={checklist}
            live={live}
            applications={applications}
            certificates={certificates}
            hideMomentumOnMobile
          />
        </div>
      </div>

      {/* Full-Width Live Ecosystem Opportunities Deck */}
      <LiveFeedsDeck feeds={liveFeeds} />
    </div>
  );
}

/* ───────────── Employer ───────────── */
async function EmployerHome({ profile }: { profile: Profile }) {
  const { supabase } = await requireProfile();

  if (!profile.organization_id) {
    return (
      <div className="space-y-6">
        <Hero
          name={profile.full_name || 'Recruiter'}
          note="Get started hiring"
          subtitle="Set up your organisation once — every listing you post is published under it."
        />
        <EmptyState
          title="Create your organisation first"
          icon={<Building2 className="h-6 w-6" />}
          action={
            <ButtonLink href="/employer/organization" variant="primary">
              Set up organisation
            </ButtonLink>
          }
        >
          Internships, jobs, competitions and hackathons are all posted on behalf of an organisation.
        </EmptyState>
      </div>
    );
  }

  const orgId = profile.organization_id;
  const [{ data: org }, { data: listings }, { data: apps }, { count: totalApplicants }, { count: newApplicants }] =
    await Promise.all([
      supabase.from('organizations').select('*').eq('id', orgId).single(),
      supabase
        .from('opportunities')
        .select('id, title, status, kind, deadline, created_at')
        .eq('organization_id', orgId)
        .order('created_at', { ascending: false }),
      supabase
        .from('applications')
        .select(
          'id, status, created_at, applicant:profiles(id, full_name, email, headline, skills), opportunity:opportunities!inner(id, title, organization_id)',
        )
        .eq('opportunity.organization_id', orgId)
        .order('created_at', { ascending: false })
        .limit(6),
      supabase
        .from('applications')
        .select('id, opportunity:opportunities!inner(organization_id)', { count: 'exact', head: true })
        .eq('opportunity.organization_id', orgId),
      supabase
        .from('applications')
        .select('id, opportunity:opportunities!inner(organization_id)', { count: 'exact', head: true })
        .eq('opportunity.organization_id', orgId)
        .eq('status', 'applied'),
    ]);

  const o = org as Organization | null;
  const rows = listings ?? [];
  const n = (s: string) => rows.filter((l) => l.status === s).length;
  const recent = (apps ?? []) as unknown as Application[];

  return (
    <div className="space-y-7">
      <Hero
        name={profile.full_name || 'Recruiter'}
        note={o?.name || 'Recruiter desk'}
        subtitle={
          newApplicants
            ? `${newApplicants} applicant${newApplicants === 1 ? '' : 's'} waiting for a first look.`
            : 'Your listings, applicants and interviews in one place.'
        }
      >
        <Link
          href="/employer/listings/new"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-[13.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97]"
        >
          <PlusCircle className="h-4 w-4" aria-hidden /> Post a listing
        </Link>
        <Link
          href="/employer/applicants"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-[13.5px] font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
        >
          <Users className="h-4 w-4 text-[var(--ds-primary-text)]" aria-hidden /> Review applicants
        </Link>
      </Hero>

      {o && !o.verified && (
        <Notice tone="info">
          Your organisation is waiting for admin verification. You can post now — listings go live once an admin approves them.
        </Notice>
      )}

      <div data-stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile
          label="Live"
          value={n('published')}
          href="/employer/listings"
          icon={<CheckCircle2 className="h-4 w-4 text-[#05C165]" />}
          trend="Visible to students"
        />
        <StatTile
          label="In review"
          value={n('pending')}
          href="/employer/listings"
          icon={<Clock className="h-4 w-4 text-[#B45309]" />}
          trend="Awaiting admin"
        />
        <StatTile
          label="Drafts"
          value={n('draft')}
          href="/employer/listings"
          icon={<FileText className="h-4 w-4 text-[#64748B]" />}
          trend="Not submitted"
        />
        <StatTile
          label="Applicants"
          value={totalApplicants ?? 0}
          href="/employer/applicants"
          icon={<Users className="h-4 w-4 text-[var(--ds-primary-text)]" />}
          trend={`${newApplicants ?? 0} new`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <UnstopSectionHeading title="Latest Applicants" href="/employer/applicants" />
          {recent.length ? (
            <ul data-stagger className="divide-y divide-[var(--ds-border)] overflow-hidden rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)]">
              {recent.map((a) => (
                <li key={a.id}>
                  <Link
                    href={a.applicant?.id ? `/employer/candidates/${a.applicant.id}` : '/employer/applicants'}
                    className="flex items-center gap-3 p-4 transition-colors hover:bg-[var(--ds-surface-muted)]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ds-primary-soft)] text-[13px] font-semibold text-[var(--ds-primary-text)]">
                      {(a.applicant?.full_name || '?')
                        .split(' ')
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-[var(--ds-heading)]">
                        {a.applicant?.full_name || 'Applicant'}
                      </p>
                      <p className="truncate text-[12px] text-[var(--ds-text-muted)]">
                        {a.opportunity?.title} · {formatDate(a.created_at)}
                      </p>
                    </div>
                    <StatusBadge status={a.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No applicants yet" icon={<Users className="h-6 w-6" />}>
              Applications appear here as soon as students apply to your live listings.
            </EmptyState>
          )}
        </section>
        <section>
          <UnstopSectionHeading title="Your Listings" href="/employer/listings" />
          {rows.length ? (
            <ul data-stagger className="space-y-2.5">
              {rows.slice(0, 5).map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/employer/listings/${l.id}`}
                    className="us-card us-card-hover group flex items-center justify-between gap-3 p-3.5"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[13.5px] font-semibold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary-text)]">
                        {l.title}
                      </span>
                      <span className="block text-[12px] capitalize text-[var(--ds-text-muted)]">
                        {l.kind}
                        {l.deadline ? ` · ${daysLeft(l.deadline)}` : ''}
                      </span>
                    </span>
                    <StatusBadge status={l.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="No listings yet"
              icon={<Briefcase className="h-6 w-6" />}
              action={
                <ButtonLink href="/employer/listings/new" variant="primary" size="sm">
                  Post your first
                </ButtonLink>
              }
            />
          )}
        </section>
      </div>
    </div>
  );
}

/* ───────────── Admin ───────────── */
async function AdminHome({ profile }: { profile: Profile }) {
  const { supabase } = await requireProfile();

  const [
    { count: pendingCount },
    { count: unverifiedOrgs },
    { count: totalUsers },
    { count: liveOpps },
    { data: pending },
    { data: orgs },
    { data: newUsers },
  ] = await Promise.all([
    supabase.from('opportunities').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('organizations').select('id', { count: 'exact', head: true }).eq('verified', false),
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('opportunities').select('id', { count: 'exact', head: true }).eq('status', 'published'),
    supabase
      .from('opportunities')
      .select('id, title, kind, created_at, organization:organizations(name)')
      .eq('status', 'pending')
      .order('created_at')
      .limit(5),
    supabase
      .from('organizations')
      .select('id, name, location, created_at')
      .eq('verified', false)
      .order('created_at')
      .limit(5),
    supabase.from('profiles').select('id, full_name, email, role, created_at').order('created_at', { ascending: false }).limit(5),
  ]);

  const queue = (pendingCount ?? 0) + (unverifiedOrgs ?? 0);

  return (
    <div className="space-y-7">
      <Hero
        name={profile.full_name || 'Admin'}
        note="Admin desk"
        subtitle={
          queue ? `${queue} item${queue === 1 ? '' : 's'} in the moderation queue.` : 'Inbox zero — the moderation queue is clear.'
        }
      >
        <Link
          href="/admin/opportunities"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-[13.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97]"
        >
          <ShieldCheck className="h-4 w-4" aria-hidden /> Review queue
        </Link>
        <Link
          href="/admin/analytics"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-[13.5px] font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
        >
          Analytics
        </Link>
      </Hero>

      <div data-stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile
          label="Pending listings"
          value={pendingCount ?? 0}
          href="/admin/opportunities"
          icon={<AlertCircle className="h-4 w-4 text-[#DC2626]" />}
          trend="Need a decision"
        />
        <StatTile
          label="Unverified orgs"
          value={unverifiedOrgs ?? 0}
          href="/dashboard/admin/organizations"
          icon={<Building2 className="h-4 w-4 text-[#B45309]" />}
          trend="Verification queue"
        />
        <StatTile
          label="Members"
          value={totalUsers ?? 0}
          href="/admin/users"
          icon={<Users className="h-4 w-4 text-[var(--ds-primary-text)]" />}
          trend="All roles"
        />
        <StatTile
          label="Live listings"
          value={liveOpps ?? 0}
          href="/dashboard/opportunities"
          icon={<Sparkles className="h-4 w-4 text-[var(--ds-success)]" />}
          trend="Published"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <AdminList
          title="Listings to review"
          href="/admin/opportunities"
          empty="No listings waiting."
          items={(
            (pending ?? []) as unknown as {
              id: string;
              title: string;
              kind: string;
              created_at: string;
              organization: { name: string } | null;
            }[]
          ).map((p) => ({
            id: p.id,
            primary: p.title,
            secondary: `${p.organization?.name ?? '—'} · ${p.kind}`,
            meta: formatDate(p.created_at),
          }))}
        />
        <AdminList
          title="Orgs to verify"
          href="/dashboard/admin/organizations"
          empty="Every organisation is verified."
          items={(orgs ?? []).map((o) => ({
            id: o.id,
            primary: o.name,
            secondary: o.location ?? 'No location',
            meta: formatDate(o.created_at),
          }))}
        />
        <AdminList
          title="Newest members"
          href="/admin/users"
          empty="No members yet."
          items={(newUsers ?? []).map((u) => ({
            id: u.id,
            primary: u.full_name || u.email || 'Unnamed',
            secondary: u.role,
            meta: formatDate(u.created_at),
          }))}
        />
      </div>
    </div>
  );
}

function AdminList({
  title,
  href,
  empty,
  items,
}: {
  title: string;
  href: string;
  empty: string;
  items: { id: string; primary: string; secondary: string; meta: string | null }[];
}) {
  return (
    <section>
      <UnstopSectionHeading title={title} href={href} linkLabel="Open" />
      <div data-reveal className="us-card overflow-hidden">
        {items.length ? (
          <ul className="divide-y divide-[var(--ds-border)]">
            {items.map((i) => (
              <li key={i.id}>
                <Link href={href} className="block px-4 py-3 transition-colors hover:bg-[var(--ds-canvas)]">
                  <p className="truncate text-[13.5px] font-bold text-[var(--ds-heading)]">{i.primary}</p>
                  <p className="flex justify-between gap-2 text-[12px] capitalize text-[var(--ds-text-muted)]">
                    <span className="truncate">{i.secondary}</span>
                    <span className="shrink-0 tabular-nums">{i.meta}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex items-center justify-center gap-2 px-4 py-10 text-[13px] font-medium text-[var(--ds-text-muted)]">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" /> {empty}
          </p>
        )}
      </div>
    </section>
  );
}

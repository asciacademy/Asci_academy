import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Route,
  Sparkles,
  Trophy,
} from 'lucide-react';
import CourseCoverArt from '@/components/learn/CourseCoverArt';
import { LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import type { ProjectBlueprint } from '@/lib/craft-projects-data';
import type { CourseLevel, OpportunityKind } from '@/lib/types';
import { PaperCard, SketchBorder } from './Surfaces';
import { ProgressIndicator } from './Controls';
import { CompanyLogoBadge, VerifiedOrgIcon } from '@/components/CompanyLogoBadge';

export type TactileCourseItem = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  level: CourseLevel;
  instructor_name: string | null;
  topic?: { slug: string; name: string } | null;
  lessonCount?: number;
  minutes?: number;
  progress?: number | null;
};

export function CourseCard({
  course,
  tag,
  featured = false,
  className = '',
}: {
  course: TactileCourseItem;
  tag?: string;
  featured?: boolean;
  className?: string;
}) {
  const isResumable = course.progress != null && course.progress > 0;

  return (
    <PaperCard
      interactive
      accentCorner={isResumable ? 'blue' : featured ? 'blue' : undefined}
      className={`group flex flex-col overflow-hidden bg-white ${className}`}
    >
      <Link
        href={isResumable ? `/learn/${course.slug}` : `/courses/${course.slug}`}
        className={`flex flex-1 ${featured ? 'flex-col md:flex-row' : 'flex-col'}`}
      >
        <div
          className={`relative overflow-hidden border-b border-[var(--tl-rule)] bg-[#0B1020] md:border-b-0 ${
            featured
              ? 'aspect-[16/9] md:aspect-auto md:w-[44%] md:shrink-0 md:border-r md:border-[var(--tl-rule)]'
              : 'aspect-[16/9]'
          }`}
        >
          {course.cover_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={course.cover_url}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full">
              <CourseCoverArt
                slug={course.slug}
                topicSlug={course.topic?.slug}
                title={course.title}
                topicName={course.topic?.name}
                badge={tag ?? 'Free lessons'}
                levelLabel={LEVEL_LABEL[course.level]}
              />
            </div>
          )}
          {course.cover_url && (
            <span className="absolute right-3 top-3 rounded-full bg-[#0B1020]/80 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              {tag ?? 'Free lessons'}
            </span>
          )}
        </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-5 sm:p-6' : 'p-4 sm:p-5'}`}>
        {course.topic?.name && (
          <span className="inline-block w-fit rounded-full bg-[#F2F8FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0073E6]">
            {course.topic.name}
          </span>
        )}
        <h3
          className={`mt-2 line-clamp-2 font-bold leading-snug text-[#1C4980] transition-colors group-hover:text-[#0073E6] ${
            featured ? 'text-[20px] sm:text-[22px]' : 'text-[16px]'
          }`}
        >
          {course.title}
        </h3>
        {course.subtitle && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#475569]">
            {course.subtitle}
          </p>
        )}
        {course.instructor_name && (
          <p className="mt-2.5 text-[12px] font-medium text-[#64748B]">
            {course.instructor_name}
          </p>
        )}

          {isResumable && <ProgressIndicator value={course.progress!} className="mt-3" />}

          <div className="mt-auto flex items-center justify-between gap-2 pt-3.5 text-[12px] font-medium text-[var(--tl-ink-muted)]">
            <div className="flex flex-wrap items-center gap-3 tl-mono">
              <span className="inline-flex items-center gap-1">
                <BarChart3 className="h-3.5 w-3.5 text-[var(--tl-blue)]" aria-hidden />
                {LEVEL_LABEL[course.level]}
              </span>
              {course.lessonCount != null && (
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden />
                  {course.lessonCount} lessons
                </span>
              )}
              {!!course.minutes && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {formatMinutes(course.minutes)}
                </span>
              )}
            </div>
            <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--tl-blue)]">
              {isResumable ? 'Resume' : 'View course'}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </PaperCard>
  );
}

export type TactileOpportunityItem = {
  id: string;
  kind: OpportunityKind;
  title: string;
  company: string;
  location: string | null;
  tags: string[];
  meta: string | null;
  date: string | null;
  url: string;
  logoUrl?: string | null;
  verified?: boolean;
  source: string;
  external?: boolean;
  eligibility?: string | null;
  statusLabel?: string | null;
};

const KIND_STYLE: Record<OpportunityKind, { label: string; badge: string; action: string }> = {
  hackathon: {
    label: 'Hackathon',
    badge: 'bg-[#FFF8DE] text-[#B45309]',
    action: 'Register',
  },
  competition: {
    label: 'Competition',
    badge: 'bg-[#EBE7FD] text-[#6548EE]',
    action: 'Compete',
  },
  internship: {
    label: 'Internship',
    badge: 'bg-[#DEF7EB] text-[#049A51]',
    action: 'Apply',
  },
  job: {
    label: 'Full-Time',
    badge: 'bg-[#F2F8FE] text-[#0073E6]',
    action: 'View role',
  },
};

export function OpportunityCard({ item }: { item: TactileOpportunityItem }) {
  const style = KIND_STYLE[item.kind];
  const isExternal = item.external ?? item.url.startsWith('http');

  const body = (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style.badge}`}>
          {style.label}
        </span>
        <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#64748B]">
          {item.statusLabel ?? `via ${item.source}`}
        </span>
      </div>

      <div className="mt-3.5 flex items-start gap-3">
        <CompanyLogoBadge company={item.company} logoUrl={item.logoUrl} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15.5px] font-bold leading-snug text-[#1C4980] transition-colors group-hover:text-[#0073E6]">
            {item.title}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-[#475569]">
            <span className="truncate">{item.company}</span>
            <VerifiedOrgIcon verified={item.verified} />
          </p>
        </div>
      </div>

      {item.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3.5 text-[12px]">
        <span className="inline-flex min-w-0 items-center gap-1 truncate font-medium text-[#64748B]">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">{item.location ?? 'Remote / Online'}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DEF7EB] px-2.5 py-0.5 text-[11px] font-bold text-[#049A51]">
          {item.meta ? item.meta.slice(0, 20) : style.action}
          {isExternal ? (
            <ExternalLink className="h-3 w-3" aria-hidden />
          ) : (
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          )}
        </span>
      </div>
    </div>
  );

  return (
    <div className="tl-card-interactive group flex h-full flex-col rounded-2xl border border-[#E2E2E2] bg-white">
      {isExternal ? (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex-1">
          {body}
        </a>
      ) : (
        <Link href={item.url} className="flex-1">
          {body}
        </Link>
      )}
    </div>
  );
}

/** Semantic variants sharing the OpportunityCard implementation */
export function CompetitionCard({ item }: { item: TactileOpportunityItem }) {
  return <OpportunityCard item={item} />;
}

export function InternshipCard({ item }: { item: TactileOpportunityItem }) {
  return <OpportunityCard item={item} />;
}

export function JobCard({ item }: { item: TactileOpportunityItem }) {
  return <OpportunityCard item={item} />;
}

export type ProjectBlueprintItem = Pick<
  ProjectBlueprint,
  'title' | 'difficulty' | 'duration' | 'description' | 'technologies' | 'outcomes' | 'statusNote'
> & {
  slug?: string;
  href: string;
  actionLabel: string;
  previewHeader?: string;
  previewLines?: string[];
};

export function ProjectCard({ project }: { project: ProjectBlueprintItem }) {
  return (
    <div className="tl-card-interactive group flex flex-col rounded-2xl border border-[#E2E2E2] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#F2F8FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0073E6]">
          {project.difficulty}
        </span>
        <span className="tl-mono inline-flex items-center gap-1 text-[12px] font-medium text-[#64748B]">
          <Clock className="h-3.5 w-3.5" aria-hidden />
          {project.duration}
        </span>
      </div>

      {project.previewHeader && project.previewLines && (
        <div className="mt-3.5 overflow-hidden rounded-xl border border-[#1E293B] bg-[#0F172A] p-3 text-white">
          <p className="tl-mono text-[10.5px] text-[#93C5FD]">{project.previewHeader}</p>
          <pre className="tl-mono mt-1.5 overflow-hidden text-[11px] leading-[1.45] text-white/80">
            <code>{project.previewLines.slice(0, 2).join('\n')}</code>
          </pre>
        </div>
      )}

      <h3 className="mt-3.5 text-[16.5px] font-bold leading-snug text-[#1C4980] group-hover:text-[#0073E6]">
        {project.title}
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
        {project.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-3.5 text-[12.5px] text-[#475569]">
        {project.outcomes.slice(0, 2).map((out) => (
          <li key={out} className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#049A51]" aria-hidden />
            <span>{out}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-4">
        <span className="text-[12px] font-medium text-[#64748B]">
          {project.statusNote}
        </span>
        <Link
          href={project.href}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0073E6] px-3.5 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#005BB8] active:scale-[0.97]"
        >
          <span>{project.actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export function CareerPathCard({
  title,
  subtitle,
  href,
  courseCount,
  badge,
  stepIndex,
  difficulty,
  skills,
  milestones,
}: {
  title: string;
  subtitle: string;
  href: string;
  courseCount: number;
  badge?: string;
  stepIndex: number;
  difficulty?: string;
  skills?: string[];
  milestones?: string[];
}) {
  const tones = ['bg-[#F2F8FE] text-[#0073E6]', 'bg-[#FFF8DE] text-[#B45309]', 'bg-[#DEF7EB] text-[#049A51]'];
  return (
    <div className="tl-card-interactive group flex flex-col rounded-2xl border border-[#E2E2E2] bg-white p-5">
      <Link href={href} className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tones[stepIndex % tones.length]}`}
          >
            <Route className="h-3.5 w-3.5" aria-hidden />
            {badge ?? `Path ${stepIndex + 1}`}
          </span>
          <span className="tl-mono text-[11.5px] font-semibold text-[#64748B]">
            {courseCount > 0
              ? `${courseCount} ${courseCount === 1 ? 'course' : 'courses'}`
              : difficulty ?? 'Guided track'}
          </span>
        </div>
        <h3 className="mt-3 text-[16.5px] font-bold leading-snug text-[#1C4980] group-hover:text-[#0073E6]">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#475569]">
          {subtitle}
        </p>

        {skills && skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {skills.slice(0, 3).map((s) => (
              <span
                key={s}
                className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {milestones && milestones.length > 0 && (
          <p className="mt-2.5 text-[12px] font-medium text-[#64748B]">
            Milestone: <span className="font-semibold text-[#1C4980]">{milestones[0]}</span>
          </p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-[#F1F5F9] pt-3.5 text-[12.5px] font-bold text-[#0073E6]">
          <span>Explore path</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </div>
      </Link>
    </div>
  );
}

export function ChallengeCard({
  title,
  organizer,
  description,
  meta,
  href,
  eligibility,
  mode,
  deadline,
}: {
  title: string;
  organizer: string;
  description: string;
  meta: string | null;
  href: string;
  eligibility?: string | null;
  mode?: string | null;
  deadline?: string | null;
}) {
  const external = href.startsWith('http');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <SketchBorder tone="yellow">
          <Trophy className="h-3.5 w-3.5" aria-hidden />
          Competition Spotlight
        </SketchBorder>
        <span className="tl-mono text-[12.5px] font-semibold text-[var(--tl-ink-soft)]">
          {organizer}
        </span>
      </div>

      <h3 className="tl-display text-[clamp(1.55rem,2.6vw,2.25rem)] leading-[1.08]">{title}</h3>
      <p className="text-[15px] leading-relaxed text-[var(--tl-ink-soft)]">{description}</p>

      <div className="flex flex-wrap gap-2.5 text-[12.5px] font-semibold">
        {mode && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E9F0] bg-[#F6F8FA] px-3 py-1 text-[#0A192D]">
            <MapPin className="h-3.5 w-3.5 text-[#0D6EFD]" aria-hidden />
            {mode}
          </span>
        )}
        {eligibility && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E9F0] bg-[#F6F8FA] px-3 py-1 text-[#0A192D]">
            {eligibility}
          </span>
        )}
        {deadline && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E94438]/35 bg-[#FDECEB] px-3 py-1 text-[#B91C1C]">
            <Calendar className="h-3.5 w-3.5" aria-hidden />
            {deadline}
          </span>
        )}
        {meta && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#049A51]/30 bg-[#DEF7EB] px-3 py-1 text-[#03743D]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {meta}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        {external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="tl-btn tl-btn-primary"
          >
            <span>Participate Now</span>
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        ) : (
          <Link href={href} className="tl-btn tl-btn-primary">
            <span>Participate Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
        <Link href="/compete" className="tl-btn tl-btn-secondary">
          All Competitions
        </Link>
      </div>
    </div>
  );
}

export function CertificateCard({
  title,
  recipient,
  issuer,
  code,
  issuedAt,
}: {
  title: string;
  recipient: string;
  issuer: string;
  code: string;
  issuedAt: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-[var(--tl-shadow-md)] sm:p-8">
      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0D6EFD]">
            <Award className="h-4 w-4" aria-hidden />
            ASCI Academy Credential
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#ECFDF5] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#047857]">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
            Verifiable
          </span>
        </div>

        <p className="mt-5 text-[12.5px] font-medium text-[#64748B]">Issued to</p>
        <p className="tl-display mt-0.5 text-[24px]">{recipient}</p>
        <p className="mt-2 text-[14px] text-[#475569]">
          For completing all required lessons, quizzes &amp; code checks in
        </p>
        <p className="mt-1 text-[17px] font-bold text-[#0D6EFD]">{title}</p>

        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#E2E8F0] pt-4 text-[12px]">
          <div>
            <p className="text-[#64748B]">Issuer</p>
            <p className="font-semibold text-[#0F172A]">{issuer}</p>
          </div>
          <div>
            <p className="text-[#64748B]">Issued</p>
            <p className="font-semibold text-[#0F172A]">{issuedAt}</p>
          </div>
          <div>
            <p className="text-[#64748B]">Verify ID</p>
            <p className="tl-mono font-semibold text-[#0F172A]">{code}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ActivityCard({
  title,
  tag,
  meta,
  description,
  href,
}: {
  title: string;
  tag: string;
  meta: string;
  description: string;
  href: string;
}) {
  return (
    <PaperCard interactive className="group flex flex-col p-5">
      <Link href={href} className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-semibold text-[#0D6EFD]">{tag}</span>
          <span className="tl-mono text-[11.5px] text-[#64748B]">{meta}</span>
        </div>
        <h3 className="mt-2 text-[16px] font-bold leading-snug text-[#0F172A] group-hover:text-[#0D6EFD]">
          {title}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
          {description}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[12.5px] font-semibold text-[#0D6EFD]">
          Open <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </span>
      </Link>
    </PaperCard>
  );
}

export function ProfileCard({
  name,
  roleLabel,
  headline,
  skills,
}: {
  name: string;
  roleLabel: string;
  headline: string;
  skills: string[];
}) {
  return (
    <PaperCard className="p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[14px] font-bold text-[#0D6EFD]">
          {name
            .split(/\s+/)
            .map((p) => p[0])
            .slice(0, 2)
            .join('')
            .toUpperCase()}
        </span>
        <div>
          <p className="text-[15.5px] font-bold text-[#0F172A]">{name}</p>
          <p className="text-[12px] font-medium text-[#64748B]">{roleLabel}</p>
        </div>
      </div>
      <p className="mt-3 text-[13.5px] text-[#475569]">{headline}</p>
      {skills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <span
              key={s}
              className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11.5px] font-medium text-[#334155]"
            >
              {s}
            </span>
          ))}
        </div>
      )}
    </PaperCard>
  );
}

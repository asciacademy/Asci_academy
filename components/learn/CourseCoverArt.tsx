import React from 'react';
import {
  Cloud,
  Code2,
  Compass,
  Database,
  GitBranch,
  Globe,
  Terminal,
} from 'lucide-react';

export type CourseArtKind = 'python' | 'web' | 'sql' | 'cloud' | 'git' | 'career' | 'general';

export function resolveCourseArtKind(slug = '', topicSlug = '', title = ''): CourseArtKind {
  const key = `${topicSlug} ${slug} ${title}`.toLowerCase();
  if (key.includes('git') || key.includes('github') || key.includes('tools-workflow')) return 'git';
  if (key.includes('python') || key.includes('programming')) return 'python';
  if (key.includes('web') || key.includes('html') || key.includes('css') || key.includes('javascript')) return 'web';
  if (key.includes('sql') || key.includes('data')) return 'sql';
  if (key.includes('cloud') || key.includes('devops') || key.includes('linux') || key.includes('docker')) return 'cloud';
  if (key.includes('career') || key.includes('interview') || key.includes('portfolio')) return 'career';
  return 'general';
}

const ART_THEME: Record<
  CourseArtKind,
  {
    pillText: string;
    shortTag: string;
    coverBg: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  python: {
    pillText: 'Programming fundamentals',
    shortTag: 'Python & Logic',
    coverBg: 'bg-gradient-to-br from-[#F0F6FF] via-[#F5F8FF] to-[#E8F1FF] dark:from-[#0A0A0A] dark:via-[#071124] dark:to-[#0A1931]',
    Icon: Terminal,
  },
  web: {
    pillText: 'Web development',
    shortTag: 'HTML, CSS & JS',
    coverBg: 'bg-gradient-to-br from-[#F5F5F7] via-[#F0F6FF] to-[#E8F1FF] dark:from-[#0A0A0A] dark:via-[#0A0A0A] dark:to-[#07142B]',
    Icon: Globe,
  },
  sql: {
    pillText: 'Data & AI',
    shortTag: 'SQL & Queries',
    coverBg: 'bg-gradient-to-br from-[#F0F6FF] via-[#F5F5F7] to-[#E8F1FF] dark:from-[#0A0A0A] dark:via-[#081224] dark:to-[#0A0A0A]',
    Icon: Database,
  },
  cloud: {
    pillText: 'Cloud & DevOps',
    shortTag: 'Linux & Docker',
    coverBg: 'bg-gradient-to-br from-[#F5F5F7] via-[#F0F6FF] to-[#ECEFF5] dark:from-[#0A0A0A] dark:via-[#091220] dark:to-[#111111]',
    Icon: Cloud,
  },
  git: {
    pillText: 'Tools & workflow',
    shortTag: 'Git & GitHub',
    coverBg: 'bg-gradient-to-br from-[#F5F5F7] via-[#F5F5F7] to-[#F0F6FF] dark:from-[#0A0A0A] dark:via-[#111111] dark:to-[#07142B]',
    Icon: GitBranch,
  },
  career: {
    pillText: 'Career skills',
    shortTag: 'Interview Prep',
    coverBg: 'bg-gradient-to-br from-[#F0F6FF] via-[#FFFFFF] to-[#F5F5F7] dark:from-[#0A0A0A] dark:via-[#0A0A0A] dark:to-[#0E1729]',
    Icon: Compass,
  },
  general: {
    pillText: 'Software Craft',
    shortTag: 'Core Track',
    coverBg: 'bg-gradient-to-br from-[#F0F6FF] via-[#F5F5F7] to-[#E8F1FF] dark:from-[#0A0A0A] dark:via-[#071124] dark:to-[#0A1931]',
    Icon: Code2,
  },
};

export default function CourseCoverArt({
  slug,
  topicSlug,
  title,
  topicName,
  badge,
  levelLabel,
}: {
  slug?: string;
  topicSlug?: string | null;
  title?: string;
  topicName?: string | null;
  badge?: string;
  levelLabel?: string;
}) {
  const kind = resolveCourseArtKind(slug, topicSlug ?? '', title);
  const theme = ART_THEME[kind];
  const Icon = theme.Icon;

  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-4 ${theme.coverBg}`}>
      {/* Subtle geometric arc motif in logo blue */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 140"
        className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-48 opacity-40 dark:opacity-25"
        fill="none"
      >
        <circle cx="195" cy="95" r="64" stroke="#0259FB" strokeWidth="1.5" strokeOpacity="0.35" />
        <circle cx="195" cy="95" r="42" stroke="#0A8EFC" strokeWidth="1.5" strokeOpacity="0.45" />
      </svg>

      {/* Top Tag Row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="truncate rounded-full border border-[var(--ds-border)] bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#063992] dark:bg-black/80 dark:text-[#EDEDED]">
          {topicName ?? theme.pillText}
        </span>
        {(badge || levelLabel) && (
          <span className="shrink-0 rounded-full border border-[var(--ds-border)] bg-white/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--ds-primary-text)] dark:bg-black/80">
            {badge ?? levelLabel}
          </span>
        )}
      </div>

      {/* Clean Minimal Focal Icon & Track Label */}
      <div className="relative z-10 flex items-center gap-3 pt-2">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--ds-border)] bg-white text-[#0259FB] shadow-2xs dark:bg-[#141414] dark:text-[#29BFFB]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-[#063992] dark:text-[#EDEDED]">
          {theme.shortTag}
        </span>
      </div>
    </div>
  );
}

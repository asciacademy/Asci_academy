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
    iconTone: string;
    ringStroke: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  python: {
    pillText: 'Programming fundamentals',
    shortTag: 'Python & Logic',
    coverBg: 'bg-[#DEEDFC]',
    iconTone: 'text-[#0073E6]',
    ringStroke: '#BFDBFE',
    Icon: Terminal,
  },
  web: {
    pillText: 'Web development',
    shortTag: 'HTML, CSS & JS',
    coverBg: 'bg-[#EBE7FD]',
    iconTone: 'text-[#6548EE]',
    ringStroke: '#DDD6FE',
    Icon: Globe,
  },
  sql: {
    pillText: 'Data & AI',
    shortTag: 'SQL & Queries',
    coverBg: 'bg-[#DEF7EB]',
    iconTone: 'text-[#049A51]',
    ringStroke: '#A7F3D0',
    Icon: Database,
  },
  cloud: {
    pillText: 'Cloud & DevOps',
    shortTag: 'Linux & Docker',
    coverBg: 'bg-[#F2F8FE]',
    iconTone: 'text-[#1C4980]',
    ringStroke: '#DEEDFC',
    Icon: Cloud,
  },
  git: {
    pillText: 'Tools & workflow',
    shortTag: 'Git & GitHub',
    coverBg: 'bg-[#FFF8DE]',
    iconTone: 'text-[#B45309]',
    ringStroke: '#FDE68A',
    Icon: GitBranch,
  },
  career: {
    pillText: 'Career skills',
    shortTag: 'Interview Prep',
    coverBg: 'bg-[#FCE6EE]',
    iconTone: 'text-[#DB2777]',
    ringStroke: '#FBCFE8',
    Icon: Compass,
  },
  general: {
    pillText: 'Software Craft',
    shortTag: 'Core Track',
    coverBg: 'bg-[#F2F8FE]',
    iconTone: 'text-[#0073E6]',
    ringStroke: '#DEEDFC',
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
      {/* Subtle geometric motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 140"
        className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-48 opacity-75"
        fill="none"
      >
        <circle cx="195" cy="95" r="64" stroke={theme.ringStroke} strokeWidth="2" />
        <circle cx="195" cy="95" r="42" stroke={theme.ringStroke} strokeWidth="2" />
      </svg>

      {/* Top Tag Row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="truncate rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#1C4980]">
          {topicName ?? theme.pillText}
        </span>
        {(badge || levelLabel) && (
          <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-bold text-[#049A51]">
            {badge ?? levelLabel}
          </span>
        )}
      </div>

      {/* Clean Minimal Focal Icon & Track Label */}
      <div className="relative z-10 flex items-center gap-3 pt-2">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white shadow-xs ${theme.iconTone}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-[12.5px] font-bold tracking-tight text-[#1C4980]/85">
          {theme.shortTag}
        </span>
      </div>
    </div>
  );
}

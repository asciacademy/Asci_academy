import Link from 'next/link';
import type { ReactNode } from 'react';
import Logo from '@/components/Logo';
import { Notice } from '@/components/ui';
import { supabaseConfigured } from '@/lib/supabase/env';
import { ArrowLeft, BadgeCheck, Bell, Building2, Check, GraduationCap, ListChecks, Search, Terminal } from 'lucide-react';

export interface AuthShellProps {
  title: string;
  subtitle?: ReactNode;
  panelBadge?: string;
  panelTitle?: string;
  panelDescription?: string;
  panelPoints?: string[];
  panelIllustration?: ReactNode;
  children: ReactNode;
}

const DEFAULT_POINTS = [
  'Internships, jobs, competitions, and hackathons in one place',
  'Apply once with your profile and track every application',
  'Structured courses and browser Web Worker sandboxes',
];

const POINT_ICONS = [Search, ListChecks, Bell, Check];

export default function AuthShell({
  title,
  subtitle,
  panelBadge = 'Software Craft & Intelligence',
  panelTitle = 'Where your code speaks louder than your resume.',
  panelDescription = 'A career and learning platform for engineers: master core skills, prove them in code, and apply to verified roles.',
  panelPoints = DEFAULT_POINTS,
  panelIllustration,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-text)] lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      {/* Left Panel */}
      <aside
        className="relative hidden border-r border-[var(--ds-border)] bg-[var(--ds-surface)] p-10 text-[var(--ds-text)] lg:flex lg:flex-col lg:justify-between xl:p-12"
        aria-hidden
      >
        <Link href="/" tabIndex={-1} className="relative z-10 inline-flex w-fit">
          <Logo size="md" />
        </Link>

        <div className="relative z-10 my-auto max-w-[440px] space-y-6 py-8">
          <span className="inline-flex items-center gap-1.5 rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-3 py-1 text-xs font-medium text-[var(--ds-primary)]">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
            {panelBadge}
          </span>
          <h2 className="font-display text-balance text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--ds-text)] xl:text-[34px]">
            {panelTitle}
          </h2>
          <p className="text-pretty text-[15px] leading-relaxed text-[var(--ds-text-muted)]">{panelDescription}</p>

          {panelIllustration ? (
            <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-4">
              {panelIllustration}
            </div>
          ) : (
            <div className="flex items-center gap-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[var(--ds-radius-md)] bg-[#0F172A] text-[#F59E0B]">
                <Terminal className="h-5 w-5" aria-hidden />
              </div>
              <div className="text-[13px] leading-snug text-[var(--ds-text-muted)]">
                <p className="font-semibold text-[var(--ds-text)]">Learn. Build. Become.</p>
                <p className="mt-0.5">Browser sandboxes, real test assertions, and verifiable certificates.</p>
              </div>
            </div>
          )}

          {panelPoints.length > 0 && (
            <ul className="space-y-3 border-t border-[var(--ds-border)] pt-5">
              {panelPoints.map((pt, i) => {
                const Icon = POINT_ICONS[i % POINT_ICONS.length];
                return (
                  <li key={pt} className="flex items-center gap-3 text-sm font-medium text-[var(--ds-text)]">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] text-[var(--ds-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    {pt}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <p className="relative z-10 text-xs text-[var(--ds-text-muted)]">
          © {new Date().getFullYear()} ASCI Academy
        </p>
      </aside>

      {/* Right Form Column */}
      <main id="main-content" className="relative flex min-h-screen flex-col bg-[var(--ds-canvas)] px-4 py-6 sm:px-10 lg:px-14">
        <div className="relative flex items-center justify-between">
          <Link href="/" className="inline-flex min-h-11 items-center lg:hidden" aria-label="ASCI Academy home">
            <Logo size="sm" />
          </Link>
          <Link
            href="/"
            className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-[var(--ds-radius-md)] px-3 text-sm font-medium text-[var(--ds-text-muted)] transition-colors hover:bg-[var(--ds-surface)] hover:text-[var(--ds-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>

        <div className="relative mx-auto my-auto w-full max-w-[440px] py-8">
          <div className="mb-6">
            <h1 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--ds-text)] sm:text-[32px]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--ds-text-muted)]">{subtitle}</p>
            )}
          </div>

          {!supabaseConfigured && (
            <div className="mb-6">
              <Notice tone="error">
                Authentication is not configured in this environment. Set your Supabase URL and anon key to enable sign in.
              </Notice>
            </div>
          )}

          <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 shadow-[var(--ds-shadow-sm)] sm:p-7">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

/** Student / Employer switch shown at the top of the sign-up forms. */
export function RoleSwitch({ active, next }: { active: 'student' | 'employer'; next?: string }) {
  const qs = next ? `?next=${encodeURIComponent(next)}` : '';
  const items = [
    { key: 'student', href: `/auth/signup/student${qs}`, label: 'Student', icon: GraduationCap },
    { key: 'employer', href: `/auth/signup/employer${qs}`, label: 'Employer', icon: Building2 },
  ] as const;
  return (
    <nav
      aria-label="Account type"
      className="mb-6 grid grid-cols-2 gap-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-1"
    >
      {items.map((it) => {
        const isOn = it.key === active;
        return (
          <Link
            key={it.key}
            href={it.href}
            aria-current={isOn ? 'page' : undefined}
            className={`flex min-h-10 items-center justify-center gap-2 rounded-[6px] text-sm font-medium transition-colors ${
              isOn
                ? 'bg-[var(--ds-primary)] text-[var(--ds-primary-fg)]'
                : 'text-[var(--ds-text-muted)] hover:bg-[var(--ds-surface)] hover:text-[var(--ds-text)]'
            }`}
          >
            <it.icon className="h-4 w-4" aria-hidden="true" />
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}

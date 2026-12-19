import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, Github, Linkedin, Mail, Twitter, Youtube } from 'lucide-react';
import Logo from '@/components/Logo';
import { BRAND } from '@/lib/brand';
import { FOOTER_NAV_COLUMNS } from '@/lib/navigation';

const COLUMNS = FOOTER_NAV_COLUMNS.filter((col) => col.heading !== 'Legal').map((col) => ({
  title: col.heading,
  links: col.links,
}));

const LEGAL = FOOTER_NAV_COLUMNS.find((col) => col.heading === 'Legal')?.links ?? [];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/asciacademy', icon: Github },
  { label: 'X (Twitter)', href: 'https://x.com/asciacademy', icon: Twitter },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/asci-academy', icon: Linkedin },
  { label: 'YouTube', href: 'https://youtube.com/@asciacademy', icon: Youtube },
];

export default function UnstopFooter() {
  return (
    <footer className="border-t border-[var(--ds-border)] bg-[#F5F5F7] text-[var(--ds-text)] dark:border-[#1F1F1F] dark:bg-black">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Top Brand & Social Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--ds-border)] pb-8 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <Link
              href="/"
              aria-label={`${BRAND.name} home`}
              className="inline-flex min-h-11 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              <Logo size="sm" />
            </Link>
            <p className="max-w-[46ch] text-[13.5px] leading-relaxed text-[var(--ds-text-muted)]">
              Learn. Build. Become. Structured Computer Science courses, 14 free language tutorial tracks, browser coding labs, and verified certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" aria-label="Verification and social links">
            <Link
              href="/verify"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-[13px] font-medium text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              <BadgeCheck className="h-4 w-4 text-[var(--ds-primary-text)]" aria-hidden="true" />
              <span>Verify certificate</span>
            </Link>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-[var(--ds-text-muted)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
              >
                <s.icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Full 4-Column Canonical Sitemap + Instructor Note */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-[1fr_1fr_1fr_1fr_1.35fr]">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[12.5px] font-semibold tracking-[-0.01em] text-[var(--ds-heading)]">
                {col.title}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[13px] text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 sm:col-span-4 lg:col-span-1">
            <span className="inline-block rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ds-primary-text)]">
              Instructors
            </span>
            <p className="mt-2.5 text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ds-heading)]">
              Teach Computer Science on ASCI
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--ds-text-muted)]">
              Publish structured courses, coding labs, and quizzes in the studio for CS learners.
            </p>
            <div className="mt-4 flex flex-col gap-2 border-t border-[var(--ds-border)] pt-3.5 text-[12.5px]">
              <Link
                href="/teach"
                className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
              >
                <span>Apply to teach</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="mailto:support@asci.academy"
                className="inline-flex items-center gap-1.5 text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-heading)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>support@asci.academy</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--ds-border)] pt-6 text-[12.5px] text-[var(--ds-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.fullName}). All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

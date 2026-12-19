import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, Github, Linkedin, Mail, Twitter, Youtube } from 'lucide-react';
import Logo from '@/components/Logo';
import { BRAND } from '@/lib/brand';
import { FOOTER_NAV_COLUMNS } from '@/lib/navigation';

const COLUMNS = FOOTER_NAV_COLUMNS.filter((col) => col.heading !== 'Legal').slice(0, 3).map((col) => ({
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
    <footer className="border-t border-[#163B68] bg-[#112C4D] text-white">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* Top Brand & Social Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <Link
              href="/"
              aria-label={`${BRAND.name} home`}
              className="inline-flex min-h-11 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700]"
            >
              <Logo size="sm" inverted />
            </Link>
            <p className="max-w-[48ch] text-sm leading-relaxed text-[#CBD5E1]">
              Learn. Build. Become. Computer Science courses, 14 free language tutorials, browser code sandboxes, and verified certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" aria-label="Verification and social links">
            <Link
              href="/verify"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 text-[13px] font-semibold text-white transition-colors hover:border-[#FFC700] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700] sm:min-h-10"
            >
              <BadgeCheck className="h-4 w-4 text-[#FFC700]" aria-hidden="true" />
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
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-[#CBD5E1] transition-colors hover:border-[#FFC700] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700] sm:h-10 sm:w-10"
              >
                <s.icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Sitemap & Instructor Row */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[13.5px] font-bold text-white">
                {col.title}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[13.5px] text-[#CBD5E1] transition-colors hover:text-[#FFC700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 rounded-2xl border border-white/15 bg-[#1C4980]/60 p-5 lg:col-span-1">
            <span className="inline-block rounded-full bg-[#FFC700] px-2.5 py-0.5 text-[11px] font-bold text-[#1C4980]">
              Instructors
            </span>
            <p className="mt-2.5 text-[15px] font-bold text-white">Teach Computer Science on ASCI</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#DCEBFE]">
              Publish structured courses, coding labs, and quizzes in the studio for CS learners.
            </p>
            <div className="mt-4 flex flex-col gap-2 border-t border-white/15 pt-3.5 text-[13px]">
              <Link
                href="/teach"
                className="inline-flex items-center gap-1 font-semibold text-[#FFC700] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700]"
              >
                <span>Apply to teach</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="mailto:support@asci.academy"
                className="inline-flex items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>support@asci.academy</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-[12.5px] text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[#CBD5E1]">
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.fullName}). All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[#CBD5E1] transition-colors hover:text-[#FFC700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700]"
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

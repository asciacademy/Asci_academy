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
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-14">
      <div className="us-container">
        {/* Top Brand & Social Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <Link href="/" aria-label={`${BRAND.name} home`} className="inline-flex items-center">
              <Logo size="sm" />
            </Link>
            <p className="max-w-[46ch] text-[13.5px] leading-relaxed text-[#475569]">
              Structured engineering courses, browser code execution labs, and verified career opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" aria-label="Social links">
            <Link
              href="/certificates"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 text-[12.5px] font-semibold text-[#1C4980] transition-[border-color,color,transform] duration-150 hover:border-[#0073E6] hover:text-[#0073E6] active:scale-[0.97] sm:h-10"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-[#0073E6]" aria-hidden />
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
                className="grid h-11 w-11 place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-[border-color,color,transform] duration-150 hover:border-[#0073E6] hover:text-[#0073E6] active:scale-[0.96] sm:h-10 sm:w-10"
              >
                <s.icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        {/* Sitemap & Instructor Card */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1fr_1fr_1fr_1.25fr]">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                {col.title}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[13.5px] font-medium text-[#334155] transition-colors duration-150 hover:text-[#0D6EFD]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:col-span-1">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0D6EFD]">
              For Instructors &amp; Partners
            </div>
            <p className="mt-2.5 text-[14.5px] font-semibold text-[#0F172A]">Teach on ASCI Academy</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#475569]">
              Author structured software courses in our studio and earn from optional Course Passes.
            </p>
            <div className="mt-4 flex flex-col gap-2 border-t border-[#E2E8F0] pt-3.5 text-[13px]">
              <Link
                href="/teach"
                className="inline-flex items-center gap-1 font-semibold text-[#0D6EFD] hover:underline"
              >
                <span>Apply to teach</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <a
                href="mailto:support@asci.academy"
                className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                <Mail className="h-3.5 w-3.5 text-[#64748B]" aria-hidden />
                <span>support@asci.academy</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 text-[12.5px] text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.fullName}). All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors duration-150 hover:text-[#0D6EFD]">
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

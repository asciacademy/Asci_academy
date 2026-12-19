import Link from 'next/link';
import Image from 'next/image';
import { Github, Globe, Linkedin, Mail, Twitter, Youtube } from 'lucide-react';
import Logo from '@/components/Logo';
import { BRAND } from '@/lib/brand';

const COLUMNS = [
  {
    title: 'Learn',
    links: [
      { label: 'Courses', href: '/courses' },
      { label: 'Learning paths', href: '/paths' },
      { label: 'Live classes', href: '/dashboard/live-classes' },
      { label: '1:1 Mentors', href: '/dashboard/mentors' },
      { label: 'Teach on ASCI', href: '/teach' },
    ],
  },
  {
    title: 'Careers',
    links: [
      { label: 'Internships', href: '/dashboard/opportunities?kind=internship' },
      { label: 'Jobs', href: '/dashboard/opportunities?kind=job' },
      { label: 'Hackathons', href: '/dashboard/opportunities?kind=hackathon' },
      { label: 'Competitions', href: '/dashboard/opportunities?kind=competition' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Hire with ASCI', href: '/auth/signup/employer' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact support', href: 'mailto:support@asci.academy' },
    ],
  },
];

const LEGAL = [
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Code of conduct', href: '/code-of-conduct' },
];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com', icon: Github },
  { label: 'X (Twitter)', href: 'https://x.com', icon: Twitter },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

export default function FooterSection({
  variant = 'default',
}: {
  variant?: 'default' | 'werkstatt';
}) {
  if (variant === 'werkstatt') {
    return (
      <footer className="border-t-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper)] pt-14 pb-10">
        <div className="hm-container grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link href="/" aria-label="ASCI Academy home" className="inline-flex items-center gap-3">
              <Image
                src={BRAND.logo}
                alt=""
                width={36}
                height={34}
                className="h-9 w-9 border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)] object-contain p-0.5"
              />
              <span className="hm-display text-[22px] text-[var(--hm-ink)]">
                ASCI Academy
              </span>
            </Link>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[var(--hm-ink-2)]">
              Academy of Software Craft &amp; Intelligence. Free software courses, live classes and mentoring, with a path to real internships and jobs.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-[13.5px] font-semibold text-[var(--hm-ink-2)]">
              <span>English · Global</span>
              <a
                href="mailto:support@asci.academy"
                className="hm-link text-[var(--hm-ink)]"
              >
                support@asci.academy
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="hm-display text-[14px] text-[var(--hm-ink)]">
                {col.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-block text-[14.5px] font-medium text-[var(--hm-ink-2)] transition-colors hover:text-[var(--hm-blue)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="hm-container mt-14 flex flex-col gap-4 border-t-2 border-[var(--hm-ink)] pt-6 text-[13px] font-semibold text-[var(--hm-ink-2)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-[var(--hm-ink)]">© {new Date().getFullYear()} ASCI Academy</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[var(--hm-blue)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2" aria-label="Social links">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid h-9 w-9 place-items-center border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)] text-[var(--hm-ink)] transition-colors hover:bg-[var(--hm-ink)] hover:text-[var(--hm-paper-3)]"
              >
                <s.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-line bg-white pt-16 pb-10">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] sm:px-6">
        <div className="space-y-4">
          <Link href="/" aria-label="ASCI Academy home" className="inline-flex">
            <Logo size="md" />
          </Link>
          <p className="max-w-sm text-[14px] leading-relaxed text-navy-muted">
            Academy of Software Craft &amp; Intelligence. Free software courses, live classes and mentoring, with a path to real internships and jobs.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium text-navy-muted">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" aria-hidden />
              English · Global
            </span>
            <a
              href="mailto:support@asci.academy"
              className="inline-flex items-center gap-1.5 text-navy-soft transition-colors hover:text-blue"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden />
              support@asci.academy
            </a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-[12px] font-medium text-navy-subtle">
              {col.title}
            </h2>
            <ul className="mt-4 space-y-1.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-block py-1 text-[14px] font-medium text-navy-soft transition-colors duration-150 hover:text-blue"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto mt-14 flex max-w-[1240px] flex-col gap-4 border-t border-line px-4 pt-6 text-[13px] font-medium text-navy-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-navy-soft">© {new Date().getFullYear()} ASCI Academy. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors duration-150 hover:text-blue">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2" aria-label="Social links">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-canvas text-navy-muted transition-colors duration-150 hover:border-line-strong hover:text-navy"
            >
              <s.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

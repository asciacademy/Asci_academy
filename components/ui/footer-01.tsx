import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AsciLogo } from "@/components/asci-logo";
import { cn } from "@/lib/utils";

/* Layout primitive (Container), flattened from the shared `section` helper. */
const containerWidths = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export interface ContainerProps extends React.ComponentProps<"div"> {
  width?: keyof typeof containerWidths;
}

export function Container({ width = "default", className, ...props }: ContainerProps) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full px-6", containerWidths[width], className)}
      {...props}
    />
  );
}

/*
 * Brand icons for social links, flattened from the shared `social-icons` helper.
 * lucide-react dropped its brand icons in 1.0, so these are used instead.
 * Paths come from Simple Icons (CC0).
 */
export type IconProps = React.ComponentProps<"svg">;

export function BrandIcon({ d, ...props }: IconProps & { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d={d} />
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"
      {...props}
    />
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      {...props}
    />
  );
}

export function XIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z"
      {...props}
    />
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      {...props}
    />
  );
}

/* Small live indicator with a pulsing halo, flattened from the shared `status-dot` helper. */
const tones = {
  success: { dot: "bg-[#0D6EFD]", halo: "bg-[#0D6EFD]/60" },
  warning: { dot: "bg-amber-500", halo: "bg-amber-500/60" },
  danger: { dot: "bg-red-500", halo: "bg-red-500/60" },
  neutral: { dot: "bg-foreground", halo: "bg-foreground/30" },
};

export interface StatusDotProps extends React.ComponentProps<"span"> {
  tone?: keyof typeof tones;
  pulse?: boolean;
}

export function StatusDot({
  tone = "success",
  pulse = true,
  className,
  ...props
}: StatusDotProps) {
  return (
    <span
      aria-hidden
      className={cn("relative flex size-2 shrink-0", className)}
      {...props}
    >
      {pulse && (
        <span
          className={cn(
            "absolute inline-flex size-full animate-ping rounded-full motion-reduce:animate-none",
            tones[tone].halo,
          )}
        />
      )}
      <span
        className={cn(
          "relative inline-flex size-full rounded-full",
          tones[tone].dot,
        )}
      />
    </span>
  );
}

export type FooterLinkItem = string | { label: string; href: string };

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export const ASCI_FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Curriculum",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "DSA Arena", href: "/dsa" },
      { label: "Learning Paths", href: "/courses" },
      { label: "System Design", href: "/courses" },
      { label: "AI & Agents", href: "/courses" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Capstones & Projects", href: "/projects" },
      { label: "Hackathons", href: "/competitions" },
      { label: "Practice Quests", href: "/practice" },
      { label: "Live Masterclasses", href: "/courses" },
      { label: "Certificates", href: "/certificates" },
    ],
  },
  {
    title: "Career Radar",
    links: [
      { label: "Opportunities", href: "/career" },
      { label: "Job Referrals", href: "/career" },
      { label: "Internships", href: "/career" },
      { label: "1:1 Mentorship", href: "/career" },
      { label: "ATS Resume Audit", href: "/career" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ASCI", href: "/" },
      { label: "Community", href: "/community" },
      { label: "Documentation", href: "/docs" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export const ASCI_SOCIALS = [
  { name: "GitHub", href: "https://github.com/asci-academy", icon: GitHubIcon },
  { name: "X", href: "https://x.com/asci_academy", icon: XIcon },
  { name: "LinkedIn", href: "https://linkedin.com/company/asci-academy", icon: LinkedInIcon },
  { name: "YouTube", href: "https://youtube.com/@asciacademy", icon: YouTubeIcon },
];

export interface Footer01Props extends React.ComponentProps<"footer"> {
  brandName?: string;
  brandTagline?: string;
  brandDescription?: string;
  columns?: FooterColumn[];
  socials?: Array<{ name: string; href?: string; icon: React.ComponentType<IconProps> }>;
  watermarkText?: string;
  statusText?: string;
  statusHref?: string;
  statusTone?: keyof typeof tones;
  onSubscribe?: (email: string) => void | Promise<void>;
}

export default function Footer01({
  brandName = "ASCI Academy",
  brandTagline = "Academy of Software Craft & Intelligence",
  brandDescription = "The platform for software craft & intelligence. Master systems, DSA, AI agents, and launch your career. Subscribe to get curriculum updates, once a month. No spam.",
  columns = ASCI_FOOTER_COLUMNS,
  socials = ASCI_SOCIALS,
  watermarkText = "ASCI",
  statusText = "All systems operational",
  statusHref = "#",
  statusTone = "success",
  onSubscribe,
  className,
  ...props
}: Footer01Props) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    onSubscribe?.(email);
    setSubscribed(true);
  };

  return (
    <footer
      className={cn(
        "relative overflow-hidden border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white transition-colors duration-150",
        className
      )}
      {...props}
    >
      <Container className="pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* Brand Info & Newsletter */}
          <div className="flex max-w-sm flex-col gap-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-semibold tracking-tight group"
            >
              <AsciLogo size="sm" showText={false} />
              <div className="flex flex-col">
                <span className="font-sans font-bold text-lg leading-tight tracking-tight text-slate-900 dark:text-white">
                  ASCI<span className="text-[#1769FF]">.</span>
                </span>
                <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  {brandTagline}
                </span>
              </div>
            </Link>

            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              {brandDescription}
            </p>

            <form className="flex gap-2" onSubmit={handleSubmit}>
              <label htmlFor="footer-01-email" className="sr-only">
                Email address
              </label>
              <Input
                id="footer-01-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                disabled={subscribed}
                className="bg-slate-50/80 dark:bg-white/5 border-slate-200 dark:border-white/10 focus-visible:ring-[#1769FF]"
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Subscribe"
                disabled={subscribed}
                className="shrink-0 bg-[#1769FF] hover:bg-[#1258db] text-white shadow-xs"
              >
                {subscribed ? (
                  <Check className="size-4 animate-in zoom-in" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </Button>
            </form>
            {subscribed && (
              <p className="text-xs text-[#0D6EFD] dark:text-blue-400 font-medium -mt-3">
                Thanks for subscribing to ASCI updates!
              </p>
            )}
          </div>

          {/* Navigation Columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                  {column.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => {
                    const isObj = typeof link === "object" && link !== null;
                    const label = isObj ? link.label : link;
                    const href = isObj ? link.href : "#";

                    return (
                      <li key={label}>
                        {href.startsWith("/") ? (
                          <Link
                            href={href}
                            className="text-sm text-slate-600 dark:text-slate-400 transition-colors hover:text-[#1769FF] dark:hover:text-[#38BDF8]"
                          >
                            {label}
                          </Link>
                        ) : (
                          <a
                            href={href}
                            className="text-sm text-slate-600 dark:text-slate-400 transition-colors hover:text-[#1769FF] dark:hover:text-[#38BDF8]"
                          >
                            {label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Bar: Copyright, System Status, Socials */}
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-slate-200/80 dark:border-white/10 py-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:items-center sm:gap-6">
            <span>© {new Date().getFullYear()} {brandName}. All rights reserved.</span>
            <a
              href={statusHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <StatusDot tone={statusTone} />
              {statusText}
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-1.5">
            {socials.map(({ name, href = "#", icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={name}
                className="inline-flex size-8 items-center justify-center rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </Container>

      {/* Massive Brand Watermark at Bottom */}
      {watermarkText && (
        <Container aria-hidden className="pointer-events-none select-none">
          <p className="-mb-[0.22em] bg-gradient-to-b from-slate-900/10 via-slate-900/5 to-transparent dark:from-white/15 dark:via-white/5 dark:to-transparent bg-clip-text text-center text-[clamp(5rem,22vw,16rem)] leading-none font-extrabold tracking-tighter text-transparent">
            {watermarkText}
          </p>
        </Container>
      )}
    </footer>
  );
}

export { Footer01 };

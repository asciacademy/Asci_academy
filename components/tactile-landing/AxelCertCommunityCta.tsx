import Link from 'next/link';
import { ArrowRight, Briefcase, Code2, FolderGit2, Trophy } from 'lucide-react';
import { ScrollAnimation, SectionHeading } from '@/components/tactile';

export default function AxelCertCommunityCta({
  opportunityCount,
  projectCount,
}: {
  signedIn?: boolean;
  opportunityCount: number;
  projectCount: number;
}) {
  return (
    <>
      {/* BAND 5 — Compact Ecosystem Strip: Apply What You Learn */}
      <section className="border-t border-[var(--tl-rule)] bg-[#FAF7F2] py-14 sm:py-16">
        <div className="tl-container">
          <ScrollAnimation>
            <SectionHeading
              note="Beyond coursework"
              title="Apply Your Skills in the Real World."
              subtitle="Reinforce what you learn inside courses through coding challenges, portfolio project blueprints, contests, and engineering roles."
              underlineColor="#229B5B"
            />
          </ScrollAnimation>

          <ScrollAnimation stagger className="mt-8 grid gap-4 md:grid-cols-3">
            <Link
              href="/practice"
              className="tl-card tl-card-interactive group flex flex-col justify-between bg-white p-5"
            >
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--tl-blue-soft)] text-[var(--tl-blue)]">
                  <Code2 className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-3.5 text-[16.5px] font-bold text-[var(--tl-ink)] group-hover:text-[var(--tl-blue)]">
                  Practice Arena
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--tl-ink-soft)]">
                  Solve Python &amp; JavaScript data-structure challenges directly in your browser.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--tl-blue)]">
                Solve challenges{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>

            <Link
              href="/projects"
              className="tl-card tl-card-interactive group flex flex-col justify-between bg-white p-5"
            >
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E7F6EE] text-[#166B3E]">
                  <FolderGit2 className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-3.5 text-[16.5px] font-bold text-[var(--tl-ink)] group-hover:text-[var(--tl-blue)]">
                  Build Portfolio Projects
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--tl-ink-soft)]">
                  Follow {projectCount} structured software engineering project blueprints with clear milestones.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--tl-blue)]">
                Explore projects{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>

            <div className="tl-card flex flex-col justify-between bg-white p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#FFF8D6] text-[#92400E]">
                    <Trophy className="h-5 w-5" aria-hidden />
                  </span>
                  {opportunityCount > 0 && (
                    <span className="tl-mono rounded-full bg-[var(--tl-paper-2)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--tl-ink-muted)]">
                      {opportunityCount} synced
                    </span>
                  )}
                </div>
                <h3 className="mt-3.5 text-[16.5px] font-bold text-[var(--tl-ink)]">
                  Competitions &amp; Careers
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--tl-ink-soft)]">
                  Discover live hackathons, coding competitions, internships, and early-career openings.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-4 text-[13px] font-bold">
                <Link href="/compete" className="text-[var(--tl-blue)] hover:underline">
                  Compete →
                </Link>
                <Link
                  href="/career"
                  className="inline-flex items-center gap-1 text-[var(--tl-ink)] hover:text-[var(--tl-blue)] hover:underline"
                >
                  <Briefcase className="h-3.5 w-3.5" aria-hidden />
                  <span>Career Roles</span>
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* BAND 6 — Architectural Closing CTA */}
      <section className="py-14 sm:py-16">
        <div className="tl-container">
          <ScrollAnimation>
            <div className="relative overflow-hidden rounded-2xl border border-[#17191F] bg-[#0B1020] p-8 text-white shadow-[0_24px_48px_-16px_rgba(11,16,32,0.3)] sm:p-11 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-[#1C49C2]/30 blur-3xl"
              />
              <div className="relative max-w-[580px]">
                <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#FFD43B]">
                  Free to start learning
                </p>
                <h2 className="tl-display mt-2 text-[clamp(1.6rem,2.6vw,2.35rem)] font-bold leading-tight text-white">
                  Ready to Build Your Next Skill?
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">
                  Start learning Python, web development, SQL, Git, and Docker at your own pace—or publish your own engineering curriculum on ASCI Academy.
                </p>
              </div>
              <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0">
                <Link href="/courses" className="tl-btn tl-btn-yellow !rounded-full !px-6">
                  <span>Browse Courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/teach"
                  className="tl-btn !rounded-full border border-white/25 bg-white/10 !px-6 text-white hover:bg-white/20"
                >
                  Teach on ASCI
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}

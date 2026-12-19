import Link from 'next/link';
import { ArrowRight, Route, Search } from 'lucide-react';
import type { FeaturedCourse, HomeTopic } from '@/components/home/types';
import {
  BrushHighlightText,
  HeroHeading,
  HeroSequence,
} from '@/components/tactile';
import HeroStagePreview from './HeroStagePreview';

export type PlatformMetricsData = {
  courseCount: number;
  lessonCount: number;
  practiceCount: number;
  pathCount: number;
  opportunityCount: number;
  certificateCount: number;
  projectCount: number;
};

export default function TactileHero({
  signedIn,
  metrics,
  featured,
  topics,
}: {
  signedIn: boolean;
  metrics: PlatformMetricsData;
  featured: FeaturedCourse | null;
  topics: HomeTopic[];
}) {
  const highlights = [
    {
      label: 'Self-paced courses',
      value: metrics.courseCount > 0 ? `${metrics.courseCount} published courses` : 'Structured catalog',
      href: '/courses',
    },
    {
      label: 'Modular curriculum',
      value: metrics.lessonCount > 0 ? `${metrics.lessonCount} lessons & labs` : 'Reading, code & quizzes',
      href: '/courses',
    },
    {
      label: 'Learning paths',
      value: metrics.pathCount > 0 ? `${metrics.pathCount} guided tracks` : 'Role specializations',
      href: '/paths',
    },
    {
      label: 'Execution engine',
      value: 'Browser Python & JS',
      href: '/practice',
    },
  ];

  return (
    <section className="relative border-b border-[var(--tl-rule)] pt-10 pb-10 sm:pt-14 sm:pb-12">
      <div className="tl-container">
        <HeroSequence>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 cols: Clean Editorial Typography & Course Search */}
            <div className="min-w-0 lg:col-span-7">
              <p
                data-hero="eyebrow"
                className="tl-hand text-[20px] font-semibold text-[var(--tl-blue)]"
              >
                Self-paced software craft academy
              </p>

              <div data-hero="headline" className="mt-2.5">
                <HeroHeading>
                  Master Engineering.
                  <br />
                  Build Real{' '}
                  <BrushHighlightText tone="blue" heroTiming>
                    Proof.
                  </BrushHighlightText>
                </HeroHeading>
              </div>

              <p
                data-hero="copy"
                className="mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-[var(--tl-ink-soft)] sm:text-[17.5px]"
              >
                Free structured courses in Python, web development, SQL, Git, and Docker—paired with in-browser coding sandboxes and verifiable completion certificates.
              </p>

              {/* Native Hero Course Search */}
              <form
                action="/courses"
                role="search"
                data-hero="cta"
                className="mt-7 flex max-w-[540px] items-center gap-2 rounded-full border border-[#17191F]/16 bg-white p-1.5 pl-4 shadow-[0_8px_24px_-8px_rgba(11,16,32,0.12)] transition-shadow focus-within:border-[var(--tl-blue)] focus-within:ring-2 focus-within:ring-[#1C49C2]/15"
              >
                <Search className="h-4 w-4 shrink-0 text-[var(--tl-ink-muted)]" aria-hidden />
                <label htmlFor="hero-course-search" className="sr-only">
                  Search courses and skills
                </label>
                <input
                  id="hero-course-search"
                  name="q"
                  type="search"
                  placeholder="Search Python, Web Dev, SQL, Docker, Git..."
                  className="min-w-0 flex-1 bg-transparent text-[14.5px] text-[var(--tl-ink)] outline-none placeholder:text-[var(--tl-ink-subtle)]"
                />
                <button
                  type="submit"
                  className="tl-btn tl-btn-primary !min-h-[40px] !rounded-full !px-5 !text-[13.5px]"
                >
                  Search
                </button>
              </form>

              {/* Popular Topics */}
              {topics.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <span className="pr-1 text-[12.5px] font-medium text-[var(--tl-ink-muted)]">
                    Topics:
                  </span>
                  {topics.slice(0, 5).map((t) => (
                    <Link
                      key={t.slug}
                      href={`/courses?topic=${t.slug}`}
                      className="rounded-full border border-[var(--tl-rule)] bg-white/85 px-3 py-1 text-[12.5px] font-medium text-[var(--tl-ink-soft)] transition-colors hover:border-[var(--tl-blue)] hover:bg-white hover:text-[var(--tl-blue)]"
                    >
                      {t.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link href="/courses" className="tl-btn tl-btn-primary !rounded-full !px-6">
                  <span>Browse All Courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href={signedIn ? '/dashboard/learning' : '/paths'}
                  className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-[14px] font-semibold text-[var(--tl-ink)] transition-colors hover:text-[var(--tl-blue)]"
                >
                  <Route className="h-4 w-4 text-[var(--tl-blue)]" aria-hidden />
                  <span>{signedIn ? 'Continue My Learning' : 'Follow a Learning Path'}</span>
                </Link>
              </div>
            </div>

            {/* Right 5 cols: Interactive 3-Mode Studio Preview */}
            <div data-hero="visual" className="min-w-0 lg:col-span-5">
              <HeroStagePreview featured={featured} />
            </div>
          </div>
        </HeroSequence>

        {/* Clean Architectural Single-Row Metrics Hairline */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-[var(--tl-rule)] border-t border-[var(--tl-rule)] pt-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {highlights.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              className={`group block py-2 sm:py-0 ${idx === 0 ? 'sm:pr-5' : 'sm:px-5'}`}
            >
              <p className="text-[12px] font-medium text-[var(--tl-ink-muted)]">{item.label}</p>
              <p className="mt-0.5 text-[14.5px] font-bold tabular-nums text-[var(--tl-ink)] transition-colors group-hover:text-[var(--tl-blue)]">
                {item.value}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

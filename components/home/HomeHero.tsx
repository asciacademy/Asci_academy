import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import HeroMotionStage from './HeroMotionStage';
import { LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import type { FeaturedCourse } from './types';

export default function HomeHero({
  featured,
  signedIn,
}: {
  featured: FeaturedCourse | null;
  signedIn: boolean;
}) {
  return (
    <section className="border-b-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper)] py-10 sm:py-12 lg:py-14">
      <div className="hm-container">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 columns: Display headline, single lead line, ruled tuition cells, search & actions */}
          <div className="lg:col-span-5">
            <h1 className="hm-display text-[clamp(2.5rem,4.3vw,4.15rem)] leading-[0.98] text-[var(--hm-ink)]">
              Learn software craft. Prove it in code.
            </h1>

            <p className="mt-4 max-w-[44ch] text-[16.5px] leading-[1.5] text-[var(--hm-ink-2)]">
              Free software engineering courses, browser test suites, and verified career roles.
            </p>

            {/* Signature Werkstatt Ruled Prospectus Cells */}
            <div className="mt-6 grid grid-cols-2 border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)]">
              <div className="border-r-2 border-[var(--hm-ink)] p-3.5 sm:p-4">
                <p className="text-[12px] font-semibold text-[var(--hm-muted)]">Core lessons</p>
                <p className="hm-num mt-1 text-[28px] text-[var(--hm-ink)] sm:text-[32px]">₹0</p>
              </div>
              <div className="p-3.5 sm:p-4">
                <p className="text-[12px] font-semibold text-[var(--hm-muted)]">Code labs</p>
                <p className="hm-display mt-1 text-[22px] leading-none text-[var(--hm-ink)] sm:text-[26px]">
                  In-browser
                </p>
              </div>
            </div>

            {/* Search form */}
            <form
              action="/courses"
              role="search"
              className="mt-5 flex items-stretch border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)]"
            >
              <label htmlFor="home-search" className="sr-only">
                Search courses
              </label>
              <span className="grid place-items-center pl-3.5 text-[var(--hm-ink-2)]" aria-hidden>
                <Search className="h-4 w-4" strokeWidth={2} />
              </span>
              <input
                id="home-search"
                name="q"
                placeholder="Search Python, SQL, Git, Docker"
                className="h-12 min-w-0 flex-1 bg-transparent px-3 text-[15px] text-[var(--hm-ink)] outline-none placeholder:text-[var(--hm-muted)]"
              />
              <button
                type="submit"
                className="hm-btn hm-btn-ink min-h-[48px] border-0 border-l-2 border-[var(--hm-ink)] px-5"
              >
                Search
              </button>
            </form>

            {/* Primary & Secondary Actions */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link href="/courses" className="hm-btn hm-btn-ink">
                Browse courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={signedIn ? '/dashboard/learning' : '/auth/signup'}
                className="hm-btn hm-btn-outline"
              >
                {signedIn ? 'My learning' : 'Create free account'}
              </Link>
            </div>
          </div>

          {/* Right 7 columns: Interactive Workbench + Featured course row */}
          <div className="lg:col-span-7">
            <HeroMotionStage
              footer={
                featured ? (
                  <Link
                    href={`/courses/${featured.slug}`}
                    className="group flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--hm-ink)] bg-[var(--hm-paper)] px-4 py-3 transition-colors hover:bg-[var(--hm-paper-3)]"
                  >
                    <div className="min-w-0">
                      <span className="text-[12px] font-semibold text-[var(--hm-blue)]">
                        Featured course
                      </span>
                      <p className="truncate text-[15px] font-bold text-[var(--hm-ink)]">
                        {featured.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[13px] font-semibold tabular-nums text-[var(--hm-ink-2)]">
                      <span>{LEVEL_LABEL[featured.level]}</span>
                      <span>{featured.lessonCount} lessons</span>
                      {featured.minutes ? <span>{formatMinutes(featured.minutes)}</span> : null}
                      <ArrowRight className="h-4 w-4 text-[var(--hm-ink)] transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ) : null
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

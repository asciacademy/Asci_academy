import Link from 'next/link';
import type { PathCardData } from '@/components/learn/PathCard';

const PRIMARY_FILLS = ['hm-fill-yellow', 'hm-fill-red', 'hm-fill-blue'] as const;

/** Published learning paths rendered as Werkstatt primary-coded ruled cells. */
export default function PathsSection({ paths }: { paths: PathCardData[] }) {
  if (!paths.length) return null;

  return (
    <section id="paths" className="cv-section hm-band-putty-deep scroll-mt-20 py-16 sm:py-24">
      <div className="hm-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)]">
              Follow a structured path
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-[var(--hm-ink-2)]">
              Curated sequences of courses that build on each other, from version control to cloud deployment.
            </p>
          </div>
          <Link href="/paths" className="hm-btn hm-btn-outline shrink-0">
            All paths
          </Link>
        </div>

        <div
          data-stagger
          className={`mt-10 grid border-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper-3)] divide-y-2 divide-[var(--hm-ink)] sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0 ${
            paths.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {paths.map((p, idx) => {
            const fill = PRIMARY_FILLS[idx % PRIMARY_FILLS.length];
            return (
              <Link
                key={p.slug}
                href={`/paths/${p.slug}`}
                className="group flex flex-col justify-between transition-colors hover:bg-white"
              >
                <div>
                  <div className={`${fill} flex items-center justify-between border-b-2 border-[var(--hm-ink)] px-5 py-3`}>
                    <span className="text-[13px] font-bold">
                      Track {idx + 1}
                    </span>
                    <span className="hm-num text-[14px]">
                      {p.courseCount} {p.courseCount === 1 ? 'course' : 'courses'}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="hm-display text-[22px] leading-[1.1] text-[var(--hm-ink)] group-hover:text-[var(--hm-blue)]">
                      {p.title}
                    </h3>
                    {p.subtitle && (
                      <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[var(--hm-ink-2)]">
                        {p.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--hm-rule)] px-6 py-4 text-[13.5px] font-bold text-[var(--hm-ink)]">
                  <span>Path certificate included</span>
                  <span className="hm-link">Explore path</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

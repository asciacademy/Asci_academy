'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import type { PathCardData } from '@/components/learn/PathCard';
import { StaggerRevealGrid, StaggerRevealItem } from '@/components/motion/EmilMotion';

export default function PracticeTracksSection({ paths }: { paths: PathCardData[] }) {
  if (!paths.length) return null;

  const visiblePaths = paths.slice(0, 6);
  const gridCols =
    visiblePaths.length === 1
      ? 'md:grid-cols-1 max-w-xl'
      : visiblePaths.length === 2 || visiblePaths.length === 4
        ? 'md:grid-cols-2'
        : 'md:grid-cols-3';

  return (
    <section id="practice" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="us-container space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
              Learning paths
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Ordered course sequences leading to a verifiable path certificate
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/practice"
              className="text-[13.5px] font-semibold text-[#475569] transition-colors hover:text-[#0D6EFD]"
            >
              Practice arena
            </Link>
            <Link
              href="/paths"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 text-[13px] font-semibold text-[#0D6EFD] transition-[background-color,transform] duration-150 hover:bg-[#DBEAFE]/70 active:scale-[0.97]"
            >
              <span>All paths</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>

        <StaggerRevealGrid staggerMs={40} className={`us-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid ${gridCols} md:overflow-visible md:pb-0`}>
          {visiblePaths.map((p, idx) => (
            <StaggerRevealItem key={p.slug} className="w-[min(84vw,310px)] shrink-0 snap-start md:w-auto">
              <Link
                href={`/paths/${p.slug}`}
                className="group tl-card-interactive flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 p-5 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDCF9] bg-[#DEEDFC] px-2.5 py-0.5 font-mono text-[11.5px] font-bold tabular-nums text-[#1C4980]">
                      <BookOpen className="h-3.5 w-3.5 text-[#0D6EFD]" aria-hidden />
                      {p.courseCount} {p.courseCount === 1 ? 'course' : 'courses'}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#64748B] border border-[#E2E8F0]">
                      Track 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[17px] font-bold leading-snug text-[#1C4980] transition-colors duration-150 group-hover:text-[#0D6EFD]">
                    {p.title}
                  </h3>
                  {p.subtitle && (
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#475569]">
                      {p.subtitle}
                    </p>
                  )}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0]/80 pt-3.5 text-[13px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#03743D]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" aria-hidden />
                    Path certificate
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#0D6EFD]">
                    Explore path
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerRevealItem>
          ))}
        </StaggerRevealGrid>
      </div>
    </section>
  );
}

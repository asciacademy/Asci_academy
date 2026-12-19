import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FinalCtaSection() {
  return (
    <section id="get-started" className="relative overflow-hidden bg-[#111111] py-16 text-white dark:bg-[#080A0E] sm:py-20 lg:py-24">
      {/* Blueprint grid texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:24px_24px] opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#60A5FA]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D6EFD]" />
            Your next step
          </div>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Ready to start building? Start building your engineering foundation.
          </h2>
          <p className="mt-2 text-lg font-semibold text-white">
            Build what you can imagine. Your next level starts with what you build.
          </p>
          <p className="mt-1 text-base leading-7 text-[#D1D5DB]">
            Choose a path, join a live class, and start building practical skills.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3.5">
          <Link
            href="/courses"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0D6EFD] px-6 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0B5ED7] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Start Learning</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/live-classes"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#4B5563] bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Explore Live Classes
          </Link>
          <Link
            href="/paths"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-transparent px-4 text-sm font-semibold text-[#A7B0BF] transition-all duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Browse learning paths
          </Link>
        </div>
      </div>
    </section>
  )
}

export const LandingFinalCtaSection = FinalCtaSection

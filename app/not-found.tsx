import Link from 'next/link';
import { ArrowLeft, Compass, Search } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';

export default function NotFound() {
  return (
    <PublicShell>
      <div className="bg-graph-paper mx-auto my-8 max-w-2xl rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FACC15] bg-[#FEF9C3] px-3 py-1 font-mono text-[12px] font-semibold text-[#0F172A]">
          404 · Page not found
        </span>
        <h1 className="font-display mt-4 text-[28px] font-bold tracking-[-0.02em] text-[#0F172A] sm:text-[34px]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mx-auto mt-2.5 max-w-[46ch] text-[15px] leading-relaxed text-[#475569]">
          The link may have moved or been mistyped. Jump back to the catalog or search across courses, tutorials, and opportunities.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-[9px] bg-[#0D6EFD] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B5ED7]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back home</span>
          </Link>
          <Link
            href="/explore"
            className="inline-flex h-11 items-center gap-2 rounded-[9px] border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#0D6EFD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Explore catalog</span>
          </Link>
          <Link
            href="/courses"
            className="inline-flex h-11 items-center gap-2 rounded-[9px] border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#0D6EFD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD]"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Courses</span>
          </Link>
        </div>
      </div>
    </PublicShell>
  );
}

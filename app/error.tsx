'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import UnifiedNavbar from '@/components/navigation/UnifiedNavbar';
import UnstopFooter from '@/components/unstop-landing/UnstopFooter';

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled page error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <UnifiedNavbar />
      <main id="main-content" className="mx-auto flex w-full max-w-[1240px] flex-1 items-center justify-center px-4 py-16 sm:px-6">
        <div className="w-full max-w-xl rounded-2xl border border-[#E2E8F0] bg-[#F5F9FF] p-8 text-center sm:p-10">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-display mt-4 text-[24px] font-bold tracking-[-0.02em] text-[#0F172A]">
            Something went wrong
          </h1>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">
            An unexpected error interrupted rendering this page. You can retry or return to the homepage.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[9px] bg-[#0D6EFD] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B5ED7]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try again</span>
            </button>
            <Link
              href="/"
              className="inline-flex h-11 items-center rounded-[9px] border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#0D6EFD] hover:text-[#0D6EFD]"
            >
              Back home
            </Link>
          </div>
        </div>
      </main>
      <UnstopFooter />
    </div>
  );
}

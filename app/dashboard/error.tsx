'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Dashboard Error:', error);
  }, [error]);

  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-full max-w-md space-y-5 rounded-[22px] border border-[#E5E9F0] bg-white p-6 text-center shadow-[0_12px_32px_-8px_rgba(10,25,45,0.08)] sm:p-8">
        <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl border border-[#E94438]/30 bg-[#FDECEB] text-[#E94438]">
          <AlertCircle className="h-5 w-5" />
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-[#E94438]">
            Dashboard error
          </p>
          <h2 className="tl-display text-[20px] font-extrabold tracking-tight text-[#0A192D]">
            Unable to load workspace data
          </h2>
          <p className="text-[13.5px] leading-relaxed text-[#4A5568]">
            We couldn&apos;t synchronize your learning records or application statuses right now.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-2.5 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="doodle-btn doodle-btn-primary w-full sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Retry</span>
          </button>
          <Link
            href="/dashboard"
            className="doodle-btn w-full sm:w-auto"
          >
            <Home className="h-4 w-4 text-[#0D6EFD]" />
            <span>Dashboard home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

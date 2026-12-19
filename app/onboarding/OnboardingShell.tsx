'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { Check, Lock } from 'lucide-react';

export interface OnboardingShellProps {
  currentStep: 1 | 2 | 3;
  stepTitle: string;
  stepDescription: string;
  role?: 'student' | 'employer';
  children: React.ReactNode;
}

const STEPS = [
  { step: 1, title: 'Role Selection' },
  { step: 2, title: 'Profile Setup' },
  { step: 3, title: 'Ready to Launch' },
];

export default function OnboardingShell({
  currentStep,
  stepTitle,
  stepDescription,
  children,
}: OnboardingShellProps) {
  return (
    <div className="tl-page min-h-screen bg-white px-4 py-8 sm:py-12">
      <div className="tl-paper-grain" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[760px]">
        {/* Top Header & Progress Stepper */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-block">
            <Logo size="md" />
          </Link>

          <nav aria-label="Onboarding Progress" className="flex items-center gap-2">
            {STEPS.map((s, idx) => {
              const isCompleted = currentStep > s.step;
              const isCurrent = currentStep === s.step;
              return (
                <div key={s.step} className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full font-mono text-[11px] font-bold transition-colors ${
                        isCompleted
                          ? 'border border-[#049A51]/30 bg-[#DEF7EB] text-[#03743D]'
                          : isCurrent
                            ? 'bg-[#0D6EFD] text-white'
                            : 'border border-[#C2D0E3] bg-[#F6F8FA] text-[#64748B]'
                      }`}
                    >
                      {isCompleted ? <Check className="h-3.5 w-3.5" /> : s.step}
                    </span>
                    <span
                      className={`hidden text-[12.5px] font-medium sm:inline ${
                        isCurrent ? 'font-bold text-[#0A192D]' : isCompleted ? 'text-[#112C4D]' : 'text-[#64748B]'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <span className="h-px w-6 bg-[#E5E9F0] sm:w-8" />
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Title & Description */}
        <div className="mb-7 text-left">
          <p className="mb-2 inline-block rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-[#0D6EFD]">
            Step {currentStep} of 3 · {STEPS[currentStep - 1]?.title}
          </p>
          <h1 className="tl-display text-[26px] font-bold leading-tight tracking-[-0.025em] text-[#0F172A] sm:text-[32px]">
            {stepTitle}
          </h1>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-[#475569]">
            {stepDescription}
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)] sm:p-8">
          {children}
        </div>

        {/* Security & Assistance Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#64748B]" aria-hidden />
            All details encrypted and stored securely
          </span>
          <span>
            Need help?{' '}
            <a href="mailto:support@asciacademy.in" className="font-semibold text-[#0D6EFD] hover:underline">
              Contact ASCI Support
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}

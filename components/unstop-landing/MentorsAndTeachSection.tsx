'use client';

import Link from 'next/link';
import { ArrowRight, Users, Video } from 'lucide-react';
import { StaggerRevealGrid, StaggerRevealItem } from '@/components/motion/EmilMotion';

export default function MentorsAndTeachSection({ signedIn }: { signedIn: boolean }) {
  return (
    <section id="mentors" className="scroll-mt-20 border-t border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-20">
      <div id="live" className="us-container space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-white px-3 py-0.5 text-[11.5px] font-semibold text-[#0D6EFD]">
              Cohort &amp; Mentorship
            </p>
            <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
              Live classes &amp; 1:1 mentorship
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Join scheduled sessions or book a 1:1 slot for resume reviews and mock interviews
            </p>
          </div>
        </div>

        <StaggerRevealGrid staggerMs={50} className="grid gap-5 lg:grid-cols-2">
          <StaggerRevealItem>
            <article className="group tl-card-interactive flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#0D6EFD]">
                      <Video className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="text-[16.5px] font-semibold text-[#0F172A]">Live classes</h3>
                  </div>
                  <span className="rounded-full border border-[#FDE047] bg-[#FEF9C3] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#854D0E]">
                    Free cohorts
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                  Register to reserve a seat on the calendar. Join links unlock automatically 10 minutes before start.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                <span className="text-[13px] text-[#64748B]">Seat saved to your dashboard</span>
                <Link
                  href={signedIn ? '/dashboard/live-classes' : '/auth/signup'}
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0D6EFD] hover:underline"
                >
                  <span>{signedIn ? 'See schedule' : 'Register free'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </article>
          </StaggerRevealItem>

          <StaggerRevealItem>
            <article className="group tl-card-interactive flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#0D6EFD]">
                      <Users className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="text-[16.5px] font-semibold text-[#0F172A]">1:1 mentorship</h3>
                  </div>
                  <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0D6EFD]">
                    Direct slots
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                  Pick an open slot for mock interviews, resume feedback, or career guidance. Meeting links arrive by notification.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                <span className="text-[13px] text-[#64748B]">Mock interviews &amp; reviews</span>
                <Link
                  href={signedIn ? '/dashboard/mentors' : '/auth/signup'}
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0D6EFD] hover:underline"
                >
                  <span>{signedIn ? 'Book a mentor' : 'Sign up to book'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </article>
          </StaggerRevealItem>
        </StaggerRevealGrid>

        {/* Instructor Strip */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-[580px]">
            <h3 className="text-[18px] font-semibold text-[#0F172A]">Teach on ASCI Academy</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">
              Build practical courses in our studio. Every submission is reviewed for engineering quality before going live.
            </p>
          </div>
          <Link
            href="/teach"
            className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-6 text-[13.5px] font-semibold text-[#1C4980] transition-[border-color,color,transform] duration-150 hover:border-[#0D6EFD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] active:scale-[0.97] sm:w-auto"
          >
            <span>Apply to teach</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

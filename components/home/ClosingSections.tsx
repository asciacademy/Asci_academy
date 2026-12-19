import Link from 'next/link';
import { Award, TrendingUp, Users } from 'lucide-react';
import FinalCtaAxel from './FinalCtaAxel';

const INSTRUCTOR_BENEFITS = [
  {
    icon: Users,
    title: 'Reach motivated students',
    description: 'Put your curriculum in front of learners actively building portfolios and career proof.',
  },
  {
    icon: TrendingUp,
    title: 'Earn on Course Passes',
    description: 'Keep lessons open while earning transparent payouts from quizzes, labs, and certificates.',
  },
  {
    icon: Award,
    title: 'Build lasting reputation',
    description: 'Every course is reviewed by ASCI leads so your work carries real engineering credibility.',
  },
];

export function TeachBand() {
  return (
    <section className="cv-section border-b-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper)] py-16 sm:py-24">
      <div className="hm-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)]">
            Become an instructor on ASCI
          </h2>
          <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-[var(--hm-ink-2)]">
            Know something students need? Apply to become an instructor and build a course in the studio. Every course is reviewed before it goes live.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/teach" className="hm-btn hm-btn-ink">
              Apply to teach
            </Link>
            <span className="text-[13.5px] font-semibold text-[var(--hm-muted)]">
              Curriculum review included
            </span>
          </div>
        </div>

        <div className="hm-box-heavy divide-y-2 divide-[var(--hm-ink)] lg:col-span-7">
          {INSTRUCTOR_BENEFITS.map((b) => (
            <div key={b.title} className="flex items-start gap-4 p-6">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border-2 border-[var(--hm-ink)] bg-[var(--hm-paper)] text-[var(--hm-ink)]">
                <b.icon className="h-4 w-4" strokeWidth={2} aria-hidden />
              </span>
              <div>
                <h3 className="hm-display text-[18px] text-[var(--hm-ink)]">{b.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--hm-ink-2)]">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="cv-section hm-band-blue border-y-[3px] border-[var(--hm-ink)] py-16 sm:py-20">
      <div className="hm-container">
        <div className="mx-auto max-w-[740px] text-center">
          <FinalCtaAxel />

          <h2 className="hm-display text-[clamp(2.25rem,3.5vw+0.8rem,3.75rem)] text-[var(--hm-blue-ink)]">
            Your next engineering skill starts with one lesson
          </h2>

          <p className="mx-auto mt-4 max-w-[50ch] text-[16.5px] leading-relaxed text-[var(--hm-blue-ink)]/85">
            Create a free account, pick a course, and start building verifiable proof of work today.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={signedIn ? '/dashboard/learning' : '/auth/signup'}
              className="hm-btn hm-btn-paper"
            >
              {signedIn ? 'Go to my learning' : 'Get started free'}
            </Link>
            {!signedIn && (
              <Link
                href="/auth/signup/employer"
                className="hm-btn border-[var(--hm-blue-ink)] bg-transparent text-[var(--hm-blue-ink)] hover:bg-[var(--hm-ink)] hover:border-[var(--hm-ink)]"
              >
                I&apos;m hiring
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

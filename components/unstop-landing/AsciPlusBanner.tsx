import Link from 'next/link';
import { ArrowRight, Award, Check } from 'lucide-react';

const PASS_FEATURES = [
  'Auto-graded quizzes',
  'Browser coding labs',
  '1:1 mentor session & certificate',
];

export default function AsciPlusBanner({ paymentsEnabled = false }: { paymentsEnabled?: boolean }) {
  return (
    <section id="pass" className="scroll-mt-20 border-t border-[#E2E8F0] bg-white py-14 sm:py-16">
      <div className="us-container">
        <div className="rounded-2xl border border-[#1E293B] bg-[#0F172A] px-6 py-8 text-white shadow-[0_18px_40px_-16px_rgba(15,23,42,0.3)] sm:px-10 sm:py-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-[#93C5FD]">
                <Award className="h-7 w-7" aria-hidden />
              </div>

              <div className="max-w-[600px]">
                <span className="inline-flex items-center rounded-full border border-[#FACC15]/40 bg-[#FACC15]/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#FDE047]">
                  Optional verified pass
                </span>
                <h2 className="font-display mt-2.5 text-[22px] font-bold leading-tight tracking-[-0.025em] text-white sm:text-[26px]">
                  ASCI Plus Course Pass
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#CBD5E1]">
                  Video and reading lessons are free forever. Add an optional one-time Course Pass per course ({paymentsEnabled ? 'available now' : 'coming soon'}) for graded assessments and certificates.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {PASS_FEATURES.map((f) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-1.5 rounded-[9px] border border-white/15 bg-white/8 px-3 py-1 text-[12.5px] font-medium text-[#F8FAFC]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden />
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full shrink-0 lg:w-auto">
              <Link
                href="/courses"
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0D6EFD] px-6 text-[14px] font-semibold text-white shadow-[0_4px_14px_-4px_rgba(13,110,253,0.45)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#3B82F6] active:scale-[0.97] lg:w-auto"
              >
                <span>Explore Course Pass</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

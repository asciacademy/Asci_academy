import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';

export const metadata = {
  title: 'Community Code of Conduct',
  description: 'Standards of respect, fairness, and mutual accountability for students, mentors, and employers.',
};

export default function CodeOfConductPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-[780px] space-y-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">Code of Conduct</span>
            </nav>
          }
          title="Community Code of Conduct"
          description="Our pledge to foster an inclusive, merit-driven, and supportive learning environment."
        />

        <article className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 text-[15px] leading-7 text-[var(--ds-text-muted)] sm:p-8">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">1. Our Commitment</h2>
            <p className="max-w-[68ch]">
              ASCI Academy is dedicated to providing a safe, welcoming, and harassment-free experience for everyone, regardless of academic background, gender identity, socioeconomic status, university tier, or geographic location.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">2. Expected Behaviors</h2>
            <ul className="max-w-[68ch] list-disc space-y-1.5 pl-5 text-sm leading-6">
              <li><strong className="text-[var(--ds-text)]">Constructive Collaboration:</strong> Support peers in study groups, hackathon teams, and practice workspaces.</li>
              <li><strong className="text-[var(--ds-text)]">Respectful Communication:</strong> Treat mentors, hiring managers, and candidates with professional courtesy.</li>
              <li><strong className="text-[var(--ds-text)]">Honest Academic Work:</strong> Submit your own original code solutions, portfolio repositories, and credentials.</li>
              <li><strong className="text-[var(--ds-text)]">Timely Feedback:</strong> Recruiters commit to responding to student applicants with clear status updates.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">3. Unacceptable Conduct</h2>
            <p className="max-w-[68ch]">The following actions are prohibited and may result in account removal:</p>
            <ul className="max-w-[68ch] list-disc space-y-1.5 pl-5 text-sm leading-6">
              <li>Spamming applications using automated scripts or scrapers.</li>
              <li>Charging unauthorized recruitment fees or requesting unpaid trial labor.</li>
              <li>Harassment, discriminatory comments, or unsolicited marketing to members.</li>
              <li>Plagiarism or submitting deceptive work in ASCI build competitions.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">4. Reporting Violations</h2>
            <p className="max-w-[68ch]">
              If you encounter behavior violating our Code of Conduct, report it to our moderation team at{' '}
              <a href="mailto:conduct@asciacademy.in" className="font-medium text-[var(--ds-primary)] underline underline-offset-2">
                conduct@asciacademy.in
              </a>
              . Reports are reviewed confidentially by platform administrators.
            </p>
          </section>
        </article>
      </div>
    </PublicShell>
  );
}

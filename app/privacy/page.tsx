import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How ASCI Academy collects, stores, and protects learner and recruiter data.',
};

export default function PrivacyPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-[780px] space-y-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">Privacy Policy</span>
            </nav>
          }
          title="Privacy Policy"
          description="Effective Date: Winter 2026 · Built for learner ownership and transparent verification."
        />

        <article className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 text-[15px] leading-7 text-[var(--ds-text-muted)] sm:p-8">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">1. Information We Collect</h2>
            <p className="max-w-[68ch]">
              When you create an account, we store your name, email address, role (student, instructor, or employer), course enrollment records, lesson progress, submitted assessments, and optional profile links you choose to publish.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">2. How We Use Your Data</h2>
            <ul className="max-w-[68ch] list-disc space-y-1.5 pl-5 text-sm leading-6">
              <li>Syncing your learning progress, coding submissions, and earned certificates across sessions.</li>
              <li>Delivering class notifications, mentorship slot updates, and application tracking.</li>
              <li>Enabling public verification of issued certificates via their unique certificate code URL.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">3. Zero Data Selling &amp; Essential Cookies Only</h2>
            <p className="max-w-[68ch]">
              We do not sell personal data or deploy cross-site advertising trackers. Authentication cookies are strictly scoped to maintaining your signed-in session (see our{' '}
              <Link href="/legal/cookies" className="font-medium text-[var(--ds-primary)] underline underline-offset-2">
                Cookie Policy
              </Link>
              ).
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">4. Account Deletion &amp; Data Requests</h2>
            <p className="max-w-[68ch]">
              You can update your profile visibility in dashboard settings or request account export or deletion at any time by emailing{' '}
              <a href="mailto:support@asci.academy" className="font-medium text-[var(--ds-primary)] underline underline-offset-2">
                support@asci.academy
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </PublicShell>
  );
}

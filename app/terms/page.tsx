import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms governing use of ASCI Academy courses, sandboxes, certificates, and career tools.',
};

export default function TermsPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-[780px] space-y-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">Terms of Service</span>
            </nav>
          }
          title="Terms of Service"
          description="Effective Date: Winter 2026 · Clear terms for learners, instructors, and hiring partners."
        />

        <article className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 text-[15px] leading-7 text-[var(--ds-text-muted)] sm:p-8">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">1. Platform Access &amp; Accounts</h2>
            <p className="max-w-[68ch]">
              ASCI Academy provides free self-paced programming tutorials, reading lessons, coding sandboxes, and curated career discovery tools. You are responsible for maintaining accurate account details and safeguarding your credentials.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">2. Course Passes &amp; Certificates</h2>
            <p className="max-w-[68ch]">
              Optional Course Passes unlock graded quizzes, verified coding assessments, mentoring slots, and public completion certificates. Certificates are issued based on server-verified lesson and assessment completion and may be revoked if obtained through plagiarism or automated abuse.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">3. Acceptable Use &amp; Code Sandboxes</h2>
            <p className="max-w-[68ch]">
              In-browser Python and JavaScript sandboxes are provided strictly for educational problem-solving. Attempts to disrupt platform availability, scrape private user records, or submit malicious payloads are prohibited.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">4. Third-Party Opportunity Listings</h2>
            <p className="max-w-[68ch]">
              Live jobs, internships, hackathons, and contests aggregated from external sources (such as Remotive, Arbeitnow, Devpost, and Codeforces) link out to those third-party sites. ASCI Academy does not control external application processes or compensation terms on third-party websites.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">5. Contact</h2>
            <p className="max-w-[68ch]">
              Questions about these Terms may be sent to{' '}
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

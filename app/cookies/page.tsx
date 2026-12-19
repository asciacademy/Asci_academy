import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';

export const metadata = {
  title: 'Cookie Policy',
  description: 'How ASCI Academy uses session cookies and preferences.',
};

export default function CookiesPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-[780px] space-y-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">Cookie Policy</span>
            </nav>
          }
          title="Cookie Policy"
          description="Effective Date: Winter 2026 · Strictly essential session cookies."
        />

        <article className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 text-[15px] leading-7 text-[var(--ds-text-muted)] sm:p-8">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Essential Authentication Cookies</h2>
            <p className="max-w-[68ch]">
              ASCI Academy uses essential HTTP cookies strictly required for security, session verification, and token persistence via Supabase Auth. These cookies keep you signed in across dashboard modules, learning tracks, and opportunities.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Zero Third-Party Advertising Trackers</h2>
            <p className="max-w-[68ch]">
              We do not deploy intrusive third-party cross-site advertising cookies or behavioral trackers. Your browsing and learning activity remains private to your educational journey.
            </p>
          </section>

          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Managing Cookie Preferences</h2>
            <p className="max-w-[68ch]">
              You can configure your browser to block or alert you about cookies; however, disabling essential session cookies will prevent login and dashboard functions from operating correctly.
            </p>
          </section>
        </article>
      </div>
    </PublicShell>
  );
}

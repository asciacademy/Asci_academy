import UnifiedNavbar from '@/components/navigation/UnifiedNavbar';
import UnstopFooter from '@/components/unstop-landing/UnstopFooter';
import { getViewerId } from '@/lib/auth';

/** Unified Phase 5 Header & Footer shell aligned to 1240px grid. */
export default async function PublicShell({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  void wide;
  const userId = await getViewerId().catch(() => null);
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar signedIn={Boolean(userId)} />
      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-[1240px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
      >
        {children}
      </main>
      <UnstopFooter />
    </div>
  );
}

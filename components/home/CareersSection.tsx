import Link from 'next/link';
import { getFeedListings } from '@/lib/feeds';
import ListingTabs from '@/components/landing/ListingTabs';

/** Careers is the outcome of learning: a live look at open roles from public feeds. */
export default async function CareersSection({ signedIn }: { signedIn: boolean }) {
  const items = await getFeedListings('all', '', 12);
  if (!items.length) return null;

  return (
    <section
      id="careers"
      className="cv-section hm-band-putty-deep scroll-mt-20 py-16 sm:py-24"
    >
      <div className="hm-container">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)]">
              Put your skills to work
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[var(--hm-ink-2)]">
              Internships, jobs, hackathons and contests open right now. Signed-in students also see listings posted directly on ASCI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start lg:self-auto">
            <span className="hm-num text-[14px] font-bold text-[var(--hm-ink-2)]">
              {items.length} featured listings
            </span>

            <Link
              href={signedIn ? '/dashboard/opportunities' : '/auth/signup'}
              className="hm-btn hm-btn-ink shrink-0"
            >
              {signedIn ? 'All opportunities' : 'Sign up to apply'}
            </Link>
          </div>
        </div>

        {/* Job board container */}
        <div className="hm-box-heavy p-4 sm:p-6">
          <ListingTabs items={items} />
        </div>
      </div>
    </section>
  );
}

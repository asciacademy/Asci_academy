import { getFeedListings } from '@/lib/feeds';
import type { OpportunityKind } from '@/lib/types';
import FeedCard from './FeedCard';

/** Live listings from public APIs. Shown under ASCI's own listings; links out to apply. */
export default async function LiveFeed({ kind, q, limit, title = 'Live from around the web' }: { kind: OpportunityKind | 'all'; q?: string; limit?: number; title?: string }) {
  const items = await getFeedListings(kind, q, limit);
  if (!items.length) return null;
  return (
    <section aria-labelledby="live-feed" className="space-y-4 pt-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-navy-muted">Live from around the web</p>
          <h2 id="live-feed" className="flex items-center gap-2 text-[20px] font-black text-navy">
            <span className="relative flex h-2.5 w-2.5"><span className="ping-soft absolute inset-0 rounded-full bg-mint" /><span className="relative h-2.5 w-2.5 rounded-full bg-mint" /></span> {title}
          </h2>
          <p className="text-[13.5px] text-muted">Updated hourly. You apply on the source site.</p>
        </div>
        <span className="text-[12px] text-subtle">{items.length} listings</span>
      </div>
      <div data-stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((l) => <FeedCard key={l.id} l={l} showKind={kind === 'all'} />)}
      </div>
    </section>
  );
}

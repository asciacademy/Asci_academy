import { getFeedListings } from '@/lib/feeds';
import OpportunitiesCarousels from './OpportunitiesCarousels';

/** Server wrapper streaming live Remotive, Arbeitnow, Devpost & Codeforces listings. */
export default async function OpportunitiesFeedSection({ signedIn }: { signedIn: boolean }) {
  const items = await getFeedListings('all', '', 36);
  if (!items.length) return null;
  return <OpportunitiesCarousels items={items} signedIn={signedIn} />;
}

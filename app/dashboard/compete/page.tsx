import PublicOpportunityMarketplace from '@/components/marketplace/PublicOpportunityMarketplace';
import { getUnifiedOpportunities } from '@/lib/public-opportunities';

export const metadata = {
  title: 'Competitions & Hackathons | Dashboard',
  description: 'Discover live hackathons, coding contests, and engineering competitions inside your dashboard.',
};

export default async function DashboardCompetePage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const params = await searchParams;
  const [{ signedIn, items: hacks }, { items: comps }] = await Promise.all([
    getUnifiedOpportunities('hackathon', 30),
    getUnifiedOpportunities('competition', 30),
  ]);

  return (
    <PublicOpportunityMarketplace
      mode="compete"
      initialKind={params.kind}
      items={[...hacks, ...comps]}
      signedIn={signedIn}
    />
  );
}

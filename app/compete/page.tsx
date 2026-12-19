import PublicShell from '@/components/learn/PublicShell';
import PublicOpportunityMarketplace from '@/components/marketplace/PublicOpportunityMarketplace';
import { Breadcrumbs } from '@/components/tactile';
import { getUnifiedOpportunities } from '@/lib/public-opportunities';

export const metadata = {
  title: 'Compete — Hackathons & Competitions',
  description:
    'Discover live hackathons, algorithmic coding contests, and team engineering competitions on ASCI Academy.',
};

export default async function CompetePage({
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
    <PublicShell>
      <div className="space-y-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Compete' }]} />
        <PublicOpportunityMarketplace
          mode="compete"
          initialKind={params.kind}
          items={[...hacks, ...comps]}
          signedIn={signedIn}
        />
      </div>
    </PublicShell>
  );
}

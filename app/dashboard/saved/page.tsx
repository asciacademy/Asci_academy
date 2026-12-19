import MarketplaceExplorer, {
  type MarketplaceParams,
} from '@/components/marketplace/MarketplaceExplorer';

export const metadata = {
  title: 'Saved Opportunities',
  description: 'Bookmarked internships, jobs, hackathons, and competitions saved for quick reference.',
};

export default async function SavedPage({
  searchParams,
}: {
  searchParams: Promise<MarketplaceParams>;
}) {
  const params = await searchParams;

  return (
    <MarketplaceExplorer
      initialKind="saved"
      title="Saved Opportunities"
      subtitle="Bookmarked internships, jobs, hackathons, and competitions saved for quick reference and tracking."
      params={params}
      basePath="/dashboard/saved"
      onlySaved
    />
  );
}

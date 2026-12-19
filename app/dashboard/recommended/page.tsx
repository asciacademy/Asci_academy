import MarketplaceExplorer, {
  type MarketplaceParams,
} from '@/components/marketplace/MarketplaceExplorer';

export const metadata = {
  title: 'Recommended For You',
  description: 'Personalized opportunity recommendations ranked by your tagged skills and profile preferences.',
};

export default async function RecommendedPage({
  searchParams,
}: {
  searchParams: Promise<MarketplaceParams>;
}) {
  const params = await searchParams;

  return (
    <MarketplaceExplorer
      initialKind="recommended"
      title="Recommended for You"
      subtitle="Personalized opportunities dynamically ranked by overlap with your profile's technical skills."
      params={params}
      basePath="/dashboard/recommended"
      onlyRecommended
    />
  );
}

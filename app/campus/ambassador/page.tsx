import { getGrowthAmbassadors, getGrowthLeads, getGrowthCampaigns } from "@/lib/growth-crm/db-service";
import { AmbassadorPortalClient } from "./ambassador-portal-client";

export const metadata = {
  title: "Ambassador Growth Portal — ASCI Academy",
  description: "Mobile-First Campus Ambassador Dashboard: referral link, live student earnings, and approved marketing creatives.",
};

export default async function CampusAmbassadorPortalPage() {
  const [ambassadors, leads, campaigns] = await Promise.all([
    getGrowthAmbassadors(),
    getGrowthLeads(),
    getGrowthCampaigns(),
  ]);

  return (
    <AmbassadorPortalClient
      ambassadors={ambassadors}
      allLeads={leads}
      campaigns={campaigns}
    />
  );
}

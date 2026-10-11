import { getGrowthCampaigns } from "@/lib/growth-crm/db-service";
import { CampaignsClient } from "./campaigns-client";

export const metadata = {
  title: "Campaign Management & Marketing Asset Library — ASCI Growth OS",
  description: "Growth Marketing Campaigns, CAC/ROI Tracking, and Campus Ambassador Asset Distribution.",
};

export default async function AdminCampaignsPage() {
  const campaigns = await getGrowthCampaigns();

  return <CampaignsClient initialCampaigns={campaigns} />;
}

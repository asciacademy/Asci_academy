import {
  getGrowthOverviewMetrics,
  getGrowthColleges,
  getGrowthAmbassadors,
  getGrowthCampaigns,
} from "@/lib/growth-crm/db-service";
import { AnalyticsProductClient } from "./analytics-product-client";

export const metadata = {
  title: "Growth & Product Analytics — ASCI Growth OS",
  description: "Product conversion funnels, event tracking taxonomy, college acquisition, and ambassador ROI.",
};

export default async function AdminAnalyticsProductPage() {
  const [metrics, colleges, ambassadors, campaigns] = await Promise.all([
    getGrowthOverviewMetrics(),
    getGrowthColleges(),
    getGrowthAmbassadors(),
    getGrowthCampaigns(),
  ]);

  return (
    <AnalyticsProductClient
      metrics={metrics}
      colleges={colleges}
      ambassadors={ambassadors}
      campaigns={campaigns}
    />
  );
}

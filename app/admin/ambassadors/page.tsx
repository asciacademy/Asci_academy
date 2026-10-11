import { getGrowthAmbassadors, getGrowthColleges } from "@/lib/growth-crm/db-service";
import { AmbassadorsClient } from "./ambassadors-client";

export const metadata = {
  title: "Ambassador Management & Commission Engine — ASCI Growth OS",
  description: "Campus Ambassadors, Leaders, Referral Codes, Commission Tiers, and Payout tracking.",
};

export default async function AdminAmbassadorsPage() {
  const [ambassadors, colleges] = await Promise.all([
    getGrowthAmbassadors(),
    getGrowthColleges(),
  ]);

  return (
    <AmbassadorsClient
      initialAmbassadors={ambassadors}
      colleges={colleges}
    />
  );
}

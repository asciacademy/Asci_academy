import {
  getGrowthCommissions,
  getGrowthRewards,
  getGrowthAmbassadors,
} from "@/lib/growth-crm/db-service";
import { RewardsClient } from "./rewards-client";

export const metadata = {
  title: "Rewards & Commission Ledger — ASCI Growth OS",
  description: "Ambassador Commission Ledger, Anti-Fraud Review, and Milestone Rewards Management.",
};

export default async function AdminRewardsPage() {
  const [commissions, rewards, ambassadors] = await Promise.all([
    getGrowthCommissions(),
    getGrowthRewards(),
    getGrowthAmbassadors(),
  ]);

  return (
    <RewardsClient
      initialCommissions={commissions}
      initialRewards={rewards}
      ambassadors={ambassadors}
    />
  );
}

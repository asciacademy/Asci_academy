import { getGrowthColleges, getGrowthAmbassadors } from "@/lib/growth-crm/db-service";
import { CollegesClient } from "./colleges-client";

export const metadata = {
  title: "College Management & Campus Network — ASCI Growth OS",
  description: "Directory of partner engineering institutions, campus chapters, and performance leaderboards.",
};

export default async function AdminCollegesPage() {
  const [colleges, ambassadors] = await Promise.all([
    getGrowthColleges(),
    getGrowthAmbassadors(),
  ]);

  return (
    <CollegesClient
      initialColleges={colleges}
      ambassadors={ambassadors}
    />
  );
}

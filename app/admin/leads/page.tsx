import { getGrowthLeads, getGrowthColleges, getGrowthAmbassadors } from "@/lib/growth-crm/db-service";
import { LeadsClient } from "./leads-client";

export const metadata = {
  title: "Lead Management — ASCI Growth OS",
  description: "Comprehensive Student Lead Management, Acquisition Attribution, and Timeline Tracking.",
};

export default async function AdminLeadsPage() {
  const [leads, colleges, ambassadors] = await Promise.all([
    getGrowthLeads(),
    getGrowthColleges(),
    getGrowthAmbassadors(),
  ]);

  return (
    <LeadsClient
      initialLeads={leads}
      colleges={colleges}
      ambassadors={ambassadors}
    />
  );
}

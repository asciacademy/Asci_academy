import {
  getGrowthOverviewMetrics,
  getGrowthColleges,
  getGrowthAmbassadors,
  getGrowthTasks,
  getGrowthLeads,
} from "@/lib/growth-crm/db-service";
import { GrowthOverviewClient } from "./growth-overview-client";

export const metadata = {
  title: "Growth OS Overview — ASCI Academy CRM",
  description: "Executive Growth OS and Campus Network Command Center for ASCI Academy.",
};

export default async function AdminGrowthOverviewPage() {
  const [metrics, colleges, ambassadors, tasks, leads] = await Promise.all([
    getGrowthOverviewMetrics(),
    getGrowthColleges(),
    getGrowthAmbassadors(),
    getGrowthTasks(),
    getGrowthLeads(),
  ]);

  return (
    <GrowthOverviewClient
      initialMetrics={metrics}
      colleges={colleges}
      ambassadors={ambassadors}
      tasks={tasks}
      leads={leads}
    />
  );
}

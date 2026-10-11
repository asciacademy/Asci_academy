import { getGrowthTasks, getGrowthLeads, getGrowthColleges } from "@/lib/growth-crm/db-service";
import { TasksClient } from "./tasks-client";

export const metadata = {
  title: "CRM Tasks & Follow-ups — ASCI Growth OS",
  description: "Operational follow-up scheduling, checkout abandonment follow-ups, and campus leader outreach.",
};

export default async function AdminTasksPage() {
  const [tasks, leads, colleges] = await Promise.all([
    getGrowthTasks(),
    getGrowthLeads(),
    getGrowthColleges(),
  ]);

  return <TasksClient initialTasks={tasks} leads={leads} colleges={colleges} />;
}

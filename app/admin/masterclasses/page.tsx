import { getGrowthMasterclasses } from "@/lib/growth-crm/db-service";
import { MasterclassesClient } from "./masterclasses-client";

export const metadata = {
  title: "Masterclass Management — ASCI Growth OS",
  description: "Live Masterclass scheduling, attendance tracking, and attendee-to-paid conversion analytics.",
};

export default async function AdminMasterclassesPage() {
  const masterclasses = await getGrowthMasterclasses();

  return <MasterclassesClient initialMasterclasses={masterclasses} />;
}

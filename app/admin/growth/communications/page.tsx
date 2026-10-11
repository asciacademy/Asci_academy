import { getCommunicationTemplates } from "@/lib/growth-crm/db-service";
import { CommunicationsClient } from "./communications-client";

export const metadata = {
  title: "Communications & Automated Workflows — ASCI Growth OS",
  description: "WhatsApp/Email templates, event reminder triggers, and checkout abandonment recovery automation.",
};

export default async function AdminCommunicationsPage() {
  const templates = await getCommunicationTemplates();

  return <CommunicationsClient initialTemplates={templates} />;
}

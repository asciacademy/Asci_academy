import { getGrowthColleges, getGrowthAmbassadors } from "@/lib/growth-crm/db-service";
import { CampusLandingClient } from "./campus-landing-client";

export const metadata = {
  title: "ASCI Campus Ambassador Program — Lead Tech Growth at Your College",
  description: "Join the ASCI Academy Campus Ambassador Network. Earn commissions, lead student workshops, and get direct SWE mentorship.",
};

export default async function CampusPage() {
  const [colleges, ambassadors] = await Promise.all([
    getGrowthColleges(),
    getGrowthAmbassadors(),
  ]);

  return <CampusLandingClient colleges={colleges} ambassadors={ambassadors} />;
}

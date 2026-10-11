import { SettingsClient } from "./settings-client";

export const metadata = {
  title: "Growth OS Settings & Engine Configuration — ASCI Academy",
  description: "Attribution windows, commission rules, anti-fraud parameters, and early-bird thresholds.",
};

export default function AdminGrowthSettingsPage() {
  return <SettingsClient />;
}

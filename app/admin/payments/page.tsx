import {
  getGrowthOrders,
  getGrowthCoupons,
  getGrowthOverviewMetrics,
  getGrowthAmbassadors,
} from "@/lib/growth-crm/db-service";
import { PaymentsGrowthClient } from "./payments-growth-client";

export const metadata = {
  title: "Payments, Early-Bird & Coupons — ASCI Growth OS",
  description: "Order Ledger, ₹499 Early-Bird Engine, Coupon Codes, and Payment Gateway Tracking.",
};

export default async function AdminPaymentsPage() {
  const [orders, coupons, metrics, ambassadors] = await Promise.all([
    getGrowthOrders(),
    getGrowthCoupons(),
    getGrowthOverviewMetrics(),
    getGrowthAmbassadors(),
  ]);

  return (
    <PaymentsGrowthClient
      initialOrders={orders}
      initialCoupons={coupons}
      metrics={metrics}
      ambassadors={ambassadors}
    />
  );
}

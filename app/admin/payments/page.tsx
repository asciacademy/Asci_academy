import {
  getGrowthOrders,
  getGrowthCoupons,
  getGrowthOverviewMetrics,
  getGrowthAmbassadors,
} from "@/lib/growth-crm/db-service"
import { PageHeader } from "@/components/ui/page-header"
import { PaymentsGrowthClient } from "./payments-growth-client"
import { UtrApprovalQueue } from "./utr-queue"

export const metadata = {
  title: "Payments & UTR Approval Queue — Admin",
  description: "Review pending UTR submissions, approve/reject with audit logging, and inspect Growth CRM orders and coupons.",
}

export default async function AdminPaymentsPage() {
  const [orders, coupons, metrics, ambassadors] = await Promise.all([
    getGrowthOrders(),
    getGrowthCoupons(),
    getGrowthOverviewMetrics(),
    getGrowthAmbassadors(),
  ])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Payments & UTR verification"
        description="Approve or reject manual UPI/UTR transfers (audit-logged), and manage Growth CRM orders and coupons."
      />
      <UtrApprovalQueue />
      <PaymentsGrowthClient
        initialOrders={orders}
        initialCoupons={coupons}
        metrics={metrics}
        ambassadors={ambassadors}
      />
    </div>
  )
}

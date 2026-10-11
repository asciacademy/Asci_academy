"use client"

import React from "react"
import { DashboardOverview, type DashboardOverviewProps } from "@/components/dashboard/dashboard-overview"

/**
 * UnstopDashboardOverview (Alias forwarding directly to DashboardOverview)
 * Replaces legacy AI-slop widgets and simulated dialogs with the polished, 
 * accessible, editorial student dashboard.
 */
export function UnstopDashboardOverview(props: DashboardOverviewProps) {
  return <DashboardOverview {...props} />
}

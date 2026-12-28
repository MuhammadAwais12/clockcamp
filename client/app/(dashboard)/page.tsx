import type { Metadata } from "next"

import DashboardModule from "@/components/modules/dashboard"

export const metadata: Metadata = {
  title: "Dashboard",
}

const DashboardPage = () => {
  return <DashboardModule />
}

export default DashboardPage

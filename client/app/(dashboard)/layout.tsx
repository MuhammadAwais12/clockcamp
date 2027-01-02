import { cookies } from "next/headers"
import React from "react"

import Layout from "@/components/layout"
import { SIDEBAR_COOKIE_NAME } from "@/lib/constants"

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  // Read on the server so the sidebar doesn't jump after the page loads.
  const sidebarState = (await cookies()).get(SIDEBAR_COOKIE_NAME)?.value

  return (
    <Layout defaultSidebarOpen={sidebarState !== "false"}>{children}</Layout>
  )
}

export default DashboardLayout

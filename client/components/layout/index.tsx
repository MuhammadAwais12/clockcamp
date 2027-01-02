import React from "react"

import { SidebarProvider } from "@/components/ui/sidebar"

import Navbar from "./navbar"
import AppSidebar from "./sidebar"

type LayoutProps = {
  children: React.ReactNode
  /** Whether the desktop sidebar starts open, or shrunk to icons. */
  defaultSidebarOpen?: boolean
}

const Layout = ({ children, defaultSidebarOpen = true }: LayoutProps) => {
  return (
    <SidebarProvider defaultOpen={defaultSidebarOpen}>
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="flex-1 bg-background p-4 lg:p-8">{children}</main>
      </div>
    </SidebarProvider>
  )
}

export default Layout

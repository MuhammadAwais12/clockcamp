import React from "react"

import Navbar from "./navbar"
import Sidebar from "./sidebar"

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="flex-1 bg-background p-4">{children}</main>
      </div>
    </div>
  )
}

export default Layout

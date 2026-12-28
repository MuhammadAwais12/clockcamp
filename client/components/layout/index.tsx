import React from "react"

import Navbar from "./navbar"
import Sidebar from "./sidebar"

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />

      <div>
        <Navbar />

        <div className="bg-destructive p-4">{children}</div>
      </div>
    </div>
  )
}

export default Layout

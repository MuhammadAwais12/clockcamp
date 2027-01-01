import React from "react"

import BrandPanel from "@/components/modules/auth/brand-panel"

const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <BrandPanel />
      <main className="flex flex-1 items-center justify-center bg-background px-5 py-12">
        {children}
      </main>
    </div>
  )
}

export default AuthLayout

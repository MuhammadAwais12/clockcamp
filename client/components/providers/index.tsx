import React from "react"

import { TooltipProvider } from "@/components/ui/tooltip"

import { ThemeProvider } from "./theme-provider"

const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeProvider>
  )
}

export default Providers

import React from "react"

import { ThemeProvider } from "./theme-provider"

const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <ThemeProvider>{children}</ThemeProvider>
}

export default Providers

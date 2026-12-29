import React from "react"

import { Button } from "../ui/button"

const Navbar = () => {
  return (
    <header className="flex h-10 items-center border-b border-border bg-card px-4 text-card-foreground">
      <h2>
        <Button variant="destructive">Brand</Button>
      </h2>
    </header>
  )
}

export default Navbar

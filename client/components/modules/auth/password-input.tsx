"use client"

import React, { useState } from "react"

import { Input } from "@/components/ui/input"

type PasswordInputProps = Omit<
  React.ComponentProps<typeof Input>,
  "type" | "className"
>

/** Password field with a Show/Hide toggle. */
const PasswordInput = (props: PasswordInputProps) => {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className="pr-16"
      />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((current) => !current)}
        className="absolute inset-y-0 right-0 rounded-lg px-3 text-xs font-semibold text-accent-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  )
}

export default PasswordInput

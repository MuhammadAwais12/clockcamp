import { Check } from "lucide-react"
import Image from "next/image"
import React from "react"

import { APP_NAME } from "@/lib/constants"
import { cn } from "cn"
import { space_grotesk } from "@/lib/fonts"

const FEATURES = [
  "Timers on the web, Windows and macOS",
  "Activity and screenshots with privacy rules you set",
  "Timesheet approvals and payroll-ready exports",
]

const BrandPanel = () => {
  return (
    <aside className="flex flex-col bg-sidebar px-5 py-4 text-sidebar-foreground lg:w-11/24 lg:shrink-0 lg:px-12 lg:py-10">
      <div className="flex items-center gap-2.5">
        {/* TODO: logo.svg is redrawn from a screenshot; replace it with the original export */}
        <Image src="/logo.svg" alt="" width={34} height={34} loading="eager" />
        <span className="font-heading text-xl font-semibold text-sidebar-accent-foreground">
          {APP_NAME}
        </span>
      </div>

      <div className="hidden flex-1 flex-col justify-center pt-9 lg:flex">
        <p className="max-w-md font-heading text-4xl font-semibold text-sidebar-accent-foreground">
          See where the workday goes, with your team in the loop.
        </p>
        {/* <p className={cn("max-w-md text-base leading-snug", space_grotesk.className)}> */}
        <p className={cn("max-w-md text-base leading-snug", space_grotesk.className)}>
          Time tracking, attendance, timesheets and activity for the whole
          organization, in one place.
        </p>
        <ul className="mt-8 flex flex-col gap-4">
          {FEATURES.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-3 text-sm text-sidebar-accent-foreground"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-primary">
                <Check className="size-4" aria-hidden />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-sidebar-foreground/80">
          14-day free trial · no card needed · cancel any time
        </p>
      </div>
    </aside>
  )
}

export default BrandPanel

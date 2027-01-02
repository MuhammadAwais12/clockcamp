"use client"

import Link from "next/link"
import { useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

const PERIODS = ["Today", "This week", "This month"]
const ALL_TEAMS = "All teams"

type DashboardHeaderProps = {
  summary: string
  teamNames: string[]
}

const DashboardHeader = ({ summary, teamNames }: DashboardHeaderProps) => {
  // Selection only: the placeholder data covers one week and all teams.
  const [period, setPeriod] = useState("This week")
  const [team, setTeam] = useState(ALL_TEAMS)

  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <h1 className="text-3xl font-semibold">Organization dashboard</h1>
        <p className="text-sm text-muted-foreground">{summary}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          aria-label="Period"
          variant="segment"
          size="xl"
          spacing={0.5}
          value={[period]}
          // Clicking the selected period would clear it; keep one always selected.
          onValueChange={([next]) => next && setPeriod(next)}
        >
          {PERIODS.map((name) => (
            <ToggleGroupItem key={name} value={name}>
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <Select value={team} onValueChange={(next) => next && setTeam(next)}>
          <SelectTrigger aria-label="Team" className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {[ALL_TEAMS, ...teamNames].map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Link
          href={ROUTES.reports}
          prefetch={false}
          className={cn(buttonVariants({ size: "xl" }), "font-semibold")}
        >
          Open reports
        </Link>
      </div>
    </div>
  )
}

export default DashboardHeader

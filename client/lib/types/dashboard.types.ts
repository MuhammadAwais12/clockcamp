import { type LucideIcon } from "lucide-react"

import { type AppRoute } from "@/lib/constants"

export type TStat = {
  label: string
  value: string
  /** Shown in green before the note, such as "+4.1%". */
  change?: string
  note: string
  icon: LucideIcon
}

export type TDayHours = {
  day: string
  /** `null` when nobody worked that day. */
  hours: number | null
}

export type TMonthTotal = {
  label: string
  value: string
}

export type TWorkingMember = {
  name: string
  initials: string
  team: string
  task: string
  timer: string
  activity: number
}

export type TTeamActivity = {
  name: string
  members: number
  tracked: string
  activity: number
  pendingTimesheets: number
}

export type TAttentionItem = {
  title: string
  description: string
  href: AppRoute
  icon: LucideIcon
  tone: "warning" | "destructive" | "info" | "accent"
}

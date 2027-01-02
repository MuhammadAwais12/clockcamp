import {
  Activity,
  ClipboardCheck,
  Clock,
  Mail,
  Pencil,
  Radio,
  Users,
} from "lucide-react"

import { ROUTES } from "@/lib/constants"
import {
  type TAttentionItem,
  type TDayHours,
  type TMonthTotal,
  type TStat,
  type TTeamActivity,
  type TWorkingMember,
} from "@/lib/types/dashboard.types"

// Placeholder data from the design. Only `index.tsx` imports this file.

export const SUMMARY =
  "Juniper Studio · all teams · last 5 working days, Dec 22 – 29"

export const STATS: TStat[] = [
  {
    label: "Total tracked",
    value: "742h 18m",
    change: "+4.1%",
    note: "vs. the same days last week",
    icon: Clock,
  },
  {
    label: "Active members",
    value: "22 of 24",
    note: "2 invitations pending",
    icon: Users,
  },
  {
    label: "Working right now",
    value: "9",
    note: "2 idle · 3 on a break · 8 offline",
    icon: Radio,
  },
  {
    label: "Average activity",
    value: "68%",
    note: "manual time excluded",
    icon: Activity,
  },
]

export const HOURS_PER_DAY: TDayHours[] = [
  { day: "Tue 22", hours: 152 },
  { day: "Wed 23", hours: 158 },
  { day: "Thu 24", hours: 92 },
  { day: "Fri 25", hours: null },
  { day: "Mon 28", hours: 149 },
  { day: "Tue 29", hours: 128 },
]

export const MONTH_TOTALS: TMonthTotal[] = [
  { label: "December to date", value: "1,486h" },
  { label: "November", value: "3,104h" },
  { label: "October", value: "3,212h" },
]

export const WORKING_MEMBERS: TWorkingMember[] = [
  {
    name: "Noah Petrov",
    initials: "NP",
    team: "Engineering",
    task: "API rate limiting",
    timer: "5:12:08",
    activity: 81,
  },
  {
    name: "Sofia Alvarez",
    initials: "SA",
    team: "Design",
    task: "Pricing page layout",
    timer: "2:14:36",
    activity: 76,
  },
  {
    name: "Priya Nair",
    initials: "PN",
    team: "Engineering",
    task: "Billing webhooks",
    timer: "4:48:51",
    activity: 77,
  },
  {
    name: "Marco Rossi",
    initials: "MR",
    team: "Marketing",
    task: "January newsletter",
    timer: "1:02:17",
    activity: 59,
  },
  {
    name: "Mateo Silva",
    initials: "MS",
    team: "Design",
    task: "Onboarding illustrations",
    timer: "3:40:12",
    activity: 72,
  },
]

export const TEAMS: TTeamActivity[] = [
  {
    name: "Engineering",
    members: 9,
    tracked: "312h 40m",
    activity: 74,
    pendingTimesheets: 2,
  },
  {
    name: "Design",
    members: 6,
    tracked: "198h 05m",
    activity: 71,
    pendingTimesheets: 1,
  },
  {
    name: "Marketing",
    members: 5,
    tracked: "141h 22m",
    activity: 62,
    pendingTimesheets: 1,
  },
  {
    name: "Support",
    members: 4,
    tracked: "90h 11m",
    activity: 58,
    pendingTimesheets: 1,
  },
]

export const ATTENTION_ITEMS: TAttentionItem[] = [
  {
    title: "5 timesheets to approve",
    description: "Payroll closes Thursday, Dec 31",
    href: ROUTES.timesheets,
    icon: ClipboardCheck,
    tone: "warning",
  },
  {
    title: "2 late clock-ins today",
    description: "Marco Rossi, Grace Kim",
    href: ROUTES.attendance,
    icon: Clock,
    tone: "destructive",
  },
  {
    title: "3 manual time entries",
    description: "Waiting for a manager’s review",
    href: ROUTES.timeTracking,
    icon: Pencil,
    tone: "info",
  },
  {
    title: "2 invitations not accepted",
    description: "Sent Dec 22 · 6 seats still free",
    href: ROUTES.people,
    icon: Mail,
    tone: "accent",
  },
]

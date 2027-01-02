import {
  AppWindow,
  Bell,
  Blocks,
  Calendar,
  CalendarCheck,
  CalendarClock,
  ChartNoAxesColumn,
  ClipboardCheck,
  Clock,
  CreditCard,
  LayoutDashboard,
  LayoutPanelTop,
  type LucideIcon,
  Monitor,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  UsersRound,
} from "lucide-react"

import { type AppRoute, ROUTES } from "@/lib/constants"

type NavItem = {
  label: string
  href: AppRoute
  icon: LucideIcon
  /** Placeholder count of items waiting for attention. */
  badge?: number
}

type NavSection = {
  label: string
  items: NavItem[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
    ],
  },
  {
    label: "Workforce",
    items: [
      { label: "People", href: ROUTES.people, icon: Users },
      { label: "Departments", href: ROUTES.departments, icon: LayoutPanelTop },
      { label: "Teams", href: ROUTES.teams, icon: UsersRound },
      { label: "Roles & permissions", href: ROUTES.roles, icon: ShieldCheck },
    ],
  },
  {
    label: "Time management",
    items: [
      { label: "Time tracking", href: ROUTES.timeTracking, icon: Clock },
      { label: "Attendance", href: ROUTES.attendance, icon: Calendar },
      {
        label: "Timesheets",
        href: ROUTES.timesheets,
        icon: ClipboardCheck,
        badge: 5,
      },
      { label: "Leave", href: ROUTES.leave, icon: CalendarCheck, badge: 3 },
    ],
  },
  {
    label: "Monitoring",
    items: [
      { label: "Screenshots", href: ROUTES.screenshots, icon: Monitor },
      { label: "Apps & websites", href: ROUTES.apps, icon: AppWindow },
      {
        label: "App categories",
        href: ROUTES.appCategories,
        icon: Blocks,
        badge: 3,
      },
    ],
  },
  {
    label: "Analytics",
    items: [
      { label: "Reports", href: ROUTES.reports, icon: ChartNoAxesColumn },
      {
        label: "Scheduled reports",
        href: ROUTES.scheduledReports,
        icon: CalendarClock,
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        label: "Organization settings",
        href: ROUTES.settings,
        icon: SlidersHorizontal,
      },
      {
        label: "Notifications",
        href: ROUTES.notifications,
        icon: Bell,
        badge: 4,
      },
    ],
  },
  {
    label: "Account",
    items: [
      {
        label: "Billing & subscription",
        href: ROUTES.billing,
        icon: CreditCard,
      },
    ],
  },
]

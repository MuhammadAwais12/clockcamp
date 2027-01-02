export const APP_NAME = "ClockCamp"

export const APP_DESCRIPTION =
  "ClockCamp is a time tracking and productivity app designed to help you manage your tasks and projects efficiently."

export const ROUTES = {
  dashboard: "/",
  people: "/people",
  departments: "/departments",
  teams: "/teams",
  roles: "/roles",
  timeTracking: "/time-tracking",
  attendance: "/attendance",
  timesheets: "/timesheets",
  leave: "/leave",
  screenshots: "/screenshots",
  apps: "/apps",
  appCategories: "/app-categories",
  reports: "/reports",
  scheduledReports: "/scheduled-reports",
  settings: "/settings",
  notifications: "/notifications",
  billing: "/billing",
  signin: "/signin",
  signup: "/signup",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  verifyEmail: "/verify-email",
  acceptInvitation: "/accept-invitation",
  terms: "/terms",
  trackingPolicy: "/tracking-policy",
} as const

/** Remembers whether the sidebar is open. Written by `components/ui/sidebar.tsx`. */
export const SIDEBAR_COOKIE_NAME = "sidebar_state"

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

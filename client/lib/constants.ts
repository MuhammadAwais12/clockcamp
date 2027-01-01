export const APP_NAME = "ClockCamp"

export const APP_DESCRIPTION =
  "ClockCamp is a time tracking and productivity app designed to help you manage your tasks and projects efficiently."

export const ROUTES = {
  dashboard: "/",
  signin: "/signin",
  signup: "/signup",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  verifyEmail: "/verify-email",
  acceptInvitation: "/accept-invitation",
  terms: "/terms",
  trackingPolicy: "/tracking-policy",
  settings: "/settings",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

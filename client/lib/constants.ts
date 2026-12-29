export const APP_NAME = "ClockCamp"

export const APP_DESCRIPTION = "ClockCamp"

export const ROUTES = {
  dashboard: "/",
  login: "/login",
  signup: "/signup",
  settings: "/settings",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

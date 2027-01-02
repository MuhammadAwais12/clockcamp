"use client"

import { ChevronsUpDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useId } from "react"

import { Button } from "@/components/ui/button"

import { APP_NAME, ROUTES } from "@/lib/constants"

import { cn } from "@/lib/utils"

import { NAV_SECTIONS } from "./nav-items"

// Placeholder: the real values will come from the signed-in user's organization.
const ORGANIZATION = {
  name: "Juniper Studio",
  initials: "JS",
  plan: "Team",
  seatsUsed: 24,
  seatsTotal: 30,
}

type SidebarContentProps = {
  /** Called when a link is followed, so the phone menu can close. */
  onNavigate?: () => void
}

/** Logo, organization switcher and menu, shared by the desktop sidebar and the phone menu. */
const SidebarContent = ({ onNavigate }: SidebarContentProps) => {
  const pathname = usePathname()
  const id = useId()

  const isActive = (href: string) =>
    pathname === href ||
    (href !== ROUTES.dashboard && pathname.startsWith(`${href}/`))

  return (
    <div className="flex min-h-0 flex-1 scrollbar-thin scrollbar-thumb-sidebar-border scrollbar-track-sidebar flex-col overflow-y-auto px-3.5 py-6">
      <Link
        href={ROUTES.dashboard}
        onClick={onNavigate}
        className="flex items-center gap-2.5 self-start rounded-lg px-2 outline-none focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
      >
        <Image src="/logo.svg" alt="" width={30} height={30} loading="eager" />
        <span className="font-heading text-xl font-semibold text-sidebar-accent-foreground">
          {APP_NAME}
        </span>
      </Link>

      {/* Visual only: the organization menu has no design yet. */}
      <Button
        variant="ghost"
        className="mt-5 h-14 w-full justify-start gap-2.5 border-sidebar-border bg-sidebar-accent/40 px-2.5 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-chart-5 text-xs font-semibold text-sidebar-primary-foreground"
          aria-hidden
        >
          {ORGANIZATION.initials}
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block truncate text-sm leading-tight font-semibold text-sidebar-accent-foreground">
            {ORGANIZATION.name}
          </span>
          <span className="block truncate text-xs leading-tight font-normal text-sidebar-foreground/80">
            {ORGANIZATION.plan} · {ORGANIZATION.seatsUsed}/
            {ORGANIZATION.seatsTotal} seats
          </span>
        </span>
        <ChevronsUpDown className="text-sidebar-accent-foreground" />
      </Button>

      <nav aria-label="Main" className="mt-6 flex flex-col gap-3">
        {NAV_SECTIONS.map((section, index) => (
          <div key={section.label}>
            <p
              id={`${id}-${index}`}
              className="px-2.5 pb-1.5 text-xs font-semibold text-sidebar-foreground/70 uppercase"
            >
              {section.label}
            </p>
            <ul aria-labelledby={`${id}-${index}`}>
              {section.items.map(({ label, href, icon: Icon, badge }) => {
                const active = isActive(href)

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      // Most pages don't exist yet, so don't preload them. See TODO.md.
                      prefetch={false}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-11 items-center gap-3 rounded-lg px-2.5 text-sm outline-none hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50 focus-visible:ring-inset",
                        active &&
                          "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent"
                      )}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      <span className="flex-1 truncate">{label}</span>
                      {badge ? (
                        <span className="flex h-5 min-w-6 items-center justify-center rounded-full bg-chart-5 px-1.5 text-xs font-semibold text-sidebar-primary-foreground tabular-nums">
                          {badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}

export default SidebarContent

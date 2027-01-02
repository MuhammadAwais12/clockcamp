"use client"

import { ChevronsUpDown, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useId } from "react"

import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { APP_NAME, ROUTES } from "@/lib/constants"

import { NAV_SECTIONS } from "./nav-items"

// Placeholder: the real values will come from the signed-in user's organization.
const ORGANIZATION = {
  name: "Juniper Studio",
  initials: "JS",
  plan: "Team",
  seatsUsed: 24,
  seatsTotal: 30,
}

/** Shrinks to icons on desktop and slides in as a menu on phones. */
const AppSidebar = () => {
  const pathname = usePathname()
  const id = useId()
  const { setOpenMobile } = useSidebar()

  const closeMobileMenu = () => setOpenMobile(false)

  const isActive = (href: string) =>
    pathname === href ||
    (href !== ROUTES.dashboard && pathname.startsWith(`${href}/`))

  return (
    <Sidebar collapsible="icon" className="group-data-[side=left]:border-r-0">
      <SidebarHeader className="gap-5 px-3.5 pt-6 pb-3">
        <div className="flex h-8 items-center justify-between">
          <Link
            href={ROUTES.dashboard}
            onClick={closeMobileMenu}
            className="flex items-center gap-2.5 rounded-lg px-2 ring-sidebar-ring outline-none focus-visible:ring-3"
          >
            <Image
              src="/logo.svg"
              alt=""
              width={30}
              height={30}
              loading="eager"
              className="shrink-0"
            />
            <span className="font-heading text-xl font-semibold text-sidebar-accent-foreground group-data-[collapsible=icon]:sr-only">
              {APP_NAME}
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon-xl"
            onClick={closeMobileMenu}
            className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground md:hidden"
            aria-label="Close menu"
          >
            <X />
          </Button>
        </div>

        {/* Visual only: the organization menu has no design yet. */}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="xl"
              tooltip={ORGANIZATION.name}
              className="h-14 gap-2.5 border border-sidebar-border bg-sidebar-accent/40 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0!"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-chart-5 text-xs font-semibold text-sidebar-primary-foreground"
                aria-hidden
              >
                {ORGANIZATION.initials}
              </span>
              <span className="min-w-0 flex-1 group-data-[collapsible=icon]:sr-only">
                <span className="block truncate text-sm leading-tight font-semibold text-sidebar-accent-foreground">
                  {ORGANIZATION.name}
                </span>
                <span className="block truncate text-xs leading-tight text-sidebar-foreground/80">
                  {ORGANIZATION.plan} · {ORGANIZATION.seatsUsed}/
                  {ORGANIZATION.seatsTotal} seats
                </span>
              </span>
              <ChevronsUpDown className="text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Stays scrollable when shrunk, so every icon can be reached on short screens. */}
      <SidebarContent className="px-3.5 pt-3 pb-6 group-data-[collapsible=icon]:overflow-auto">
        <nav aria-label="Main" className="flex flex-col gap-3">
          {NAV_SECTIONS.map((section, index) => (
            <SidebarGroup key={section.label} className="p-0">
              <SidebarGroupLabel
                id={`${id}-${index}`}
                className="pointer-events-none px-2.5 font-semibold uppercase"
              >
                {section.label}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu
                  aria-labelledby={`${id}-${index}`}
                  className="gap-0"
                >
                  {section.items.map(({ label, href, icon: Icon, badge }) => {
                    const active = isActive(href)

                    return (
                      <SidebarMenuItem key={href}>
                        <SidebarMenuButton
                          size="xl"
                          tooltip={label}
                          isActive={active}
                          aria-current={active ? "page" : undefined}
                          onClick={closeMobileMenu}
                          // Most pages don't exist yet, so don't preload them. See TODO.md.
                          render={<Link href={href} prefetch={false} />}
                        >
                          <Icon aria-hidden />
                          <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:sr-only">
                            {label}
                          </span>
                        </SidebarMenuButton>
                        {badge ? (
                          <>
                            <SidebarMenuBadge className="right-2.5 min-w-6 rounded-full bg-chart-5 px-1.5 font-semibold text-sidebar-primary-foreground peer-hover/menu-button:text-sidebar-primary-foreground peer-data-active/menu-button:text-sidebar-primary-foreground">
                              {badge}
                            </SidebarMenuBadge>
                            <span
                              className="pointer-events-none absolute top-2 right-2 hidden size-2 rounded-full bg-chart-5 group-data-[collapsible=icon]:block"
                              aria-hidden
                            />
                          </>
                        ) : null}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}

export default AppSidebar

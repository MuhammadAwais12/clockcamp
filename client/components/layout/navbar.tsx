import { Bell, ChevronDown, Search } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"

// Placeholder: the real values will come from the signed-in user.
const USER = {
  name: "Amara Okafor",
  initials: "AO",
  role: "Organization owner",
  unreadNotifications: 4,
}

const Navbar = () => {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-card px-4 text-card-foreground lg:px-8">
      <SidebarTrigger variant="outline" size="icon-xl" />

      <div role="search" className="relative w-full max-w-sm">
        <Search
          className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-4 text-muted-foreground"
          aria-hidden
        />
        <Input
          type="search"
          aria-label="Search people, teams, reports"
          placeholder="Search people, teams, reports"
          className="bg-muted pl-10"
        />
      </div>

      {/* Visual only: the notifications and account menus have no design yet. */}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <Button
          variant="outline"
          size="icon-xl"
          className="relative"
          aria-label={`Notifications, ${USER.unreadNotifications} unread`}
        >
          <Bell />
          <Badge
            className="absolute -top-2 -right-2 size-5 bg-destructive p-0"
            aria-hidden
          >
            {USER.unreadNotifications}
          </Badge>
        </Button>

        <Button
          variant="ghost"
          size="xl"
          className="gap-3 px-2"
          aria-label={`${USER.name}, ${USER.role}, account menu`}
        >
          <Avatar className="size-9">
            <AvatarFallback className="bg-sidebar text-xs font-semibold text-sidebar-accent-foreground">
              {USER.initials}
            </AvatarFallback>
          </Avatar>
          <span className="hidden text-left lg:block">
            <span className="block text-sm leading-tight font-semibold">
              {USER.name}
            </span>
            <span className="block text-xs leading-tight font-normal text-muted-foreground">
              {USER.role}
            </span>
          </span>
          <ChevronDown className="hidden lg:block" />
        </Button>
      </div>
    </header>
  )
}

export default Navbar

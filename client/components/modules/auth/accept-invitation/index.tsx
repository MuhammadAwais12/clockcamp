"use client"

import Link from "next/link"

import { ROUTES } from "@/lib/constants"
import InvitationForm from "./invitation-form"

// Placeholder: the real values will come from the invitation link.
const INVITATION = {
  invitedBy: "Amara Okafor",
  organization: "Juniper Studio",
  initials: "JS",
  role: "Employee",
  team: "Engineering",
  invitedOn: "Dec 28",
  expiresOn: "Jan 4",
  email: "lena@juniper.example",
}

const AcceptInvitationModule = () => {
  return (
    <div className="w-full max-w-md">
      <div className="flex items-center gap-3.5 rounded-xl border border-border bg-card p-4 text-card-foreground">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-chart-5 text-sm font-semibold text-sidebar-primary-foreground"
          aria-hidden
        >
          {INVITATION.initials}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {INVITATION.invitedBy} invited you to {INVITATION.organization}
          </p>
          <p className="text-xs text-muted-foreground">
            Role: {INVITATION.role} · Team: {INVITATION.team} · Invited{" "}
            {INVITATION.invitedOn}, expires {INVITATION.expiresOn}
          </p>
        </div>
      </div>

      <h1 className="mt-6 text-3xl font-semibold">Join your team</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Set your name and a password to accept the invitation.
      </p>

      <InvitationForm data={INVITATION} />

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={ROUTES.signin}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Sign in to accept
        </Link>
      </p>
    </div>
  )
}

export default AcceptInvitationModule

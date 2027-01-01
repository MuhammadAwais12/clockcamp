import { Mail } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ROUTES } from "@/lib/constants"

// Placeholder: the real values will come from the new account.
const ACCOUNT = {
  email: "amara@juniper.example",
  organization: "Juniper Studio",
}

const VerifyEmailModule = () => {
  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-card px-7 py-8 text-center text-card-foreground">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-sidebar-primary/25 text-accent-foreground">
        <Mail className="size-6" aria-hidden />
      </span>

      <h1 className="mt-4 text-2xl font-semibold">Verify your email</h1>
      <p className="mt-3 text-sm wrap-break-word text-muted-foreground">
        We sent a link to{" "}
        <strong className="font-semibold text-foreground">
          {ACCOUNT.email}
        </strong>
        . Open it on this device to confirm your email and finish setting up{" "}
        {ACCOUNT.organization}. The link works for 24 hours.
      </p>

      {/* Visual only: there is no backend to verify or resend the email yet. */}
      <div className="mt-4 flex flex-col gap-3">
        <Button type="button" size="xl" className="w-full font-semibold">
          Open the verification link
        </Button>
        <Button type="button" variant="outline" size="xl" className="w-full">
          Resend the email
        </Button>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Wrong address?{" "}
        <Link
          href={ROUTES.signup}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Change your email
        </Link>{" "}
        · Check your spam folder if nothing arrives in a few minutes.
      </p>
    </div>
  )
}

export default VerifyEmailModule

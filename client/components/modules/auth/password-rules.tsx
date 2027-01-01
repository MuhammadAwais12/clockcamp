import { Check } from "lucide-react"

import { PASSWORD_RULES } from "@/lib/schemas/auth.schema"
import { cn } from "@/lib/utils"

/** Live checklist of the password rules, shown under a new password field. */
const PasswordRules = ({ id, password }: { id: string; password: string }) => {
  return (
    <ul
      id={id}
      className="flex flex-wrap gap-x-4 gap-y-2 pt-0.5 text-xs text-muted-foreground"
    >
      {PASSWORD_RULES.map(({ label, test }) => {
        const met = test(password)
        return (
          <li
            key={label}
            className={cn(
              "flex items-center gap-1.5",
              met && "text-accent-foreground"
            )}
          >
            <span
              className="flex size-3.5 items-center justify-center"
              aria-hidden
            >
              {met ? (
                <Check className="size-3.5" />
              ) : (
                <span className="h-0.5 w-1.5 rounded-full bg-current" />
              )}
            </span>
            {label}
            <span className="sr-only">{met ? "(met)" : "(not met)"}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default PasswordRules

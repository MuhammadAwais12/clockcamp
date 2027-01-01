"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Controller, useForm, useWatch } from "react-hook-form"

import PasswordInput from "@/components/modules/auth/password-input"
import PasswordRules from "@/components/modules/auth/password-rules"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ROUTES } from "@/lib/constants"
import {
  type AcceptInvitationInput,
  acceptInvitationSchema,
} from "@/lib/schemas/auth.schema"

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
  const { control, handleSubmit } = useForm<AcceptInvitationInput>({
    resolver: zodResolver(acceptInvitationSchema),
    defaultValues: { fullName: "", password: "", acceptedTerms: false },
  })
  const password = useWatch({ control, name: "password" })

  // Validation only: there is no backend to accept the invitation yet.
  const onSubmit = () => {}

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

      <form
        // Without JavaScript the browser submits natively; POST keeps the password out of the URL.
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5"
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email">Work email</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="username"
              value={INVITATION.email}
              readOnly
              aria-describedby="email-description"
              className="bg-muted text-muted-foreground"
            />
            <FieldDescription id="email-description" className="text-xs">
              Invitations are tied to this address.
            </FieldDescription>
          </Field>

          <Controller
            name="fullName"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                <Input
                  {...field}
                  id="fullName"
                  autoComplete="name"
                  placeholder="Lena Fischer"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "fullName-error" : undefined
                  }
                />
                <FieldError id="fullName-error" errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <PasswordInput
                  {...field}
                  id="password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid
                      ? "password-error password-rules"
                      : "password-rules"
                  }
                />
                <FieldError id="password-error" errors={[fieldState.error]} />
                <PasswordRules id="password-rules" password={password} />
              </Field>
            )}
          />

          <Controller
            name="acceptedTerms"
            control={control}
            render={({
              field: { value, onChange, ref, ...field },
              fieldState,
            }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    {...field}
                    id="acceptedTerms"
                    inputRef={ref}
                    checked={value}
                    onCheckedChange={onChange}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "acceptedTerms-error" : undefined
                    }
                  />
                  <FieldLabel
                    htmlFor="acceptedTerms"
                    className="block text-sm font-normal"
                  >
                    I’ve read{" "}
                    <Link
                      href={ROUTES.trackingPolicy}
                      target="_blank"
                      prefetch={false}
                      className="text-primary underline underline-offset-2"
                    >
                      what {INVITATION.organization} tracks
                    </Link>{" "}
                    while my timer runs, and the{" "}
                    <Link
                      href={ROUTES.terms}
                      target="_blank"
                      prefetch={false}
                      className="text-primary underline underline-offset-2"
                    >
                      Terms of Service
                    </Link>
                    .
                  </FieldLabel>
                </div>
                <FieldError
                  id="acceptedTerms-error"
                  errors={[fieldState.error]}
                />
              </Field>
            )}
          />

          <Button type="submit" size="2xl" className="w-full">
            Accept invitation
          </Button>
        </FieldGroup>
      </form>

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

"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Controller, useForm, useWatch } from "react-hook-form"

import PasswordInput from "@/components/modules/auth/password-input"
import PasswordRules from "@/components/modules/auth/password-rules"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ROUTES } from "@/lib/constants"
import {
  type ResetPasswordInput,
  resetPasswordSchema,
} from "@/lib/schemas/auth.schema"

// Placeholder: the real address will come from the reset link.
const ACCOUNT_EMAIL = "amara@juniper.example"

const ResetPasswordModule = () => {
  const { control, handleSubmit } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  })
  const password = useWatch({ control, name: "password" })

  // Validation only: there is no backend to save the new password yet.
  const onSubmit = () => {}

  return (
    <div className="w-full max-w-md">
      <h1 className="text-3xl font-semibold">Set a new password</h1>
      <p className="mt-1 text-sm wrap-break-word text-muted-foreground">
        For {ACCOUNT_EMAIL}. You’ll be signed out on your other devices.
      </p>

      <form
        // Without JavaScript the browser submits natively; POST keeps the password out of the URL.
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5"
      >
        <FieldGroup>
          <Controller
            name="password"
            control={control}
            // Recheck the match when the new password changes after a submit.
            rules={{ deps: ["confirmPassword"] }}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">New password</FieldLabel>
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
            name="confirmPassword"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="confirmPassword">
                  Confirm new password
                </FieldLabel>
                <Input
                  {...field}
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "confirmPassword-error" : undefined
                  }
                />
                <FieldError
                  id="confirmPassword-error"
                  errors={[fieldState.error]}
                />
              </Field>
            )}
          />

          <Button type="submit" size="2xl" className="w-full">
            Save new password
          </Button>
        </FieldGroup>
      </form>

      <p className="mt-4 text-center text-sm">
        <Link
          href={ROUTES.signin}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Back to sign in
        </Link>
      </p>
    </div>
  )
}

export default ResetPasswordModule

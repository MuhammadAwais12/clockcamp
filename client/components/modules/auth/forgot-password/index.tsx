"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Controller, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { APP_NAME, ROUTES } from "@/lib/constants"
import {
  type ForgotPasswordInput,
  forgotPasswordSchema,
} from "@/lib/schemas/auth.schema"

const ForgotPasswordModule = () => {
  const { control, handleSubmit } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })

  // Validation only: there is no backend to send the reset link yet.
  const onSubmit = () => {}

  return (
    <div className="w-full max-w-md">
      <Link
        href={ROUTES.signin}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
      >
        <ChevronLeft className="size-4" aria-hidden />
        Back to sign in
      </Link>

      <h1 className="mt-6 text-3xl font-semibold">Forgot your password?</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter the email you use for {APP_NAME} and we’ll send you a link to set
        a new password.
      </p>

      <form
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5"
      >
        <FieldGroup className="gap-5">
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Work email</FieldLabel>
                <Input
                  {...field}
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "email-error" : undefined
                  }
                />
                <FieldError id="email-error" errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Button type="submit" size="2xl" className="w-full">
            Send reset link
          </Button>
        </FieldGroup>
      </form>
    </div>
  )
}

export default ForgotPasswordModule

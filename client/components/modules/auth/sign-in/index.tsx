"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Controller, useForm } from "react-hook-form"

import GoogleSignIn from "@/components/modules/auth/google-sign-in"
import PasswordInput from "@/components/modules/auth/password-input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { APP_NAME, ROUTES } from "@/lib/constants"
import { type LoginInput, loginSchema } from "@/lib/schemas/auth.schema"

const SignInModule = () => {
  const { control, handleSubmit } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", keepSignedIn: true },
  })

  // Validation only: there is no backend to sign in to yet.
  const onSubmit = () => {}

  return (
    <div className="w-full max-w-md">
      <h1 className="text-3xl font-semibold">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sign in to {APP_NAME} to track time and see your team.
      </p>

      <GoogleSignIn dividerText="or sign in with email" />

      <form
        // Without JavaScript the browser submits natively; POST keeps the password out of the URL.
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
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

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Link
                    href={ROUTES.forgotPassword}
                    className="text-xs font-semibold text-primary underline underline-offset-2"
                  >
                    Forgot password?
                  </Link>
                </div>
                <PasswordInput
                  {...field}
                  id="password"
                  autoComplete="current-password"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "password-error" : undefined
                  }
                />
                <FieldError id="password-error" errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            name="keepSignedIn"
            control={control}
            render={({ field: { value, onChange, ref, ...field } }) => (
              <Field orientation="horizontal">
                <Checkbox
                  {...field}
                  id="keepSignedIn"
                  inputRef={ref}
                  checked={value}
                  onCheckedChange={onChange}
                />
                <FieldLabel
                  htmlFor="keepSignedIn"
                  className="text-sm font-normal"
                >
                  Keep me signed in for 30 days
                </FieldLabel>
              </Field>
            )}
          />

          <Button type="submit" size="2xl" className="w-full">
            Sign in
          </Button>
        </FieldGroup>
      </form>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        New to {APP_NAME}?{" "}
        <Link
          href={ROUTES.signup}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Create an account
        </Link>
      </p>
    </div>
  )
}

export default SignInModule

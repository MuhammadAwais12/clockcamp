"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"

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

const LoginModule = () => {
  const [showPassword, setShowPassword] = useState(false)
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

      <Button type="button" variant="outline" size="xl" className="mt-6 w-full">
        <Image
          src="/google.svg"
          alt=""
          width={18}
          height={18}
          className="p-px"
        />
        Continue with Google
      </Button>

      <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-input" />
        or sign in with email
        <span className="h-px flex-1 bg-input" />
      </div>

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
                <div className="relative">
                  <Input
                    {...field}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "password-error" : undefined
                    }
                    className="pr-16"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute inset-y-0 right-0 rounded-lg px-3 text-xs font-semibold text-accent-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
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

export default LoginModule

"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Check } from "lucide-react"
import Link from "next/link"
import { Controller, useForm, useWatch } from "react-hook-form"

import GoogleSignIn from "@/components/modules/auth/google-sign-in"
import PasswordInput from "@/components/modules/auth/password-input"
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
  PASSWORD_RULES,
  type SignUpInput,
  signUpSchema,
} from "@/lib/schemas/auth.schema"
import { cn } from "@/lib/utils"

const SignUpModule = () => {
  const { control, handleSubmit } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  })
  const password = useWatch({ control, name: "password" })

  // Validation only: step 2 of sign up has not been designed yet.
  const onSubmit = () => {}

  return (
    <div className="w-full max-w-md lg:pt-3">
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Start a 14-day free trial. No card needed.
      </p>

      <GoogleSignIn dividerText="or sign up with email" />

      <form
        // Without JavaScript the browser submits natively; POST keeps the password out of the URL.
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <FieldGroup>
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
                  placeholder="Amara Okafor"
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
                <ul
                  id="password-rules"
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
                        <span className="sr-only">
                          {met ? "(met)" : "(not met)"}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </Field>
            )}
          />

          <Button type="submit" size="2xl" className="w-full">
            Continue
          </Button>
        </FieldGroup>
      </form>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={ROUTES.signin}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}

export default SignUpModule

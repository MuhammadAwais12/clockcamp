"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Check } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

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
  const [showPassword, setShowPassword] = useState(false)
  const { control, handleSubmit } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  })
  const password = useWatch({ control, name: "password" })

  // Validation only: step 2 of sign up has not been designed yet.
  const onSubmit = () => {}

  return (
    <div className="w-full max-w-110 lg:pt-3">
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Start a 14-day free trial. No card needed.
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
        or sign up with email
        <span className="h-px flex-1 bg-input" />
      </div>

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
                <div className="relative">
                  <Input
                    {...field}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid
                        ? "password-error password-rules"
                        : "password-rules"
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
          href={ROUTES.login}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}

export default SignUpModule

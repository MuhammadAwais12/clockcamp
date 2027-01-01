import { z } from "zod"

/** Shown as a live checklist under the password field and enforced on submit. */
export const PASSWORD_RULES = [
  {
    label: "12+ characters",
    test: (value: string) => value.length >= 12,
  },
  {
    label: "A number",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "A letter and a symbol",
    test: (value: string) =>
      /\p{L}/u.test(value) && /[^\p{L}\d\s]/u.test(value),
  },
] as const

const fullNameSchema = z.string().trim().min(1, "Enter your full name.")

const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your work email.")
  .pipe(z.email("Enter an email like name@company.com."))

const newPasswordSchema = z
  .string()
  .min(1, "Enter a password.")
  .refine(
    (value) => PASSWORD_RULES.every((rule) => rule.test(value)),
    "Your password needs to meet all three rules below."
  )

export const signUpSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  password: newPasswordSchema,
})

export type SignUpInput = z.infer<typeof signUpSchema>

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password."),
  keepSignedIn: z.boolean(),
})

export type LoginInput = z.infer<typeof loginSchema>

export const forgotPasswordSchema = z.object({
  email: emailSchema,
})

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>

export const resetPasswordSchema = z
  .object({
    password: newPasswordSchema,
    confirmPassword: z.string().min(1, "Enter your new password again."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "The passwords don’t match.",
  })

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>

export const acceptInvitationSchema = z.object({
  fullName: fullNameSchema,
  password: newPasswordSchema,
  acceptedTerms: z
    .boolean()
    .refine((accepted) => accepted, "Check the box to accept the invitation."),
})

export type AcceptInvitationInput = z.infer<typeof acceptInvitationSchema>

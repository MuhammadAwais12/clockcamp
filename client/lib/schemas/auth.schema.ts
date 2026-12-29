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

export const signUpSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your work email.")
    .pipe(z.email("Enter an email like name@company.com.")),
  password: z
    .string()
    .min(1, "Enter a password.")
    .refine(
      (value) => PASSWORD_RULES.every((rule) => rule.test(value)),
      "Your password needs to meet all three rules below."
    ),
})

export type SignUpInput = z.infer<typeof signUpSchema>

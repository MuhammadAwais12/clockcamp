import {
  type AcceptInvitationInput,
  acceptInvitationSchema,
} from "@/lib/schemas/auth.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, useWatch } from "react-hook-form"

import Link from "next/link"

import { type TInvitation } from "@/lib/types/accept-invitation.types"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import PasswordInput from "@/components/modules/auth/password-input"
import PasswordRules from "@/components/modules/auth/password-rules"
import { Checkbox } from "@/components/ui/checkbox"
import { ROUTES } from "@/lib/constants"
import { Button } from "@/components/ui/button"

type InvitationFormProps = {
  data: TInvitation
}

const InvitationForm = ({ data }: InvitationFormProps) => {
  const { control, handleSubmit } = useForm<AcceptInvitationInput>({
    resolver: zodResolver(acceptInvitationSchema),
    defaultValues: { fullName: "", password: "", acceptedTerms: false },
  })
  const password = useWatch({ control, name: "password" })

  // Validation only: there is no backend to accept the invitation yet.
  const onSubmit = () => {}

  return (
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
            value={data.email}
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
                    what {data.organization} tracks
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
  )
}

export default InvitationForm

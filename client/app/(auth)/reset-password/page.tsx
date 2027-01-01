import type { Metadata } from "next"

import ResetPasswordModule from "@/components/modules/auth/reset-password"

export const metadata: Metadata = {
  title: "Reset password",
}

const ResetPasswordPage = () => {
  return <ResetPasswordModule />
}

export default ResetPasswordPage

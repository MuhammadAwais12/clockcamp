import type { Metadata } from "next"

import ForgotPasswordModule from "@/components/modules/auth/forgot-password"

export const metadata: Metadata = {
  title: "Forgot password",
}

const ForgotPasswordPage = () => {
  return <ForgotPasswordModule />
}

export default ForgotPasswordPage

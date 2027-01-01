import type { Metadata } from "next"

import ForgotPasswordModule from "@/components/modules/auth/ForgotPassword"

export const metadata: Metadata = {
  title: "Forgot password",
}

const ForgotPasswordPage = () => {
  return <ForgotPasswordModule />
}

export default ForgotPasswordPage

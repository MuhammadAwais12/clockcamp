import type { Metadata } from "next"

import VerifyEmailModule from "@/components/modules/auth/verify-email"

export const metadata: Metadata = {
  title: "Verify email",
}

const VerifyEmailPage = () => {
  return <VerifyEmailModule />
}

export default VerifyEmailPage

import type { Metadata } from "next"

import VerifyEmailModule from "@/components/modules/auth/VerifyEmail"

export const metadata: Metadata = {
  title: "Verify email",
}

const VerifyEmailPage = () => {
  return <VerifyEmailModule />
}

export default VerifyEmailPage

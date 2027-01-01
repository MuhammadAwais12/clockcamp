import type { Metadata } from "next"

import SignUpModule from "@/components/modules/auth/sign-up"

export const metadata: Metadata = {
  title: "Sign Up",
}

const SignUpPage = () => {
  return <SignUpModule />
}

export default SignUpPage

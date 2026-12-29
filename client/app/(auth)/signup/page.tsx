import type { Metadata } from "next"

import SignUpModule from "@/components/modules/auth/SignUp"

export const metadata: Metadata = {
  title: "Sign up",
}

const SignUpPage = () => {
  return <SignUpModule />
}

export default SignUpPage

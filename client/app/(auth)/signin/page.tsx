import type { Metadata } from "next"

import SignInModule from "@/components/modules/auth/sign-in"

export const metadata: Metadata = {
  title: "Sign in",
}

const SignInPage = () => {
  return <SignInModule />
}

export default SignInPage

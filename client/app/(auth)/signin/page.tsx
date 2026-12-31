import type { Metadata } from "next"

import SignInModule from "@/components/modules/auth/SignIn"

export const metadata: Metadata = {
  title: "Sign in",
}

const SignInPage = () => {
  return <SignInModule />
}

export default SignInPage

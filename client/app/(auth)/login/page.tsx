import type { Metadata } from "next"

import LoginModule from "@/components/modules/auth/login"

export const metadata: Metadata = {
  title: "Sign in",
}

const LoginPage = () => {
  return <LoginModule />
}

export default LoginPage

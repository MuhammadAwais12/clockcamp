import type { Metadata } from "next"

import LoginModule from "@/components/modules/auth/login"

export const metadata: Metadata = {
  title: "Login",
}

const LoginPage = () => {
  return <LoginModule />
}

export default LoginPage

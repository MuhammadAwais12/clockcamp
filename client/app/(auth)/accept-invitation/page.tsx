import type { Metadata } from "next"

import AcceptInvitationModule from "@/components/modules/auth/accept-invitation"

export const metadata: Metadata = {
  title: "Accept invitation",
}

const AcceptInvitationPage = () => {
  return <AcceptInvitationModule />
}

export default AcceptInvitationPage

import type { Metadata } from "next"

import SettingsModule from "@/components/modules/settings"

export const metadata: Metadata = {
  title: "Settings",
}

const SettingsPage = () => {
  return <SettingsModule />
}

export default SettingsPage

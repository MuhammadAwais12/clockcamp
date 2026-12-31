import Image from "next/image"

import { Button } from "@/components/ui/button"

/** Google button with the divider that separates it from the email form. */
const GoogleSignIn = ({ dividerText }: { dividerText: string }) => {
  return (
    <>
      <Button type="button" variant="outline" size="xl" className="mt-6 w-full">
        <Image
          src="/google.svg"
          alt=""
          width={18}
          height={18}
          className="p-px"
        />
        Continue with Google
      </Button>

      <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-input" />
        {dividerText}
        <span className="h-px flex-1 bg-input" />
      </div>
    </>
  )
}

export default GoogleSignIn

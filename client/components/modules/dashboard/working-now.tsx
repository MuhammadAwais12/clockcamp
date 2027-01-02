import Link from "next/link"
import { Fragment } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { ROUTES } from "@/lib/constants"
import { type TWorkingMember } from "@/lib/types/dashboard.types"
import { cn } from "@/lib/utils"

type WorkingNowProps = {
  members: TWorkingMember[]
}

const WorkingNow = ({ members }: WorkingNowProps) => {
  return (
    <Card className="gap-3">
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2">
          <h2>Working now</h2>
          <Badge variant="success" className="font-sans">
            {members.length} online
          </Badge>
        </CardTitle>
        <CardAction className="self-center">
          <Link
            href={ROUTES.timeTracking}
            prefetch={false}
            aria-label="View all people working now"
            className={cn(
              buttonVariants({ variant: "link" }),
              "px-0 font-semibold"
            )}
          >
            View all
          </Link>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ItemGroup className="gap-0">
          {members.map((member) => (
            <Fragment key={member.name}>
              <ItemSeparator className="my-0" />
              <Item role="listitem" className="flex-nowrap gap-3 px-0 py-2.5">
                <ItemMedia>
                  <Avatar>
                    <AvatarFallback className="bg-success text-xs font-semibold text-success-foreground">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent className="min-w-0 gap-0">
                  <ItemTitle>{member.name}</ItemTitle>
                  <ItemDescription className="line-clamp-1 text-xs">
                    {member.team} · {member.task}
                  </ItemDescription>
                </ItemContent>
                <ItemContent className="items-end gap-0 font-heading tabular-nums">
                  <ItemTitle>{member.timer}</ItemTitle>
                  <ItemDescription className="text-xs">
                    {member.activity}% active
                  </ItemDescription>
                </ItemContent>
              </Item>
            </Fragment>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

export default WorkingNow

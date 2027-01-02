import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ROUTES } from "@/lib/constants"
import { type TTeamActivity } from "@/lib/types/dashboard.types"
import { cn } from "@/lib/utils"

type TeamActivityProps = {
  teams: TTeamActivity[]
}

const TeamActivity = ({ teams }: TeamActivityProps) => {
  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="border-b">
        <CardTitle>
          <h2>Team activity</h2>
        </CardTitle>
        <CardAction className="self-center">
          <Link
            href={ROUTES.teams}
            prefetch={false}
            className={cn(
              buttonVariants({ variant: "link" }),
              "h-auto px-0 font-semibold"
            )}
          >
            Manage teams
          </Link>
        </CardAction>
      </CardHeader>

      <Table aria-label="Team activity">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {/* The first column stays in view when the table scrolls sideways. */}
            <TableHead className="sticky left-0 z-10 bg-muted">Team</TableHead>
            <TableHead className="text-right">Members</TableHead>
            <TableHead className="text-right">Tracked</TableHead>
            <TableHead>Avg. activity</TableHead>
            <TableHead>Timesheets</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {teams.map((team) => (
            <TableRow key={team.name} className="hover:bg-transparent">
              <TableCell className="sticky left-0 z-10 bg-card">
                {team.name}
              </TableCell>
              <TableCell className="text-right font-heading tabular-nums">
                {team.members}
              </TableCell>
              <TableCell className="text-right font-heading tabular-nums">
                {team.tracked}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <Progress
                    value={team.activity}
                    aria-label={`${team.name} average activity`}
                    className="w-28"
                  />
                  <span className="font-heading tabular-nums" aria-hidden>
                    {team.activity}%
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="warning">
                  {team.pendingTimesheets} pending
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

export default TeamActivity

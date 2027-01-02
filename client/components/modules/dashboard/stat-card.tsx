import { Card, CardContent } from "@/components/ui/card"
import { type TStat } from "@/lib/types/dashboard.types"

type StatCardProps = {
  stat: TStat
}

const StatCard = ({ stat }: StatCardProps) => {
  const { label, value, change, note, icon: Icon } = stat

  return (
    <Card>
      <CardContent>
        <div className="flex items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
            <Icon className="size-4" aria-hidden />
          </span>
          <h2 className="font-sans text-sm text-muted-foreground">{label}</h2>
        </div>
        <p className="mt-1.5 font-heading text-3xl font-semibold tabular-nums">
          {value}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {change ? (
            <span className="font-semibold text-accent-foreground">
              {change}{" "}
            </span>
          ) : null}
          {note}
        </p>
      </CardContent>
    </Card>
  )
}

export default StatCard

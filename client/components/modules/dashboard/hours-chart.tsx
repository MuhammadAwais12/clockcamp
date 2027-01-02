"use client"

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts"

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { type ChartConfig, ChartContainer } from "@/components/ui/chart"
import { Separator } from "@/components/ui/separator"
import { type TDayHours, type TMonthTotal } from "@/lib/types/dashboard.types"

const CHART_CONFIG = {
  hours: { label: "Hours", color: "var(--primary)" },
  empty: { label: "No hours", color: "var(--border)" },
} satisfies ChartConfig

type HoursChartProps = {
  days: TDayHours[]
  monthTotals: TMonthTotal[]
}

const HoursChart = ({ days, monthTotals }: HoursChartProps) => {
  const chartData = days.map(({ day, hours }) => ({
    day,
    hours: hours ?? 0,
    label: hours === null ? "–" : `${hours}h`,
    fill: hours === null ? "var(--color-empty)" : "var(--color-hours)",
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Hours tracked</h2>
        </CardTitle>
        <CardAction className="self-center text-sm text-muted-foreground">
          Hours per day, all members
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        {/* The list below gives screen readers the same values. */}
        <ChartContainer
          config={CHART_CONFIG}
          className="aspect-auto h-60 w-full"
          aria-hidden
        >
          <BarChart
            data={chartData}
            accessibilityLayer={false}
            margin={{ top: 20, right: 0, bottom: 0, left: 0 }}
          >
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval="equidistantPreserveStart"
              tick={{ className: "fill-foreground! font-semibold" }}
            />
            <YAxis
              width={44}
              domain={[0, 180]}
              ticks={[0, 60, 120, 180]}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => (value ? `${value}h` : "0")}
              tick={{ className: "fill-muted-foreground! font-heading" }}
            />
            <Bar
              dataKey="hours"
              maxBarSize={48}
              minPointSize={3}
              radius={[6, 6, 0, 0]}
              isAnimationActive={false}
            >
              <LabelList
                dataKey="label"
                position="top"
                className="fill-muted-foreground font-heading"
              />
            </Bar>
          </BarChart>
        </ChartContainer>
        <ul className="sr-only">
          {days.map(({ day, hours }) => (
            <li key={day}>
              {day}: {hours === null ? "no hours" : `${hours} hours`}
            </li>
          ))}
        </ul>

        <Separator />

        <dl className="grid grid-cols-3 gap-4">
          {monthTotals.map(({ label, value }) => (
            <div key={label} className="flex flex-col justify-between">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-heading text-lg font-semibold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}

export default HoursChart

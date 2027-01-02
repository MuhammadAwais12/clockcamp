import {
  ATTENTION_ITEMS,
  HOURS_PER_DAY,
  MONTH_TOTALS,
  STATS,
  SUMMARY,
  TEAMS,
  WORKING_MEMBERS,
} from "./data"
import DashboardHeader from "./dashboard-header"
import HoursChart from "./hours-chart"
import NeedsAttention from "./needs-attention"
import StatCard from "./stat-card"
import TeamActivity from "./team-activity"
import WorkingNow from "./working-now"

const DashboardModule = () => {
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader
        summary={SUMMARY}
        teamNames={TEAMS.map((team) => team.name)}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <div className="grid gap-x-4 gap-y-6 xl:grid-cols-8">
        <div className="grid min-w-0 xl:col-span-5">
          <HoursChart days={HOURS_PER_DAY} monthTotals={MONTH_TOTALS} />
        </div>
        <div className="grid min-w-0 xl:col-span-3">
          <WorkingNow members={WORKING_MEMBERS} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <TeamActivity teams={TEAMS} />
        </div>
        <div className="min-w-0 xl:col-span-3">
          <NeedsAttention items={ATTENTION_ITEMS} />
        </div>
      </div>
    </div>
  )
}

export default DashboardModule

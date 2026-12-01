import { Boss, UserProfile } from "@/types"
import {
  currentStreak,
  dailyTarget,
  daysLeft,
  formatMinutes,
  todayStr
} from "@/utils/xp"

export type AlertSeverity = "danger" | "warning" | "info"

export interface AppAlert {
  id: string
  severity: AlertSeverity
  title: string
  body: string
  route?: { pathname: string; params?: Record<string, string> }
}

export const buildAlerts = (
  bosses: Boss[],
  profile: UserProfile | null
): AppAlert[] => {
  const list: AppAlert[] = []

  for (const b of bosses) {
    if (b.status !== "active" || b.hp <= 0) continue
    const d = daysLeft(b.dueDate)
    const route = { pathname: "/boss/[id]", params: { id: b.id } }

    if (d < 0) {
      list.push({
        id: `over-${b.id}`,
        severity: "danger",
        title: `${b.title} is overdue`,
        body: `${-d} day${-d === 1 ? "" : "s"} past the deadline. ${formatMinutes(b.hp)} of study left.`,
        route
      })
    } else if (d <= 3) {
      list.push({
        id: `due-${b.id}`,
        severity: d <= 1 ? "danger" : "warning",
        title:
          d === 0
            ? `${b.title} is due today`
            : d === 1
              ? `${b.title} is due tomorrow`
              : `${b.title} is due in ${d} days`,
        body: `${formatMinutes(b.hp)} left. About ${formatMinutes(dailyTarget(b.hp, b.dueDate))} a day to win on time.`,
        route
      })
    }
  }

  if (profile) {
    const s = currentStreak(profile.lastActiveDate, profile.streak)
    if (s > 0 && profile.lastActiveDate !== todayStr()) {
      list.push({
        id: "streak",
        severity: "info",
        title: `Keep your ${s}-day streak alive`,
        body: "Finish a focus session today.",
        route: { pathname: "/focus" }
      })
    }
  }

  const order = { danger: 0, warning: 1, info: 2 }
  return list.sort((a, b) => order[a.severity] - order[b.severity])
}
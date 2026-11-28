import { Text, TouchableOpacity, View } from "react-native"
import { Boss } from "@/types"
import { dailyTarget, daysLeft, formatMinutes } from "@/utils/xp"

type Props = {
  boss: Boss
  onOpen: () => void
  onEdit: () => void
  onDelete: () => void
}

export default function BossCard({ boss, onOpen, onEdit, onDelete }: Props) {
  const pct = boss.maxHp > 0 ? Math.round((boss.hp / boss.maxHp) * 100) : 0
  const days = daysLeft(boss.dueDate)
  const overdue = days < 0
  const date = new Date(boss.dueDate + "T12:00:00").toLocaleDateString(
    undefined,
    { month: "short", day: "numeric" }
  )
  const active = boss.status === "active" && boss.hp > 0

  return (
    <View className="mb-3 rounded-2xl border border-line bg-card p-4">
      <TouchableOpacity onPress={onOpen} activeOpacity={0.7}>
        <Text className="text-lg font-bold text-ink">{boss.title}</Text>
        <Text className={overdue ? "text-boss" : "text-muted"}>
          Due {date} ·{" "}
          {overdue ? `${-days} days overdue` : `${days} days left`}
        </Text>

        <View className="mt-3 h-2 overflow-hidden rounded-full bg-line">
          <View
            className="h-2 rounded-full bg-boss"
            style={{ width: `${pct}%` }}
          />
        </View>
        <Text className="mt-1 text-muted">
          {active
            ? `${formatMinutes(boss.hp)} of study left`
            : "Defeated"}
        </Text>
        {active && !overdue && (
          <Text className="mt-1 font-bold text-primary">
            About {formatMinutes(dailyTarget(boss.hp, boss.dueDate))} per day to
            win on time
          </Text>
        )}
      </TouchableOpacity>

      <View className="mt-3 flex-row gap-2">
        <TouchableOpacity
          onPress={onEdit}
          className="h-11 flex-1 items-center justify-center rounded-xl border border-line"
        >
          <Text className="font-bold text-ink">Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onDelete}
          className="h-11 flex-1 items-center justify-center rounded-xl border border-boss"
        >
          <Text className="font-bold text-boss">Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
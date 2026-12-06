import { Boss } from "@/types"
import { dailyTarget, daysLeft, formatMinutes } from "@/utils/xp"
import { Text, TouchableOpacity, View } from "react-native"

type Props = {
  boss: Boss
  onOpen: () => void
  onEdit: () => void
  onDelete: () => void
}

export default function BossCard({ boss, onOpen, onEdit, onDelete }: Props) {
  const defeated = boss.status === "defeated" || boss.hp <= 0
  const pct = boss.maxHp > 0 ? Math.round((boss.hp / boss.maxHp) * 100) : 0
  const days = daysLeft(boss.dueDate)
  const overdue = !defeated && days < 0
  const date = new Date(boss.dueDate + "T12:00:00").toLocaleDateString(
    undefined,
    { month: "short", day: "numeric" }
  )

  return (
    <View
      className={`mb-3 rounded-2xl border bg-card/60 p-4 ${
        defeated ? "border-primary" : "border-line/40"
      }`}
    >
      <TouchableOpacity onPress={onOpen} activeOpacity={0.7}>
        <Text className="text-lg font-bold text-ink">{boss.title}</Text>

        {defeated ? (
          <Text className="font-bold text-primary">Defeated</Text>
        ) : (
          <Text className={overdue ? "text-boss" : "text-muted"}>
            Due {date} ·{" "}
            {overdue ? `${-days} days overdue` : `${days} days left`}
          </Text>
        )}

        <View className="mt-3 h-2 overflow-hidden rounded-full bg-line/30">
          <View
            className="h-2 rounded-full bg-boss"
            style={{ width: `${defeated ? 0 : pct}%` }}
          />
        </View>
        <Text className="mt-1 text-muted">
          {defeated
            ? "All study done. Great work!"
            : `${formatMinutes(boss.hp)} of study left`}
        </Text>

        {!defeated && !overdue && (
          <Text className="mt-1 font-bold text-primary">
            About {formatMinutes(dailyTarget(boss.hp, boss.dueDate))} per day to
            win on time
          </Text>
        )}
      </TouchableOpacity>

      <View className="mt-3 flex-row gap-2">
        {!defeated && (
          <TouchableOpacity
            onPress={onEdit}
            className="h-11 flex-1 items-center justify-center rounded-xl border border-line/40"
          >
            <Text className="font-bold text-ink">Edit</Text>
          </TouchableOpacity>
        )}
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
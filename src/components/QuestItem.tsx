import { Text, TouchableOpacity, View } from "react-native"
import { Quest } from "@/types"
import { formatMinutes } from "@/utils/xp"

type Props = { quest: Quest; onEdit: () => void; onDelete: () => void }

export default function QuestItem({ quest, onEdit, onDelete }: Props) {
  return (
    <View className="mb-3 rounded-2xl border border-line bg-card p-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <Text
            className={
              quest.isComplete
                ? "text-base font-bold text-muted line-through"
                : "text-base font-bold text-ink"
            }
          >
            {quest.title}
          </Text>
          <Text className="text-muted">
            {formatMinutes(quest.minutes)} · +{quest.xpReward} XP
          </Text>
        </View>
        {quest.isComplete && (
          <Text className="font-bold text-primary">Done</Text>
        )}
      </View>

      {!quest.isComplete && (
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
      )}
    </View>
  )
}
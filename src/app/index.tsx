import { View, Text, TouchableOpacity } from "react-native"
import { useColorScheme } from "nativewind"
import { addXp } from "@/utils/xp"
console.log(addXp(1, 90, 30))

export default function Index() {
  const { colorScheme, toggleColorScheme } = useColorScheme()

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-bg">
      <View className="rounded-2xl border border-line bg-card p-6">
        <Text className="text-2xl font-bold text-ink">Hello BossBloom</Text>
        <Text className="text-muted">Mode: {colorScheme}</Text>
      </View>

      <TouchableOpacity
        onPress={toggleColorScheme}
        className="rounded-xl bg-primary px-6 py-3"
      >
        <Text className="font-bold text-white">Toggle theme</Text>
      </TouchableOpacity>
    </View>
  )
}
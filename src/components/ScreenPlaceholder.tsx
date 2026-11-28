import { Text, View } from "react-native"

export default function ScreenPlaceholder({ title }: { title: string }) {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Text className="text-2xl font-bold text-ink">{title}</Text>
      <Text className="mt-1 text-muted">Coming soon</Text>
    </View>
  )
}
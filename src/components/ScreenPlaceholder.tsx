import ScreenHeader from "@/components/ScreenHeader"
import { Text, View } from "react-native"

export default function ScreenPlaceholder({ title }: { title: string }) {
  return (
    <View className="flex-1">
      <ScreenHeader title={title} />
      <View className="flex-1 items-center justify-center">
        <Text className="text-muted">Coming soon</Text>
      </View>
    </View>
  )
}
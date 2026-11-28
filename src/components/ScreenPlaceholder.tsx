import { Text, View } from "react-native"
import ScreenHeader from "@/components/ScreenHeader"

export default function ScreenPlaceholder({ title }: { title: string }) {
  return (
    <View className="flex-1 bg-bg">
      <ScreenHeader title={title} />
      <View className="flex-1 items-center justify-center">
        <Text className="text-muted">Coming soon</Text>
      </View>
    </View>
  )
}
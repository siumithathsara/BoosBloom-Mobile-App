import "../global.css"
import { View, Text } from "react-native"
import "@/service/firebase"

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-green-600">
      <Text className="text-2xl text-white">Hello BossBloom</Text>
    </View>
  )
}
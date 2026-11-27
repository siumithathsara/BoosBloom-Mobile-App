import "../global.css"
import { Slot } from "expo-router"
import { View } from "react-native"
import { useColorScheme } from "nativewind"
import { themes } from "@/constants/theme"

export default function RootLayout() {
  const { colorScheme } = useColorScheme()

  return (
    <View style={themes[colorScheme ?? "light"]} className="flex-1 bg-bg">
      <Slot />
    </View>
  )
}
import { Text, TouchableOpacity, View } from "react-native"
import { useRouter } from "expo-router"
import { useColorScheme } from "nativewind"
import Svg, { Path } from "react-native-svg"
import { useAlerts } from "@/hooks/useAlerts"

export default function BellButton() {
  const { alerts } = useAlerts()
  const router = useRouter()
  const { colorScheme } = useColorScheme()
  const color = colorScheme === "dark" ? "#F8FAFC" : "#1E293B"
  const count = alerts.length

  return (
    <TouchableOpacity
      onPress={() => router.push("/notifications" as any)}
      accessibilityLabel={`Notifications, ${count} need attention`}
      className="h-11 w-11 items-center justify-center"
    >
      <Svg
        width={26}
        height={26}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </Svg>
      {count > 0 && (
        <View
          className="absolute items-center justify-center rounded-full bg-boss"
          style={{ top: 3, right: 2, minWidth: 18, height: 18, paddingHorizontal: 4 }}
        >
          <Text className="text-xs font-bold text-white">
            {count > 9 ? "9+" : count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  )
}
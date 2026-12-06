import HeaderRight from "@/components/HeaderRight"
import { palette } from "@/constants/theme"
import { useColorScheme } from "nativewind"
import { Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Svg, { Circle, Path } from "react-native-svg"

type Props = {
  name: string
  title: string
  level: number
  xp: number
  needed: number
  coins: number
  streak: number
  onCoinsPress?: () => void
}

const R = 26
const C = 2 * Math.PI * R

const Pill = ({
  icon,
  value,
  onPress
}: {
  icon: React.ReactNode
  value: string
  onPress?: () => void
}) => (
  <TouchableOpacity
    disabled={!onPress}
    onPress={onPress}
    activeOpacity={0.7}
    className="h-11 flex-row items-center gap-2 rounded-full border border-line/40 bg-card/60 px-3"
  >
    {icon}
    <Text className="font-bold text-ink">{value}</Text>
  </TouchableOpacity>
)

export default function HudBar({
  name,
  title,
  level,
  xp,
  needed,
  coins,
  streak,
  onCoinsPress
}: Props) {
  const insets = useSafeAreaInsets()
  const { colorScheme } = useColorScheme()
  const track = palette[colorScheme ?? "light"].line
  const pct = Math.min(xp / needed, 1)

  return (
    <View className="px-5 pb-2" style={{ paddingTop: insets.top + 12 }}>
      <View className="flex-row items-center">
        <View style={{ width: 64, height: 64 }}>
          <Svg width={64} height={64} viewBox="0 0 64 64">
            <Circle
              cx={32}
              cy={32}
              r={R}
              stroke={track}
              strokeWidth={6}
              fill="none"
            />
            <Circle
              cx={32}
              cy={32}
              r={R}
              stroke="#8B5CF6"
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${C} ${C}`}
              strokeDashoffset={C * (1 - pct)}
              rotation={-90}
              origin="32, 32"
            />
          </Svg>
          <View className="absolute inset-0 items-center justify-center">
            <Text className="text-xl font-bold text-ink">{level}</Text>
          </View>
        </View>

        <View className="ml-3 flex-1">
          <Text className="text-xl font-bold text-ink">Hi, {name}</Text>
          <Text className="font-bold text-xp">{title}</Text>
          <Text className="text-muted">
            {xp} / {needed} XP
          </Text>
        </View>

        <HeaderRight />
      </View>

      <View className="mt-3 flex-row gap-2">
        <Pill
          icon={
            <Svg width={20} height={20} viewBox="0 0 24 24">
              <Circle cx={12} cy={12} r={10} fill="#F59E0B" />
              <Circle
                cx={12}
                cy={12}
                r={6}
                fill="none"
                stroke="#FDE68A"
                strokeWidth={2}
              />
            </Svg>
          }
          value={String(coins)}
          onPress={onCoinsPress}
        />
        <Pill
          icon={
            <Svg width={20} height={20} viewBox="0 0 24 24">
              <Path
                d="M12 2C12 2 5 9 5 14a7 7 0 0 0 14 0c0-3-2-5-3-7-1 2-2 3-4 3 0-3 0-5 0-8z"
                fill="#F97316"
              />
            </Svg>
          }
          value={`${streak} day${streak === 1 ? "" : "s"}`}
        />
      </View>
    </View>
  )
}
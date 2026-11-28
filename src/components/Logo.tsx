import { Text, View } from "react-native"
import Svg, { Circle, Path, Polygon, Rect } from "react-native-svg"

export default function Logo({ size = 96, showName = true }) {
  return (
    <View className="items-center">
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path
          d="M50 4 L90 18 V50 C90 76 72 92 50 98 C28 92 10 76 10 50 V18 Z"
          fill="#0F172A"
          stroke="#10B981"
          strokeWidth={4}
        />
        <Rect x={46} y={64} width={8} height={20} rx={3} fill="#8A5A3C" />
        <Circle cx={50} cy={52} r={16} fill="#10B981" />
        <Circle cx={39} cy={58} r={11} fill="#34D399" />
        <Circle cx={61} cy={58} r={11} fill="#34D399" />
        <Circle cx={50} cy={45} r={10} fill="#6EE7B7" />
        <Polygon
          points="50,12 53,19 61,19 55,24 57,32 50,27 43,32 45,24 39,19 47,19"
          fill="#FBBF24"
        />
      </Svg>
      {showName && (
        <Text className="mt-2 text-3xl font-bold text-primary">BossBloom</Text>
      )}
    </View>
  )
}
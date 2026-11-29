import { useEffect } from "react"
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from "react-native-reanimated"
import Svg, { Circle, Ellipse, Path, Rect } from "react-native-svg"

export type Mood = "angry" | "hurt" | "scared"

export const moodFor = (hpPct: number): Mood =>
  hpPct > 60 ? "angry" : hpPct > 30 ? "hurt" : "scared"

const BODY = "#F43F5E"
const DARK = "#BE123C"
const BELLY = "#FDA4AF"
const INK = "#1E293B"
const MOUTH = "#7F1D1D"

export default function BossMonster({
  mood,
  size = 160
}: {
  mood: Mood
  size?: number
}) {
  const y = useSharedValue(0)
  const r = useSharedValue(0)

  useEffect(() => {
    const d = mood === "scared" ? 220 : mood === "hurt" ? 800 : 1300
    const ease = Easing.inOut(Easing.sin)
    y.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: d, easing: ease }),
        withTiming(0, { duration: d, easing: ease })
      ),
      -1,
      false
    )
    r.value =
      mood === "scared"
        ? withRepeat(
            withSequence(
              withTiming(3, { duration: 90 }),
              withTiming(-3, { duration: 90 })
            ),
            -1,
            true
          )
        : withTiming(0, { duration: 200 })
  }, [mood])

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }, { rotate: `${r.value}deg` }]
  }))

  const brows =
    mood === "angry"
      ? ["M27 32 L46 41", "M73 32 L54 41"]
      : mood === "hurt"
        ? ["M28 40 L46 35", "M72 40 L54 35"]
        : ["M28 34 Q37 28 46 34", "M72 34 Q63 28 54 34"]
  const pupil = mood === "scared" ? 2.5 : 4
  const pupilY = mood === "scared" ? 45 : 47

  return (
    <Animated.View style={style}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Ellipse cx={50} cy={93} rx={30} ry={5} fill="#000" opacity={0.15} />

        <Path d="M28 28 L22 6 L42 22 Z" fill="#FDE68A" />
        <Path d="M72 28 L78 6 L58 22 Z" fill="#FDE68A" />

        <Ellipse cx={36} cy={88} rx={11} ry={5} fill={DARK} />
        <Ellipse cx={64} cy={88} rx={11} ry={5} fill={DARK} />
        <Ellipse cx={14} cy={60} rx={7} ry={12} fill={DARK} transform="rotate(15 14 60)" />
        <Ellipse cx={86} cy={60} rx={7} ry={12} fill={DARK} transform="rotate(-15 86 60)" />

        <Path
          d="M50 18 C24 18 14 40 16 62 C18 82 32 90 50 90 C68 90 82 82 84 62 C86 40 76 18 50 18Z"
          fill={BODY}
        />
        <Ellipse cx={50} cy={71} rx={18} ry={15} fill={BELLY} />

        <Circle cx={38} cy={44} r={9} fill="#FFFFFF" />
        <Circle cx={62} cy={44} r={9} fill="#FFFFFF" />
        <Circle cx={mood === "hurt" ? 38 : 39} cy={pupilY} r={pupil} fill={INK} />
        <Circle cx={mood === "hurt" ? 62 : 61} cy={pupilY} r={pupil} fill={INK} />

        {brows.map((d, i) => (
          <Path key={i} d={d} stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
        ))}

        {mood === "angry" && (
          <>
            <Path d="M36 69 Q50 58 64 69" stroke={MOUTH} strokeWidth={3} strokeLinecap="round" fill="none" />
            <Path d="M41 63 L44 69 L47 62Z" fill="#FFFFFF" />
            <Path d="M59 63 L56 69 L53 62Z" fill="#FFFFFF" />
          </>
        )}
        {mood === "hurt" && (
          <Path d="M38 68 Q44 63 50 68 T62 68" stroke={MOUTH} strokeWidth={3} strokeLinecap="round" fill="none" />
        )}
        {mood === "scared" && <Ellipse cx={50} cy={69} rx={6} ry={7} fill={MOUTH} />}

        {mood !== "angry" && (
          <Rect x={36} y={17} width={18} height={7} rx={3} fill="#FEF3C7" transform="rotate(-12 45 20)" />
        )}
        {mood === "scared" && (
          <Path d="M76 34 q4 6 0 9 q-4 -3 0 -9z" fill="#7DD3FC" />
        )}
      </Svg>
    </Animated.View>
  )
}
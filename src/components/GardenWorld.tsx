import { memo, useEffect, useRef, useState } from "react"
import { View } from "react-native"
import { Gesture, GestureDetector } from "react-native-gesture-handler"
import * as Haptics from "expo-haptics"
import Animated, {
  Easing,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming
} from "react-native-reanimated"
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop
} from "react-native-svg"
import { Tree as TreeData } from "@/types"
import { TreeKind } from "@/components/Tree"
import TreeSprite from "@/components/TreeSprite"
import { DECOR, DecorKind, FENCES, FenceStyle, isDecor } from "@/constants/shop"
import { boundsFor, layoutFor } from "@/constants/garden"

export const WORLD_W = 1000
export const WORLD_H = 1300
const TREE_BASE = 130

const DEPTH_MIN = 0.43
const DEPTH_MAX = 0.86

export const clampPos = (x: number, y: number, level?: number) => {
  const b = boundsFor(level)
  return {
    x: Math.min(Math.max(x, b.minX), b.maxX),
    y: Math.min(Math.max(y, b.minY), b.maxY)
  }
}

export const treeKind = (t: TreeData): TreeKind | DecorKind =>
  t.status === "withered" ? "wilt" : t.type === "round" ? "big" : t.type

const treeSize = (t: TreeData) => {
  const depth = Math.min(
    Math.max(((t.y ?? DEPTH_MIN) - DEPTH_MIN) / (DEPTH_MAX - DEPTH_MIN), 0),
    1
  )
  return (
    TREE_BASE *
    (isDecor(t.type) ? DECOR[t.type].scale : 1) *
    (0.85 + 0.3 * depth)
  )
}

const clamp = (v: number, lo: number, hi: number) => {
  "worklet"
  return Math.min(Math.max(v, lo), hi)
}

const hourNow = () => {
  const d = new Date()
  return d.getHours() + d.getMinutes() / 60
}

const hexRgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const mix = (a: string, b: string, t: number) => {
  const A = hexRgb(a)
  const B = hexRgb(b)
  return (
    "#" +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * t)
        .toString(16)
        .padStart(2, "0")
    ).join("")
  )
}

const NIGHT = { top: "#0B1230", bot: "#26356B" }
const DAWN = { top: "#6E7BC0", bot: "#FFB88C" }
const DAY = { top: "#4FA8EE", bot: "#CDEBFF" }
const DUSK = { top: "#5B4B8A", bot: "#FF9E6B" }
const keys: [number, { top: string; bot: string }][] = [
  [0, NIGHT], [5, NIGHT], [7, DAWN], [9, DAY],
  [16, DAY], [18, DUSK], [20, NIGHT], [24, NIGHT]
]

const skyAt = (h: number) => {
  for (let i = 0; i < keys.length - 1; i++) {
    const [h1, c1] = keys[i]
    const [h2, c2] = keys[i + 1]
    if (h >= h1 && h <= h2) {
      const t = (h - h1) / (h2 - h1)
      return { top: mix(c1.top, c2.top, t), bot: mix(c1.bot, c2.bot, t) }
    }
  }
  return NIGHT
}

const tintFor = (h: number) => {
  if (h >= 19 && h < 21) return { c: "#2B2F7A", o: 0.22 }
  if (h >= 21 || h < 5) return { c: "#0B1230", o: 0.4 }
  if (h >= 5 && h < 7) return { c: "#FF9E6B", o: 0.1 }
  if (h >= 17 && h < 19) return { c: "#FF7A3D", o: 0.12 }
  return null
}


const stars = [[80,40],[200,90],[330,30],[450,110],[560,50],[690,95],[800,35],[930,80],[150,170],[380,190],[610,170],[860,160],[510,230],[260,250]]
const patches = [[60,450,70,26],[950,430,60,22],[80,800,60,40],[930,900,55,40],[60,1150,70,40],[940,1200,60,35],[250,1240,100,35],[760,1250,110,35],[500,400,120,20],[250,380,90,18],[780,390,90,18]]
const flowers: [number, number, string][] = [[40,600,"#FF8FB1"],[70,700,"#FFFFFF"],[930,640,"#FFD166"],[960,760,"#FF8FB1"],[45,980,"#FFD166"],[955,1050,"#FFFFFF"],[300,1220,"#FF8FB1"],[700,1230,"#FFD166"],[180,420,"#FFFFFF"],[820,410,"#FF8FB1"]]
const treeline = Array.from({ length: 14 }).map((_, i) => [i * 76 + 20, 350, 22 + (i % 3) * 5])


const Background = memo(function Background({
  hour,
  fence,
  level
}: {
  hour: number
  fence: FenceStyle
  level: number
}) {
  const { wood: WOOD, rail: RAIL, cap: CAP } = FENCES[fence]
  const { L, R, T, B } = layoutFor(level)

  const nBack = Math.max(1, Math.round((R - L) / 65))
  const backPosts = Array.from({ length: nBack + 1 }).map(
    (_, i) => L + (i * (R - L)) / nBack
  )
  const nSide = Math.floor((B - T) / 80)
  const sidePosts = Array.from({ length: nSide + 1 }).map((_, i) => T + i * 80)
  const stripes: number[] = []
  for (let y = T + 60; y < B - 60; y += 62) stripes.push(y)

  const sky = skyAt(hour)
  const night = hour < 5.5 || hour >= 19.5
  const sunUp = hour >= 6 && hour < 18
  const p = sunUp ? (hour - 6) / 12 : ((hour + 6) % 24) / 12
  const arc = Math.sin(p * Math.PI)
  const bx = 100 + p * 800
  const by = 300 - arc * 230
  const body = sunUp ? (arc < 0.35 ? "#FF9E5E" : "#FFE27A") : "#F3F0D8"

  return (
    <Svg
      width={WORLD_W}
      height={WORLD_H}
      viewBox="0 0 1000 1300"
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <Defs>
        <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={sky.top} />
          <Stop offset="1" stopColor={sky.bot} />
        </LinearGradient>
        <LinearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#7BCB78" />
          <Stop offset="1" stopColor="#4FA55A" />
        </LinearGradient>
      </Defs>

      <Rect x={0} y={0} width={1000} height={380} fill="url(#sky)" />
      {night &&
        stars.map(([x, y], i) => (
          <Circle key={i} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.9} />
        ))}
      <Circle cx={bx} cy={by} r={74} fill={body} opacity={0.22} />
      <Circle cx={bx} cy={by} r={44} fill={body} />

      <Path
        d="M0 370 L0 290 L120 205 L220 265 L330 170 L460 275 L580 190 L700 265 L820 180 L920 245 L1000 215 L1000 370 Z"
        fill="#8FA6C9"
      />
      <Polygon points="330,170 306,204 322,197 336,209 350,197 362,204" fill="#FFFFFF" opacity={0.9} />
      <Polygon points="580,190 558,221 572,214 585,225 598,213 608,220" fill="#FFFFFF" opacity={0.9} />
      <Polygon points="820,180 798,212 812,205 826,217 840,205 850,212" fill="#FFFFFF" opacity={0.9} />
      <Path
        d="M0 375 L0 325 Q120 275 250 315 T500 305 T760 312 T1000 300 L1000 375 Z"
        fill="#5E9B7A"
      />
      {treeline.map(([x, y, r], i) => (
        <Circle key={i} cx={x} cy={y} r={r} fill="#3E8A55" />
      ))}

      <Rect x={0} y={340} width={1000} height={960} fill="url(#grass)" />
      {patches.map(([x, y, rx, ry], i) => (
        <Ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#6CC070" opacity={0.7} />
      ))}
      {flowers.map(([x, y, c], i) => (
        <Circle key={i} cx={x} cy={y} r={7} fill={c} />
      ))}

      <Path d="M445 1160 L555 1160 L590 1300 L410 1300 Z" fill="#E2C79B" />
      <Ellipse cx={500} cy={1215} rx={22} ry={9} fill="#D4B484" />
      <Ellipse cx={505} cy={1268} rx={26} ry={10} fill="#D4B484" />

      <Rect x={L} y={T} width={R - L} height={B - T} rx={26} fill="#8A5A35" />
      <Rect x={L + 16} y={T + 16} width={R - L - 32} height={B - T - 32} rx={18} fill="#A9744A" />
      {stripes.map((y) => (
        <Rect key={y} x={L + 30} y={y} width={R - L - 60} height={4} rx={2} fill="#9A6741" opacity={0.6} />
      ))}

      <Rect x={L - 6} y={T - 32} width={R - L + 12} height={9} rx={3} fill={RAIL} />
      <Rect x={L - 6} y={T - 10} width={R - L + 12} height={9} rx={3} fill={RAIL} />
      {backPosts.map((x) => (
        <Rect key={x} x={x - 7} y={T - 50} width={14} height={72} rx={4} fill={WOOD} />
      ))}
      {backPosts.map((x) => (
        <Rect key={"c" + x} x={x - 9} y={T - 54} width={18} height={9} rx={3} fill={CAP} />
      ))}
      <Rect x={L - 5} y={T} width={9} height={B - T} rx={3} fill={RAIL} />
      <Rect x={R - 4} y={T} width={9} height={B - T} rx={3} fill={RAIL} />
      {sidePosts.map((y) => (
        <Rect key={"l" + y} x={L - 10} y={y} width={20} height={14} rx={4} fill={WOOD} />
      ))}
      {sidePosts.map((y) => (
        <Rect key={"r" + y} x={R - 10} y={y} width={20} height={14} rx={4} fill={WOOD} />
      ))}
    </Svg>
  )
})


const FrontFence = memo(function FrontFence({
  fence,
  level
}: {
  fence: FenceStyle
  level: number
}) {
  const { wood: WOOD, rail: RAIL, cap: CAP } = FENCES[fence]
  const { L, R } = layoutFor(level)

  const nL = Math.max(1, Math.round((370 - L) / 65))
  const left = Array.from({ length: nL + 1 }).map(
    (_, i) => L + (i * (370 - L)) / nL
  )
  const nR = Math.max(1, Math.round((R - 630) / 65))
  const right = Array.from({ length: nR + 1 }).map(
    (_, i) => 630 + (i * (R - 630)) / nR
  )

  return (
    <Svg
      pointerEvents="none"
      width={WORLD_W}
      height={150}
      viewBox="0 1070 1000 150"
      style={{ position: "absolute", left: 0, top: 1070, zIndex: 5000 }}
    >
      <Rect x={L - 6} y={1118} width={448 - (L - 6)} height={9} rx={3} fill={RAIL} />
      <Rect x={L - 6} y={1142} width={448 - (L - 6)} height={9} rx={3} fill={RAIL} />
      <Rect x={552} y={1118} width={R + 6 - 552} height={9} rx={3} fill={RAIL} />
      <Rect x={552} y={1142} width={R + 6 - 552} height={9} rx={3} fill={RAIL} />
      {[...left, ...right].map((x) => (
        <Rect key={x} x={x - 7} y={1100} width={14} height={74} rx={4} fill={WOOD} />
      ))}
      {[...left, ...right].map((x) => (
        <Rect key={"c" + x} x={x - 9} y={1096} width={18} height={9} rx={3} fill={CAP} />
      ))}
      <Rect x={432} y={1082} width={18} height={96} rx={5} fill="#8A5A35" />
      <Rect x={550} y={1082} width={18} height={96} rx={5} fill="#8A5A35" />
      <Rect x={428} y={1076} width={26} height={10} rx={4} fill={CAP} />
      <Rect x={546} y={1076} width={26} height={10} rx={4} fill={CAP} />
    </Svg>
  )
})

function Cloud({
  x0,
  y,
  s,
  dur,
  night
}: {
  x0: number
  y: number
  s: number
  dur: number
  night: boolean
}) {
  const x = useSharedValue(x0)
  useEffect(() => {
    x.value = withRepeat(
      withSequence(
        withTiming(1100, { duration: dur, easing: Easing.linear }),
        withTiming(-260 * s, { duration: 0 })
      ),
      -1,
      false
    )
  }, [])
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }))
  const o = night ? 0.25 : 0.92
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: "absolute", left: 0, top: y, zIndex: 1 }, style]}
    >
      <Svg width={220 * s} height={90 * s} viewBox="0 0 220 90">
        <Ellipse cx={60} cy={60} rx={50} ry={26} fill="#FFFFFF" opacity={o} />
        <Ellipse cx={110} cy={40} rx={58} ry={34} fill="#FFFFFF" opacity={o} />
        <Ellipse cx={160} cy={58} rx={50} ry={26} fill="#FFFFFF" opacity={o} />
        <Ellipse cx={110} cy={68} rx={90} ry={20} fill="#FFFFFF" opacity={o} />
      </Svg>
    </Animated.View>
  )
}

function Butterfly({
  x,
  y,
  color,
  delay
}: {
  x: number
  y: number
  color: string
  delay: number
}) {
  const px = useSharedValue(0)
  const py = useSharedValue(0)
  const flap = useSharedValue(1)
  useEffect(() => {
    px.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(110, { duration: 3600 }),
          withTiming(-50, { duration: 4200 }),
          withTiming(0, { duration: 3000 })
        ),
        -1,
        true
      )
    )
    py.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-70, { duration: 3000 }),
          withTiming(60, { duration: 3800 }),
          withTiming(0, { duration: 3400 })
        ),
        -1,
        true
      )
    )
    flap.value = withRepeat(
      withSequence(
        withTiming(0.25, { duration: 140 }),
        withTiming(1, { duration: 140 })
      ),
      -1,
      false
    )
  }, [])
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: px.value },
      { translateY: py.value },
      { scaleX: flap.value }
    ]
  }))
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: "absolute", left: x, top: y, zIndex: 100000 }, style]}
    >
      <Svg width={28} height={20} viewBox="0 0 22 16">
        <Path d="M11 8 C4 0 0 4 3 9 C5 13 9 11 11 8Z" fill={color} />
        <Path d="M11 8 C18 0 22 4 19 9 C17 13 13 11 11 8Z" fill={color} />
      </Svg>
    </Animated.View>
  )
}

type SwayProps = {
  tree: TreeData
  index: number
  selected: boolean
  dragIndex: SharedValue<number>
  dragDX: SharedValue<number>
  dragDY: SharedValue<number>
}

function SwayTree({
  tree,
  index,
  selected,
  dragIndex,
  dragDX,
  dragDY
}: SwayProps) {
  const rot = useSharedValue(0)
  const alive = tree.status === "grown"

  useEffect(() => {
    
    if (!alive || isDecor(tree.type)) return
    const seed = tree.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0)
    const dur = 1800 + (seed % 1000)
    const ease = Easing.inOut(Easing.sin)
    rot.value = withDelay(
      seed % 1500,
      withRepeat(
        withSequence(
          withTiming(2.2, { duration: dur, easing: ease }),
          withTiming(-2.2, { duration: dur, easing: ease })
        ),
        -1,
        true
      )
    )
  }, [alive, tree.id])

  const size = treeSize(tree)
  const height = size * 1.25
  const cx = tree.x! * WORLD_W
  const cy = tree.y! * WORLD_H
  const z = Math.round(cy)

  const swayStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rot.value}deg` }],
    transformOrigin: "50% 100%"
  }))

  const dragStyle = useAnimatedStyle(() => {
    if (dragIndex.value !== index) {
      return {
        transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 1 }],
        opacity: 1,
        zIndex: z
      }
    }
    return {
      transform: [
        { translateX: dragDX.value },
        { translateY: dragDY.value },
        { scale: 1.1 }
      ],
      opacity: 0.9,
      zIndex: 99999
    }
  })

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          left: cx - size / 2,
          top: cy - height * 0.94,
          width: size,
          height
        },
        dragStyle
      ]}
    >
      {selected && (
        <View
          style={{
            position: "absolute",
            left: size * 0.05,
            top: height * 0.84,
            width: size * 0.9,
            height: height * 0.2,
            borderRadius: 999,
            borderWidth: 3,
            borderColor: alive ? "#10B981" : "#F43F5E"
          }}
        />
      )}
      <Animated.View style={swayStyle}>
        <TreeSprite kind={treeKind(tree)} size={size} />
      </Animated.View>
    </Animated.View>
  )
}

// ---------- Garden  ----------
type Props = {
  width: number
  height: number
  trees: TreeData[]
  selectedId: string | null
  fence: FenceStyle
  level: number
  onTapTree: (t: TreeData) => void
  onMoveTree: (t: TreeData, x: number, y: number) => void
  onTapGround: (x: number, y: number) => void
}

export default function GardenWorld({
  width,
  height,
  trees,
  selectedId,
  fence,
  level,
  onTapTree,
  onMoveTree,
  onTapGround
}: Props) {
  const minScale = Math.max(width / WORLD_W, height / WORLD_H)
  const maxScale = minScale * 3
  const startScale = minScale * 1.3

  const scale = useSharedValue(startScale)
  const tx = useSharedValue((width - WORLD_W * startScale) / 2)
  const ty = useSharedValue(0)
  const sScale = useSharedValue(startScale)
  const sTx = useSharedValue(0)
  const sTy = useSharedValue(0)

  const dragIndex = useSharedValue(-1)
  const dragDX = useSharedValue(0)
  const dragDY = useSharedValue(0)
  const dragging = useRef<number>(-1)
  const panStart = useRef({ x: 0, y: 0 })

  const [hour, setHour] = useState(hourNow())
  useEffect(() => {
    const t = setInterval(() => setHour(hourNow()), 60000)
    return () => clearInterval(t)
  }, [])
  const tint = tintFor(Math.floor(hour))
  const day = hour >= 6 && hour < 18
  const night = hour < 5.5 || hour >= 19.5

  const hitTree = (wx: number, wy: number) => {
    let hit = -1
    trees.forEach((t, i) => {
      const w = treeSize(t)
      const h = w * 1.25
      const cx = t.x! * WORLD_W
      const cy = t.y! * WORLD_H
      const inside =
        wx >= cx - w / 2 - 10 &&
        wx <= cx + w / 2 + 10 &&
        wy >= cy - h * 0.94 - 10 &&
        wy <= cy + h * 0.06 + 10
      if (inside && (hit < 0 || t.y! > trees[hit].y!)) hit = i
    })
    return hit
  }

  const toWorld = (x: number, y: number) => ({
    wx: (x - tx.value) / scale.value,
    wy: (y - ty.value) / scale.value
  })

  const drag = Gesture.Pan()
    .activateAfterLongPress(350)
    .runOnJS(true)
    .onStart((e) => {
      const { wx, wy } = toWorld(e.x, e.y)
      const i = hitTree(wx, wy)
      dragging.current = i
      if (i >= 0) {
        dragDX.value = 0
        dragDY.value = 0
        dragIndex.value = i
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
      } else {
        panStart.current = { x: tx.value, y: ty.value }
      }
    })
    .onUpdate((e) => {
      if (dragging.current >= 0) {
        dragDX.value = e.translationX / scale.value
        dragDY.value = e.translationY / scale.value
      } else {
        tx.value = clamp(
          panStart.current.x + e.translationX,
          width - WORLD_W * scale.value,
          0
        )
        ty.value = clamp(
          panStart.current.y + e.translationY,
          height - WORLD_H * scale.value,
          0
        )
      }
    })
    .onEnd((e) => {
      const i = dragging.current
      if (i >= 0 && trees[i]) {
        const t = trees[i]
        const p = clampPos(
          (t.x! * WORLD_W + e.translationX / scale.value) / WORLD_W,
          (t.y! * WORLD_H + e.translationY / scale.value) / WORLD_H,
          level
        )
        onMoveTree(t, p.x, p.y)
      }
    })
    .onFinalize(() => {
      dragging.current = -1
      setTimeout(() => {
        dragIndex.value = -1
      }, 80)
    })

  const pan = Gesture.Pan()
    .minDistance(8)
    .onStart(() => {
      sTx.value = tx.value
      sTy.value = ty.value
    })
    .onUpdate((e) => {
      tx.value = clamp(sTx.value + e.translationX, width - WORLD_W * scale.value, 0)
      ty.value = clamp(sTy.value + e.translationY, height - WORLD_H * scale.value, 0)
    })

  const pinch = Gesture.Pinch()
    .onStart(() => {
      sScale.value = scale.value
      sTx.value = tx.value
      sTy.value = ty.value
    })
    .onUpdate((e) => {
      const s = clamp(sScale.value * e.scale, minScale, maxScale)
      const cx = (width / 2 - sTx.value) / sScale.value
      const cy = (height / 2 - sTy.value) / sScale.value
      scale.value = s
      tx.value = clamp(width / 2 - cx * s, width - WORLD_W * s, 0)
      ty.value = clamp(height / 2 - cy * s, height - WORLD_H * s, 0)
    })

  const tap = Gesture.Tap()
    .maxDistance(10)
    .runOnJS(true)
    .onEnd((e, success) => {
      if (!success) return
      const { wx, wy } = toWorld(e.x, e.y)
      const i = hitTree(wx, wy)
      if (i >= 0) onTapTree(trees[i])
      else onTapGround(wx / WORLD_W, wy / WORLD_H)
    })

  const gesture = Gesture.Race(
    tap,
    Gesture.Exclusive(drag, Gesture.Simultaneous(pan, pinch))
  )

  const worldStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: tx.value },
      { translateY: ty.value },
      { scale: scale.value }
    ],
    transformOrigin: "0% 0%"
  }))

  return (
    <GestureDetector gesture={gesture}>
      <View style={{ width, height, overflow: "hidden" }}>
        <Animated.View
          style={[
            {
              position: "absolute",
              left: 0,
              top: 0,
              width: WORLD_W,
              height: WORLD_H
            },
            worldStyle
          ]}
        >
          <Background
            hour={Math.round(hour * 4) / 4}
            fence={fence}
            level={level}
          />
          <Cloud x0={100} y={70} s={1.1} dur={90000} night={night} />
          <Cloud x0={600} y={160} s={0.8} dur={70000} night={night} />
          <Cloud x0={300} y={230} s={1} dur={110000} night={night} />
          <Cloud x0={800} y={30} s={0.7} dur={80000} night={night} />
          {trees.map((t, i) => (
            <SwayTree
              key={t.id}
              tree={t}
              index={i}
              selected={selectedId === t.id}
              dragIndex={dragIndex}
              dragDX={dragDX}
              dragDY={dragDY}
            />
          ))}
          <FrontFence fence={fence} level={level} />
          {day && (
            <>
              <Butterfly x={200} y={600} color="#FF8FB1" delay={0} />
              <Butterfly x={720} y={700} color="#FFD166" delay={900} />
              <Butterfly x={420} y={980} color="#FFFFFF" delay={1800} />
              <Butterfly x={800} y={1000} color="#C4A8FF" delay={600} />
            </>
          )}
        </Animated.View>
        {tint && (
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              right: 0,
              bottom: 0,
              backgroundColor: tint.c,
              opacity: tint.o
            }}
          />
        )}
      </View>
    </GestureDetector>
  )
}
import Decor from "@/components/Decor"
import ShopIcon from "@/components/ShopIcon"
import { GARDEN_LEVELS, levelOf } from "@/constants/garden"
import { DECOR, DecorKind, FENCES, FenceStyle } from "@/constants/shop"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { buyDecor, chooseFence, upgradeGarden } from "@/service/shop.service"
import * as Haptics from "expo-haptics"
import { useRouter } from "expo-router"
import { useState } from "react"
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Svg, { Rect } from "react-native-svg"

type Tab = "decor" | "fences" | "land"

const FencePreview = ({ style }: { style: FenceStyle }) => {
  const f = FENCES[style]
  return (
    <Svg width={84} height={44} viewBox="0 0 80 40">
      <Rect x={0} y={12} width={80} height={5} rx={2} fill={f.rail} />
      <Rect x={0} y={25} width={80} height={5} rx={2} fill={f.rail} />
      {[8, 28, 48, 68].map((x) => (
        <Rect key={x} x={x} y={4} width={8} height={34} rx={2} fill={f.wood} />
      ))}
      {[8, 28, 48, 68].map((x) => (
        <Rect key={"c" + x} x={x - 1} y={2} width={10} height={4} rx={2} fill={f.cap} />
      ))}
    </Svg>
  )
}

const LandPreview = ({ half, top }: { half: number; top: number }) => {
  const w = ((half * 2) / 780) * 64
  const h = ((1160 - top) / 640) * 44
  return (
    <View
      className="items-center justify-end"
      style={{ width: 72, height: 52 }}
    >
      <View
        style={{
          width: w,
          height: h,
          borderRadius: 6,
          backgroundColor: "#A9744A",
          borderWidth: 3,
          borderColor: "#8A5A35"
        }}
      />
    </View>
  )
}

export default function Shop() {
  const { user } = useAuth()
  const { profile } = useGame()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const [tab, setTab] = useState<Tab>("decor")
  const [busy, setBusy] = useState<string | null>(null)

  const coins = profile?.coins ?? 0
  const owned = profile?.fences ?? ["wood"]
  const current = profile?.fenceStyle ?? "wood"
  const gardenLevel = levelOf(profile?.gardenLevel)

  const fail = (e: any) => {
    if (e?.message === "not-enough-coins") {
      Alert.alert("Not enough coins", "Finish more focus sessions to earn coins.")
    } else if (e?.message === "level-too-low") {
      Alert.alert("Garden too small", "Expand your garden in the Land tab to unlock this.")
    } else {
      Alert.alert("Error", "Couldn't complete the purchase. Try again.")
    }
  }

  const handleDecor = async (kind: DecorKind) => {
    if (!user || busy) return
    setBusy(kind)
    try {
      await buyDecor(user.uid, kind)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      Alert.alert("Bought!", `${DECOR[kind].name} is waiting in your garden tray.`, [
        { text: "Later", style: "cancel" },
        { text: "Go to garden", onPress: () => router.push("/garden" as any) }
      ])
    } catch (e) {
      fail(e)
    } finally {
      setBusy(null)
    }
  }

  const handleFence = async (style: FenceStyle) => {
    if (!user || busy) return
    setBusy(style)
    try {
      await chooseFence(user.uid, style)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    } catch (e) {
      fail(e)
    } finally {
      setBusy(null)
    }
  }

  const handleLand = async () => {
    if (!user || busy) return
    setBusy("land")
    try {
      await upgradeGarden(user.uid)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      Alert.alert("Garden expanded!", "You have more room, and new fences are unlocked.", [
        { text: "Later", style: "cancel" },
        { text: "See it", onPress: () => router.push("/garden" as any) }
      ])
    } catch (e) {
      fail(e)
    } finally {
      setBusy(null)
    }
  }

  return (
    <View className="flex-1">
      <View
        className="flex-row items-center justify-between px-5 pb-2"
        style={{ paddingTop: insets.top + 12 }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="h-11 justify-center"
        >
          <Text className="font-bold text-primary">← Back</Text>
        </TouchableOpacity>
        <View className="h-10 flex-row items-center rounded-full border border-line/40 bg-card/60 px-4">
          <Text className="font-bold text-gold">{coins} coins</Text>
        </View>
      </View>

      <View className="flex-row items-center px-5">
        <ShopIcon size={44} />
        <View className="ml-3">
          <Text className="text-3xl font-bold text-ink">Garden shop</Text>
          <Text className="text-muted">Make your garden yours.</Text>
        </View>
      </View>

      <View className="mx-5 my-4 flex-row rounded-2xl border border-line/40 bg-card/60 p-1">
        {(
          [
            ["decor", "Decor"],
            ["fences", "Fences"],
            ["land", "Land"]
          ] as [Tab, string][]
        ).map(([k, label]) => (
          <TouchableOpacity
            key={k}
            onPress={() => setTab(k)}
            className={`h-11 flex-1 items-center justify-center rounded-xl ${
              tab === k ? "bg-primary" : ""
            }`}
          >
            <Text className={tab === k ? "font-bold text-white" : "font-bold text-ink"}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        {tab === "decor" && (
          <View className="flex-row flex-wrap justify-between">
            {(Object.keys(DECOR) as DecorKind[]).map((k) => {
              const d = DECOR[k]
              const affordable = coins >= d.price
              return (
                <View
                  key={k}
                  className="mb-3 w-[48%] items-center rounded-2xl border border-line/40 bg-card/60 p-4"
                >
                  <Decor kind={k} size={72} />
                  <Text className="mt-2 font-bold text-ink">{d.name}</Text>
                  <Text className="mb-3 text-center text-muted">{d.desc}</Text>
                  <TouchableOpacity
                    disabled={busy !== null || !affordable}
                    onPress={() => handleDecor(k)}
                    className={`h-11 w-full items-center justify-center rounded-xl ${
                      affordable ? "bg-primary" : "bg-line/30"
                    }`}
                  >
                    <Text
                      className={affordable ? "font-bold text-white" : "font-bold text-muted"}
                    >
                      {affordable ? `Buy · ${d.price}` : `Need ${d.price - coins} more`}
                    </Text>
                  </TouchableOpacity>
                </View>
              )
            })}
          </View>
        )}

        {tab === "fences" &&
          (Object.keys(FENCES) as FenceStyle[]).map((s) => {
            const f = FENCES[s]
            const has = owned.includes(s)
            const inUse = current === s
            const locked = !has && gardenLevel < f.minLevel
            const affordable = coins >= f.price
            const canBuy = !has && !locked && affordable
            const needName = GARDEN_LEVELS[f.minLevel - 1].name

            return (
              <View
                key={s}
                className="mb-3 flex-row items-center rounded-2xl border border-line/40 bg-card/60 p-4"
              >
                <View style={{ opacity: locked ? 0.45 : 1 }}>
                  <FencePreview style={s} />
                </View>
                <View className="ml-4 flex-1">
                  <Text className="font-bold text-ink">{f.name}</Text>
                  <Text className={locked ? "text-boss" : "text-muted"}>
                    {has
                      ? "Owned"
                      : locked
                        ? `Needs ${needName}`
                        : `${f.price} coins`}
                  </Text>
                </View>
                <TouchableOpacity
                  disabled={inUse || busy !== null || locked || (!has && !affordable)}
                  onPress={() => handleFence(s)}
                  className={`h-11 min-w-[84px] items-center justify-center rounded-xl px-4 ${
                    inUse
                      ? "border border-line/40"
                      : has || canBuy
                        ? "bg-primary"
                        : "bg-line/30"
                  }`}
                >
                  <Text
                    className={
                      has && !inUse
                        ? "font-bold text-white"
                        : canBuy
                          ? "font-bold text-white"
                          : "font-bold text-muted"
                    }
                  >
                    {inUse
                      ? "In use"
                      : has
                        ? "Use"
                        : locked
                          ? "Locked"
                          : affordable
                            ? "Buy"
                            : `Need ${f.price - coins}`}
                  </Text>
                </TouchableOpacity>
              </View>
            )
          })}

        {tab === "land" &&
          GARDEN_LEVELS.map((g) => {
            const done = g.level <= gardenLevel
            const isNext = g.level === gardenLevel + 1
            const affordable = coins >= g.price
            return (
              <View
                key={g.level}
                className="mb-3 flex-row items-center rounded-2xl border border-line/40 bg-card/60 p-4"
              >
                <LandPreview half={g.half} top={g.top} />
                <View className="ml-4 flex-1">
                  <Text className="font-bold text-ink">{g.name}</Text>
                  <Text className="text-muted">
                    {g.level === gardenLevel
                      ? "Your garden"
                      : done
                        ? "Unlocked"
                        : `${g.price} coins`}
                  </Text>
                </View>
                {!done && (
                  <TouchableOpacity
                    disabled={!isNext || busy !== null || !affordable}
                    onPress={handleLand}
                    className={`h-11 min-w-[96px] items-center justify-center rounded-xl px-4 ${
                      isNext && affordable ? "bg-primary" : "bg-line/30"
                    }`}
                  >
                    <Text
                      className={
                        isNext && affordable
                          ? "font-bold text-white"
                          : "font-bold text-muted"
                      }
                    >
                      {!isNext
                        ? "Locked"
                        : affordable
                          ? "Expand"
                          : `Need ${g.price - coins}`}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )
          })}
      </ScrollView>
    </View>
  )
}
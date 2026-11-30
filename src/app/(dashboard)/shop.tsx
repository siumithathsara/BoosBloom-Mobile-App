import { useState } from "react"
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useRouter } from "expo-router"
import * as Haptics from "expo-haptics"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { buyDecor, chooseFence } from "@/service/shop.service"
import { DECOR, DecorKind, FENCES, FenceStyle } from "@/constants/shop"
import Decor from "@/components/Decor"

export default function Shop() {
  const { user } = useAuth()
  const { profile } = useGame()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const [busy, setBusy] = useState<string | null>(null)

  const coins = profile?.coins ?? 0
  const owned = profile?.fences ?? ["wood"]
  const current = profile?.fenceStyle ?? "wood"

  const fail = (e: any) =>
    e?.message === "not-enough-coins"
      ? Alert.alert("Not enough coins", "Finish more focus sessions to earn coins.")
      : Alert.alert("Error", "Couldn't complete the purchase. Try again.")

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

  return (
    <View className="flex-1 bg-bg">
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
        <View className="h-10 flex-row items-center rounded-full border border-line bg-card px-4">
          <Text className="font-bold text-gold">{coins} coins</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Text className="text-3xl font-bold text-ink">Shop</Text>
        <Text className="mb-5 text-muted">
          Spend coins to make your garden yours.
        </Text>

        <Text className="mb-2 text-lg font-bold text-ink">Fences</Text>
        {(Object.keys(FENCES) as FenceStyle[]).map((s) => {
          const f = FENCES[s]
          const has = owned.includes(s)
          const inUse = current === s
          const affordable = coins >= f.price
          return (
            <View
              key={s}
              className="mb-3 flex-row items-center rounded-2xl border border-line bg-card p-4"
            >
              <View className="mr-4 w-14 gap-1">
                <View style={{ height: 6, borderRadius: 3, backgroundColor: f.cap }} />
                <View style={{ height: 6, borderRadius: 3, backgroundColor: f.rail }} />
                <View style={{ height: 6, borderRadius: 3, backgroundColor: f.wood }} />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-ink">{f.name}</Text>
                <Text className="text-muted">
                  {has ? "Owned" : `${f.price} coins`}
                </Text>
              </View>
              <TouchableOpacity
                disabled={inUse || busy !== null || (!has && !affordable)}
                onPress={() => handleFence(s)}
                className={`h-11 min-w-[84px] items-center justify-center rounded-xl px-4 ${
                  inUse
                    ? "border border-line"
                    : !has && !affordable
                      ? "bg-line"
                      : "bg-primary"
                }`}
              >
                <Text
                  className={
                    inUse || (!has && !affordable)
                      ? "font-bold text-muted"
                      : "font-bold text-white"
                  }
                >
                  {inUse ? "In use" : has ? "Use" : "Buy"}
                </Text>
              </TouchableOpacity>
            </View>
          )
        })}

        <Text className="mb-2 mt-4 text-lg font-bold text-ink">Decorations</Text>
        <View className="flex-row flex-wrap justify-between">
          {(Object.keys(DECOR) as DecorKind[]).map((k) => {
            const d = DECOR[k]
            const affordable = coins >= d.price
            return (
              <View
                key={k}
                className="mb-3 w-[48%] items-center rounded-2xl border border-line bg-card p-4"
              >
                <Decor kind={k} size={72} />
                <Text className="mt-2 font-bold text-ink">{d.name}</Text>
                <Text className="mb-3 text-center text-muted">{d.desc}</Text>
                <TouchableOpacity
                  disabled={busy !== null || !affordable}
                  onPress={() => handleDecor(k)}
                  className={`h-11 w-full items-center justify-center rounded-xl ${
                    affordable ? "bg-primary" : "bg-line"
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
      </ScrollView>
    </View>
  )
}
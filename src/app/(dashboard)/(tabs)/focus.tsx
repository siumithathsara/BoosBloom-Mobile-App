import ScreenHeader from "@/components/ScreenHeader"
import Tree, { TreeKind } from "@/components/Tree"
import {
  LEAVE_GRACE_SECONDS,
  isDemoMode,
  secondsPerMinute
} from "@/constants/config"
import { useAuth } from "@/hooks/useAuth"
import { getBosses } from "@/service/boss.service"
import {
  FocusResult,
  completeQuest,
  failSession
} from "@/service/game.service"
import { cancelBossReminders } from "@/service/notify.service"
import { getOpenQuests } from "@/service/quest.service"
import { Quest } from "@/types"
import { formatMinutes, questXp } from "@/utils/xp"
import * as Haptics from "expo-haptics"
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake"
import { useFocusEffect, useRouter } from "expo-router"
import { useCallback, useEffect, useRef, useState } from "react"
import {
  ActivityIndicator,
  Alert,
  AppState,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native"

type Item = Quest & { bossTitle: string }
type Phase = "idle" | "running" | "done" | "failed"

const clock = (ms: number) => {
  const s = Math.ceil(Math.max(ms, 0) / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

const stageFor = (p: number): TreeKind => {
  if (p < 0.2) return "seed"
  if (p < 0.45) return "sprout"
  if (p < 0.75) return "small"
  return "big"
}

export default function Focus() {
  const { user } = useAuth()
  const router = useRouter()

  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [phase, setPhase] = useState<Phase>("idle")
  const [endAt, setEndAt] = useState(0)
  const [now, setNow] = useState(Date.now())
  const [spm, setSpm] = useState(60)
  const [selected, setSelected] = useState<Item | null>(null)
  const [result, setResult] = useState<FocusResult | null>(null)

  const phaseRef = useRef<Phase>("idle")
  const selRef = useRef<Item | null>(null)
  const uidRef = useRef<string | undefined>(undefined)
  const leftAt = useRef<number | null>(null)
  const finishing = useRef(false)
  phaseRef.current = phase
  uidRef.current = user?.uid

  const load = useCallback(async () => {
    if (!user) return
    try {
      const [bosses, quests] = await Promise.all([
        getBosses(user.uid),
        getOpenQuests(user.uid)
      ])
      const active = new Map(
        bosses.filter((b) => b.status === "active").map((b) => [b.id, b.title])
      )
      setItems(
        quests
          .filter((q) => active.has(q.bossId))
          .map((q) => ({ ...q, bossTitle: active.get(q.bossId)! }))
          .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      )
    } catch {
      Alert.alert("Error", "Couldn't load your quests.")
    } finally {
      setLoading(false)
    }
  }, [user])

  useFocusEffect(
    useCallback(() => {
      if (phaseRef.current === "idle") load()
    }, [load])
  )

  const start = (item: Item) => {
    selRef.current = item
    setSelected(item)
    finishing.current = false
    leftAt.current = null
    const t = Date.now()
    setNow(t)
    const s = secondsPerMinute()
    setSpm(s)
    setEndAt(t + item.minutes * s * 1000)
    setPhase("running")
    activateKeepAwakeAsync("focus")
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
  }

  const fail = async () => {
    if (finishing.current || !selRef.current || !uidRef.current) return
    finishing.current = true
    deactivateKeepAwake("focus")
    setPhase("failed")
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
    try {
      await failSession(uidRef.current, selRef.current)
    } catch { }
  }

  const finish = async () => {
    if (finishing.current || !selRef.current || !uidRef.current) return
    finishing.current = true
    deactivateKeepAwake("focus")
    try {
      const r = await completeQuest(uidRef.current, selRef.current)
      setResult(r)
      if (r.defeated && selRef.current) cancelBossReminders(selRef.current.bossId)
      setPhase("done")
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    } catch {
      Alert.alert("Error", "Couldn't save your reward. Please try again.")
      setPhase("idle")
      load()
    }
  }

  useEffect(() => {
    if (phase !== "running") return
    const t = setInterval(() => {
      const n = Date.now()
      setNow(n)
      if (n >= endAt) finish()
    }, 500)
    return () => clearInterval(t)
  }, [phase, endAt])

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (phaseRef.current !== "running") return
      if (state !== "active") {
        if (leftAt.current === null) leftAt.current = Date.now()
      } else {
        const left = leftAt.current
        leftAt.current = null
        if (left && Date.now() - left > LEAVE_GRACE_SECONDS * 1000) fail()
      }
    })
    return () => sub.remove()
  }, [])

  const giveUp = () =>
    Alert.alert("Give up?", "Your tree will wither and you get no reward.", [
      { text: "Keep going", style: "cancel" },
      { text: "Give up", style: "destructive", onPress: fail }
    ])

  const reset = () => {
    setPhase("idle")
    setResult(null)
    setSelected(null)
    load()
  }

  const total = selected ? selected.minutes * spm * 1000 : 1
  const remaining = Math.max(endAt - now, 0)
  const progress = Math.min(1 - remaining / total, 1)

  return (
    <View className="flex-1">
      <ScreenHeader
        title="Focus"
        subtitle={
          isDemoMode()
            ? "Demo mode: 1 minute = 1 second"
            : "Stay focused. Grow your tree."
        }
      />

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {phase === "idle" &&
          (loading ? (
            <ActivityIndicator className="mt-10" size="large" color="#10B981" />
          ) : items.length === 0 ? (
            <View className="items-center pt-10">
              <Text className="mb-4 text-center text-muted">
                No open quests. Create a boss and add quests to it first.
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/boss" as any)}
                className="h-11 justify-center rounded-xl border border-line/40 px-6"
              >
                <Text className="font-bold text-ink">Go to Bosses</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text className="mb-3 text-muted">Pick a quest to start:</Text>
              {items.map((q) => (
                <View
                  key={q.id}
                  className="mb-3 rounded-2xl border border-line/40 bg-card/60 p-4"
                >
                  <Text className="text-base font-bold text-ink">{q.title}</Text>
                  <Text className="text-muted">
                    {q.bossTitle} · {formatMinutes(q.minutes)} · +
                    {questXp(q.minutes)} XP
                  </Text>
                  <TouchableOpacity
                    onPress={() => start(q)}
                    className="mt-3 items-center rounded-xl bg-primary py-3"
                  >
                    <Text className="font-bold text-white">Start focus</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </>
          ))}

        {phase === "running" && selected && (
          <View className="items-center pt-4">
            <Tree kind={stageFor(progress)} size={160} />
            <Text className="mt-4 text-center text-xl font-bold text-ink">
              {selected.title}
            </Text>
            <Text className="text-muted">{selected.bossTitle}</Text>
            <Text className="my-4 text-6xl font-bold text-ink">
              {clock(remaining)}
            </Text>
            <View className="h-2 w-full overflow-hidden rounded-full bg-line/30">
              <View
                className="h-2 rounded-full bg-primary"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </View>
            <Text className="mt-4 text-center text-muted">
              Stay in the app. Leaving for more than {LEAVE_GRACE_SECONDS}{" "}
              seconds withers your tree.
            </Text>
            <TouchableOpacity
              onPress={giveUp}
              className="mt-6 h-11 justify-center rounded-xl border border-boss px-8"
            >
              <Text className="font-bold text-boss">Give up</Text>
            </TouchableOpacity>
          </View>
        )}

        {phase === "done" && result && (
          <View className="items-center pt-4">
            <Tree
              kind={result.treeType === "round" ? "big" : result.treeType}
              size={160}
            />
            <Text className="mt-4 text-3xl font-bold text-primary">
              Quest complete!
            </Text>
            <View className="mt-4 w-full rounded-2xl border border-line/40 bg-card/60 p-4">
              <Text className="text-lg font-bold text-xp">+{result.xp} XP</Text>
              <Text className="text-lg font-bold text-gold">
                +{result.coins} coins
              </Text>
              <Text className="mt-2 text-ink">
                {result.defeated
                  ? `${result.bossTitle} is defeated! Bonus reward earned.`
                  : `${result.bossTitle}: ${formatMinutes(result.bossHp)} of study left`}
              </Text>
              {result.leveledUp && (
                <Text className="mt-2 font-bold text-primary">
                  Level up! You are now level {result.level}.
                </Text>
              )}
              <Text className="mt-2 text-muted">A new tree joined your garden.</Text>
            </View>
            <TouchableOpacity
              onPress={reset}
              className="mt-6 w-full items-center rounded-xl bg-primary py-4"
            >
              <Text className="font-bold text-white">Continue</Text>
            </TouchableOpacity>
          </View>
        )}

        {phase === "failed" && (
          <View className="items-center pt-4">
            <Tree kind="wilt" size={160} />
            <Text className="mt-4 text-3xl font-bold text-boss">
              Your tree withered
            </Text>
            <Text className="mt-2 text-center text-muted">
              You left the app or gave up. No reward this time. Try again!
            </Text>
            <TouchableOpacity
              onPress={reset}
              className="mt-6 w-full items-center rounded-xl bg-primary py-4"
            >
              <Text className="font-bold text-white">Try again</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  )
}
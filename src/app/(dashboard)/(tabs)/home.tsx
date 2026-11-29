import { useCallback, useState } from "react"
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native"
import { useFocusEffect, useRouter } from "expo-router"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { getBosses } from "@/service/boss.service"
import { getOpenQuests } from "@/service/quest.service"
import { Boss, Quest } from "@/types"
import {
  currentStreak,
  dailyTarget,
  daysLeft,
  formatMinutes,
  levelTitle,
  questXp,
  xpForNextLevel
} from "@/utils/xp"
import ScreenHeader from "@/components/ScreenHeader"

const Stat = ({
  label,
  value,
  color
}: {
  label: string
  value: string
  color: string
}) => (
  <View className="mb-3 w-[48%] rounded-2xl border border-line bg-card p-4">
    <Text className="text-muted">{label}</Text>
    <Text className={`mt-1 text-2xl font-bold ${color}`}>{value}</Text>
  </View>
)

export default function Home() {
  const { user } = useAuth()
  const { profile, loading: profileLoading, error: profileError } = useGame()
  const router = useRouter()

  const [bosses, setBosses] = useState<Boss[]>([])
  const [quests, setQuests] = useState<(Quest & { bossTitle: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError("")
      const [b, q] = await Promise.all([
        getBosses(user.uid),
        getOpenQuests(user.uid)
      ])
      const active = b.filter((x) => x.status === "active" && x.hp > 0)
      const titles = new Map(active.map((x) => [x.id, x.title]))
      setBosses(active)
      setQuests(
        q
          .filter((x) => titles.has(x.bossId))
          .map((x) => ({ ...x, bossTitle: titles.get(x.bossId)! }))
          .sort((a, c) => a.createdAt.localeCompare(c.createdAt))
      )
    } catch {
      setError("Couldn't load your bosses and quests.")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [user])

  useFocusEffect(
    useCallback(() => {
      load()
    }, [load])
  )

  const firstName = user?.displayName?.split(" ")[0] ?? "there"

  if (profileLoading) {
    return (
      <View className="flex-1 bg-bg">
        <ScreenHeader title={`Hi, ${firstName}`} />
        <ActivityIndicator className="mt-10" size="large" color="#10B981" />
      </View>
    )
  }

  if (profileError || !profile) {
    return (
      <View className="flex-1 bg-bg">
        <ScreenHeader title={`Hi, ${firstName}`} />
        <Text className="mt-10 px-5 text-center text-muted">
          {profileError || "Your profile wasn't found."}
        </Text>
      </View>
    )
  }

  const needed = xpForNextLevel(profile.level)
  const pct = Math.min(Math.round((profile.xp / needed) * 100), 100)
  const boss = bosses[0]
  const bossPct = boss ? Math.round((boss.hp / boss.maxHp) * 100) : 0
  const bossDays = boss ? daysLeft(boss.dueDate) : 0

  return (
    <View className="flex-1 bg-bg">
      <ScreenHeader
        title={`Hi, ${firstName}`}
        subtitle="Defeat your deadlines today."
      />

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true)
              load()
            }}
          />
        }
      >
        {/* Level */}
        <View className="mb-4 rounded-2xl border border-line bg-card p-4">
          <View className="flex-row items-end justify-between">
            <Text className="text-3xl font-bold text-ink">
              Level {profile.level}
            </Text>
            <Text className="mb-1 font-bold text-xp">
              {levelTitle(profile.level)}
            </Text>
          </View>
          <View className="mt-3 h-3 overflow-hidden rounded-full bg-line">
            <View
              className="h-3 rounded-full bg-xp"
              style={{ width: `${pct}%` }}
            />
          </View>
          <Text className="mt-1 text-muted">
            {profile.xp} / {needed} XP to level {profile.level + 1}
          </Text>
        </View>

        {/* Stats */}
        <View className="flex-row flex-wrap justify-between">
          <Stat
            label="Streak"
            value={`${currentStreak(profile.lastActiveDate, profile.streak)} days`}
            color="text-gold"
          />
          <Stat label="Coins" value={String(profile.coins)} color="text-gold" />
          <Stat
            label="Bosses defeated"
            value={String(profile.bossesDefeated)}
            color="text-boss"
          />
          <Stat
            label="Focus time"
            value={formatMinutes(profile.focusMinutes)}
            color="text-primary"
          />
        </View>

        {loading ? (
          <ActivityIndicator className="mt-6" size="large" color="#10B981" />
        ) : error ? (
          <View className="mt-4 items-center">
            <Text className="mb-3 text-muted">{error}</Text>
            <TouchableOpacity
              onPress={load}
              className="h-11 justify-center rounded-xl border border-line px-6"
            >
              <Text className="font-bold text-ink">Try again</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Active boss */}
            <Text className="mb-2 mt-2 text-lg font-bold text-ink">
              Next deadline
            </Text>
            {boss ? (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  router.push({
                    pathname: "/boss/[id]",
                    params: { id: boss.id }
                  } as any)
                }
                className="mb-4 rounded-2xl border border-boss bg-card p-4"
              >
                <Text className="text-lg font-bold text-ink">{boss.title}</Text>
                <Text className={bossDays < 0 ? "text-boss" : "text-muted"}>
                  {bossDays < 0
                    ? `${-bossDays} days overdue`
                    : `${bossDays} days left`}
                </Text>
                <View className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                  <View
                    className="h-2 rounded-full bg-boss"
                    style={{ width: `${bossPct}%` }}
                  />
                </View>
                <Text className="mt-1 text-muted">
                  {formatMinutes(boss.hp)} of study left
                </Text>
                {bossDays >= 0 && (
                  <Text className="mt-1 font-bold text-primary">
                    About {formatMinutes(dailyTarget(boss.hp, boss.dueDate))} per
                    day to win on time
                  </Text>
                )}
              </TouchableOpacity>
            ) : (
              <View className="mb-4 rounded-2xl border border-line bg-card p-4">
                <Text className="mb-3 text-muted">
                  No active boss. Add your next assignment or exam.
                </Text>
                <TouchableOpacity
                  onPress={() => router.push("/boss/form" as any)}
                  className="items-center rounded-xl bg-primary py-3"
                >
                  <Text className="font-bold text-white">Create a boss</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Quests */}
            <Text className="mb-2 text-lg font-bold text-ink">Up next</Text>
            {quests.length === 0 ? (
              <Text className="text-muted">
                {boss
                  ? "No open quests. Open your boss and add some."
                  : "Quests will show up here."}
              </Text>
            ) : (
              <>
                {quests.slice(0, 3).map((q) => (
                  <View
                    key={q.id}
                    className="mb-2 rounded-2xl border border-line bg-card p-4"
                  >
                    <Text className="font-bold text-ink">{q.title}</Text>
                    <Text className="text-muted">
                      {q.bossTitle} · {formatMinutes(q.minutes)} · +
                      {questXp(q.minutes)} XP
                    </Text>
                  </View>
                ))}
                <TouchableOpacity
                  onPress={() => router.push("/focus" as any)}
                  className="mt-2 items-center rounded-xl bg-primary py-4"
                >
                  <Text className="font-bold text-white">Start focusing</Text>
                </TouchableOpacity>
              </>
            )}
          </>
        )}
      </ScrollView>
    </View>
  )
}
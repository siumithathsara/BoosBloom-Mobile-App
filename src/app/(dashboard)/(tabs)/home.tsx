import BossMonster, { moodFor } from "@/components/BossMonster"
import { treeKind } from "@/components/GardenWorld"
import HudBar from "@/components/HudBar"
import TreeSprite from "@/components/TreeSprite"
import { isDecor } from "@/constants/shop"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { getBosses } from "@/service/boss.service"
import { getOpenQuests } from "@/service/quest.service"
import { getTrees } from "@/service/tree.service"
import { Boss, Quest, Tree as TreeData } from "@/types"
import {
    currentStreak,
    dailyTarget,
    daysLeft,
    formatMinutes,
    levelTitle,
    questXp,
    xpForNextLevel
} from "@/utils/xp"
import { useFocusEffect, useRouter } from "expo-router"
import { useCallback, useState } from "react"
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native"

type QuestItem = Quest & { bossTitle: string }

const moodText = {
  angry: "It's furious! Strike it down.",
  hurt: "It's hurt. Keep attacking!",
  scared: "It's terrified. One more push!"
}

export default function Home() {
  const { user } = useAuth()
  const { profile, loading: profileLoading, error: profileError } = useGame()
  const router = useRouter()

  const [boss, setBoss] = useState<Boss | null>(null)
  const [quests, setQuests] = useState<QuestItem[]>([])
  const [trees, setTrees] = useState<TreeData[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError("")
      const [b, q, t] = await Promise.all([
        getBosses(user.uid),
        getOpenQuests(user.uid),
        getTrees(user.uid)
      ])
      const active = b.filter((x) => x.status === "active" && x.hp > 0)
      const titles = new Map(active.map((x) => [x.id, x.title]))
      setBoss(active[0] ?? null)
      setQuests(
        q
          .filter((x) => titles.has(x.bossId))
          .map((x) => ({ ...x, bossTitle: titles.get(x.bossId)! }))
          .sort((a, c) => a.createdAt.localeCompare(c.createdAt))
      )
      setTrees(t)
    } catch {
      setError("Couldn't load your arena.")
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

    const firstName =
    (profile?.name ?? user?.displayName)?.split(" ")[0] ?? "Hero"

  if (profileLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <ActivityIndicator size="large" color="#10B981" />
      </View>
    )
  }

  if (profileError || !profile) {
    return (
      <View className="flex-1 items-center justify-center bg-bg px-6">
        <Text className="text-center text-muted">
          {profileError || "Your profile wasn't found."}
        </Text>
      </View>
    )
  }

  const bossPct = boss ? Math.round((boss.hp / boss.maxHp) * 100) : 0
  const bossDays = boss ? daysLeft(boss.dueDate) : 0
  const mood = moodFor(bossPct)
  const grown = trees.filter((t) => t.status === "grown" && !isDecor(t.type))
  const recent = grown.slice(-5).reverse()

  return (
    <View className="flex-1">
      <HudBar
        name={firstName}
        title={levelTitle(profile.level)}
        level={profile.level}
        xp={profile.xp}
        needed={xpForNextLevel(profile.level)}
        coins={profile.coins}
        streak={currentStreak(profile.lastActiveDate, profile.streak)}
        onCoinsPress={() => router.push("/shop" as any)}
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
        {loading ? (
          <ActivityIndicator className="mt-10" size="large" color="#10B981" />
        ) : error ? (
          <View className="items-center pt-6">
            <Text className="mb-3 text-muted">{error}</Text>
            <TouchableOpacity
              onPress={load}
              className="h-11 justify-center rounded-xl border border-line/40 px-6"
            >
              <Text className="font-bold text-ink">Try again</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Boss arena */}
            {boss ? (
              <View className="mb-5 items-center rounded-3xl border border-boss bg-card/60 p-5">
                <Text className="font-bold text-boss">BOSS</Text>
                <Text className="text-center text-2xl font-bold text-ink">
                  {boss.title}
                </Text>
                <Text
                  className={`mt-1 font-bold ${bossDays < 0 ? "text-boss" : "text-muted"}`}
                >
                  {bossDays < 0
                    ? `${-bossDays} days overdue`
                    : bossDays === 0
                      ? "Due today"
                      : `Due in ${bossDays} days`}
                </Text>

                <View className="my-2">
                  <BossMonster mood={mood} size={170} />
                </View>

                <View className="h-4 w-full overflow-hidden rounded-full bg-line/30">
                  <View
                    className="h-4 rounded-full bg-boss"
                    style={{ width: `${bossPct}%` }}
                  />
                </View>
                <Text className="mt-1 font-bold text-ink">
                  HP · {formatMinutes(boss.hp)} left
                </Text>
                <Text className="mt-1 text-center text-muted">
                  {moodText[mood]}
                </Text>
                {bossDays >= 0 && (
                  <Text className="mt-1 text-center font-bold text-primary">
                    About {formatMinutes(dailyTarget(boss.hp, boss.dueDate))} a
                    day to win on time
                  </Text>
                )}

                <TouchableOpacity
                  onPress={() => router.push("/focus" as any)}
                  className="mt-4 w-full items-center rounded-2xl bg-boss py-4"
                >
                  <Text className="text-lg font-bold text-white">Fight!</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: "/boss/[id]",
                      params: { id: boss.id }
                    } as any)
                  }
                  className="mt-1 h-11 justify-center px-4"
                >
                  <Text className="font-bold text-primary">Plan quests</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="mb-5 items-center rounded-3xl border border-line/40 bg-card/60 p-6">
                <Text className="text-xl font-bold text-ink">
                  No boss in sight
                </Text>
                <Text className="mb-4 mt-1 text-center text-muted">
                  Add your next assignment or exam. Every deadline is a boss.
                </Text>
                <TouchableOpacity
                  onPress={() => router.push("/boss/form" as any)}
                  className="w-full items-center rounded-2xl bg-primary py-4"
                >
                  <Text className="font-bold text-white">Summon a boss</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Quests */}
            {quests.length > 0 && (
              <>
                <Text className="mb-2 text-lg font-bold text-ink">
                  Today's quests
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  className="mb-5"
                >
                  {quests.map((q) => (
                    <TouchableOpacity
                      key={q.id}
                      activeOpacity={0.8}
                      onPress={() => router.push("/focus" as any)}
                      className="mr-3 w-56 rounded-2xl border border-line/40 bg-card/60 p-4"
                    >
                      <Text className="font-bold text-ink" numberOfLines={2}>
                        {q.title}
                      </Text>
                      <Text className="mt-1 text-muted" numberOfLines={1}>
                        {q.bossTitle}
                      </Text>
                      <View className="mt-3 flex-row items-center justify-between">
                        <Text className="text-muted">
                          {formatMinutes(q.minutes)}
                        </Text>
                        <Text className="font-bold text-xp">
                          +{questXp(q.minutes)} XP
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </>
            )}

            {/* Garden */}
            <Text className="mb-2 text-lg font-bold text-ink">Your garden</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/garden" as any)}
              className="rounded-2xl border border-line/40 bg-card/60 p-4"
            >
              {recent.length === 0 ? (
                <Text className="text-muted">
                  Finish a focus session to grow your first tree.
                </Text>
              ) : (
                <View className="flex-row items-end justify-center">
                  {recent.map((t) => (
                    <View key={t.id} className="mx-1">
                      <TreeSprite kind={treeKind(t)} size={52} />
                    </View>
                  ))}
                </View>
              )}
              <Text className="mt-3 text-center font-bold text-primary">
                {grown.length} trees grown · Visit garden
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  )
}
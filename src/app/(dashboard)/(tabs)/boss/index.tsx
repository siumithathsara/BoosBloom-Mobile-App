import BossCard from "@/components/BossCard"
import ScreenHeader from "@/components/ScreenHeader"
import { useAuth } from "@/hooks/useAuth"
import { deleteBoss, getBosses } from "@/service/boss.service"
import { cancelBossReminders } from "@/service/notify.service"
import { Boss } from "@/types"
import { useFocusEffect, useRouter } from "expo-router"
import { useCallback, useState } from "react"
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Text,
    TouchableOpacity,
    View
} from "react-native"

export default function BossList() {
  const { user } = useAuth()
  const router = useRouter()
  const [bosses, setBosses] = useState<Boss[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError("")
      const list = await getBosses(user.uid)
      const done = (b: Boss) => (b.status === "defeated" || b.hp <= 0 ? 1 : 0)
      setBosses([...list].sort((a, b) => done(a) - done(b)))
    } catch {
      setError("Couldn't load your bosses.")
    } finally {
      setLoading(false)
    }
  }, [user])

  useFocusEffect(
    useCallback(() => {
      load()
    }, [load])
  )

  const confirmDelete = (boss: Boss) => {
    Alert.alert("Delete boss?", `"${boss.title}" and its quests will be removed.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteBoss(user!.uid, boss.id)
            cancelBossReminders(boss.id)
            setBosses((prev) => prev.filter((b) => b.id !== boss.id))
          } catch {
            Alert.alert("Error", "Couldn't delete the boss.")
          }
        }
      }
    ])
  }

  return (
    <View className="flex-1">
      <ScreenHeader
        title="Bosses"
        subtitle="Every deadline is a boss. Study to defeat it."
      />

      <View className="px-5 pb-3">
        <TouchableOpacity
          onPress={() => router.push("/boss/form" as any)}
          className="items-center rounded-xl bg-primary py-4"
        >
          <Text className="font-bold text-white">New boss</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator className="mt-10" size="large" color="#10B981" />
      ) : error ? (
        <View className="items-center px-5 pt-10">
          <Text className="mb-3 text-muted">{error}</Text>
          <TouchableOpacity
            onPress={load}
            className="h-11 justify-center rounded-xl border border-line/40 px-6"
          >
            <Text className="font-bold text-ink">Try again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={bosses}
          keyExtractor={(b) => b.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
          ListEmptyComponent={
            <Text className="mt-10 text-center text-muted">
              No bosses yet. Add your first assignment or exam!
            </Text>
          }
          renderItem={({ item }) => (
            <BossCard
              boss={item}
              onOpen={() =>
                router.push({
                  pathname: "/boss/[id]",
                  params: { id: item.id }
                } as any)
              }
              onEdit={() =>
                router.push({
                  pathname: "/boss/form",
                  params: { id: item.id }
                } as any)
              }
              onDelete={() => confirmDelete(item)}
            />
          )}
        />
      )}
    </View>
  )
}
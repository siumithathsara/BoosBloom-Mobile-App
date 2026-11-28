import { useCallback, useState } from "react"
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Text,
    TouchableOpacity,
    View
} from "react-native"
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useAuth } from "@/hooks/useAuth"
import { getBoss } from "@/service/boss.service"
import { deleteQuest, getQuests } from "@/service/quest.service"
import { Boss, Quest } from "@/types"
import { dailyTarget, daysLeft, formatMinutes } from "@/utils/xp"
import QuestItem from "@/components/QuestItem"

export default function BossDetail() {
    const { id } = useLocalSearchParams<{ id: string }>()
    const { user } = useAuth()
    const router = useRouter()
    const insets = useSafeAreaInsets()
    const [boss, setBoss] = useState<Boss | null>(null)
    const [quests, setQuests] = useState<Quest[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const load = useCallback(async () => {
        if (!user || !id) return
        try {
            setError("")
            const [b, q] = await Promise.all([
                getBoss(user.uid, id),
                getQuests(user.uid, id)
            ])
            setBoss(b)
            setQuests(q)
        } catch {
            setError("Couldn't load this boss.")
        } finally {
            setLoading(false)
        }
    }, [user, id])

    useFocusEffect(
        useCallback(() => {
            load()
        }, [load])
    )

    const confirmDelete = (q: Quest) => {
        Alert.alert("Delete quest?", `"${q.title}" will be removed.`, [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    try {
                        await deleteQuest(user!.uid, q.id)
                        setQuests((prev) => prev.filter((x) => x.id !== q.id))
                    } catch {
                        Alert.alert("Error", "Couldn't delete the quest.")
                    }
                }
            }
        ])
    }

    const planned = quests
        .filter((q) => !q.isComplete)
        .reduce((sum, q) => sum + q.minutes, 0)

    const header = boss ? (
        <View className="mb-4">
            <Text className="text-3xl font-bold text-ink">{boss.title}</Text>
            <Text className="mt-1 text-muted">
                {daysLeft(boss.dueDate) < 0
                    ? `${-daysLeft(boss.dueDate)} days overdue`
                    : `${daysLeft(boss.dueDate)} days left`}
            </Text>

            <View className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                <View
                    className="h-2 rounded-full bg-boss"
                    style={{
                        width: `${Math.round((boss.hp / boss.maxHp) * 100)}%`
                    }}
                />
            </View>
            <Text className="mt-1 text-muted">
                {formatMinutes(boss.hp)} of study left
            </Text>
            {boss.hp > 0 && daysLeft(boss.dueDate) >= 0 && (
                <Text className="mt-1 font-bold text-primary">
                    About {formatMinutes(dailyTarget(boss.hp, boss.dueDate))} per day to
                    win on time
                </Text>
            )}
            <Text className="mt-1 text-muted">
                Quests planned: {formatMinutes(planned)} of {formatMinutes(boss.hp)}
            </Text>

            <TouchableOpacity
                onPress={() =>
                    router.push({
                        pathname: "/boss/quest-form",
                        params: { bossId: boss.id }
                    } as any)
                }
                className="mt-4 items-center rounded-xl bg-primary py-4"
            >
                <Text className="font-bold text-white">Add quest</Text>
            </TouchableOpacity>
        </View>
    ) : null

    return (
        <View className="flex-1 bg-bg px-5" style={{ paddingTop: insets.top + 12 }}>
            <TouchableOpacity
                onPress={() => router.back()}
                className="mb-2 h-11 justify-center self-start"
            >
                <Text className="font-bold text-primary">← Back</Text>
            </TouchableOpacity>

            {loading ? (
                <ActivityIndicator className="mt-10" size="large" color="#10B981" />
            ) : error || !boss ? (
                <View className="items-center pt-10">
                    <Text className="mb-3 text-muted">{error || "Boss not found."}</Text>
                    <TouchableOpacity
                        onPress={load}
                        className="h-11 justify-center rounded-xl border border-line px-6"
                    >
                        <Text className="font-bold text-ink">Try again</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={quests}
                    keyExtractor={(q) => q.id}
                    ListHeaderComponent={header ?? undefined}
                    contentContainerStyle={{ paddingBottom: 24 }}
                    ListEmptyComponent={
                        <Text className="mt-6 text-center text-muted">
                            No quests yet. Break this boss into small study tasks.
                        </Text>
                    }
                    renderItem={({ item }) => (
                        <QuestItem
                            quest={item}
                            onEdit={() =>
                                router.push({
                                    pathname: "/boss/quest-form",
                                    params: { bossId: item.bossId, id: item.id }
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
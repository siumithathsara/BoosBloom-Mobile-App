import { useAlerts } from "@/hooks/useAlerts"
import * as Notifications from "expo-notifications"
import { useFocusEffect, useRouter } from "expo-router"
import { useCallback, useState } from "react"
import { ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Scheduled = { id: string; title: string; body: string; when: string }

const pad = (n: number) => String(n).padStart(2, "0")

const describe = (t: any): string => {
  if (!t) return ""
  if (t.type === "daily") return `Every day at ${pad(t.hour)}:${pad(t.minute)}`
  const v = t.value ?? t.date
  if (v) {
    return new Date(v).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    })
  }
  return ""
}

const bar = {
  danger: "bg-boss",
  warning: "bg-gold",
  info: "bg-primary"
} as const

export default function NotificationsScreen() {
  const { alerts } = useAlerts()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const [scheduled, setScheduled] = useState<Scheduled[]>([])

  useFocusEffect(
    useCallback(() => {
      ;(async () => {
        try {
          const all = await Notifications.getAllScheduledNotificationsAsync()
          setScheduled(
            all
              .filter(
                (n) =>
                  n.identifier.startsWith("boss-") ||
                  n.identifier === "daily-study"
              )
              .map((n) => ({
                id: n.identifier,
                title: n.content.title ?? "",
                body: n.content.body ?? "",
                when: describe(n.trigger)
              }))
          )
        } catch {
          setScheduled([])
        }
      })()
    }, [])
  )

  return (
    <View className="flex-1">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: insets.top + 12,
          paddingBottom: 40
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="mb-2 h-11 justify-center self-start"
        >
          <Text className="font-bold text-primary">← Back</Text>
        </TouchableOpacity>

        <Text className="text-3xl font-bold text-ink">Notifications</Text>

        <Text className="mb-2 mt-5 text-lg font-bold text-ink">
          Needs attention
        </Text>
        {alerts.length === 0 ? (
          <View className="rounded-2xl border border-line/40 bg-card/60 p-4">
            <Text className="font-bold text-ink">All clear</Text>
            <Text className="text-muted">
              No deadlines close by and your streak is safe.
            </Text>
          </View>
        ) : (
          alerts.map((a) => (
            <TouchableOpacity
              key={a.id}
              activeOpacity={0.8}
              onPress={() => a.route && router.push(a.route as any)}
              className="mb-3 flex-row overflow-hidden rounded-2xl border border-line/40 bg-card/60"
            >
              <View className={`w-1.5 ${bar[a.severity]}`} />
              <View className="flex-1 p-4">
                <Text className="font-bold text-ink">{a.title}</Text>
                <Text className="mt-1 text-muted">{a.body}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}

        <Text className="mb-2 mt-5 text-lg font-bold text-ink">
          Scheduled reminders
        </Text>
        {scheduled.length === 0 ? (
          <Text className="text-muted">
            No reminders scheduled. Add a boss with a due date, or turn on the
            daily reminder in your profile.
          </Text>
        ) : (
          scheduled.map((s) => (
            <View
              key={s.id}
              className="mb-3 rounded-2xl border border-line/40 bg-card/60 p-4"
            >
              <Text className="font-bold text-ink">{s.title}</Text>
              <Text className="mt-1 text-muted">{s.body}</Text>
              {s.when !== "" && (
                <Text className="mt-2 font-bold text-primary">{s.when}</Text>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  )
}
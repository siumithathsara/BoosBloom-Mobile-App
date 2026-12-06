import { useAuth } from "@/hooks/useAuth"
import { useLoader } from "@/hooks/useLoader"
import { createQuest, getQuest, updateQuest } from "@/service/quest.service"
import { questCoins, questXp } from "@/utils/xp"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export default function QuestForm() {
  const { bossId, id } = useLocalSearchParams<{ bossId: string; id?: string }>()
  const { user } = useAuth()
  const { showLoader, hideLoader } = useLoader()
  const router = useRouter()
  const insets = useSafeAreaInsets()

  const [title, setTitle] = useState("")
  const [minutes, setMinutes] = useState("")

  useEffect(() => {
    if (!id || !user) return
    ;(async () => {
      try {
        showLoader()
        const q = await getQuest(user.uid, id)
        if (q) {
          setTitle(q.title)
          setMinutes(String(q.minutes))
        }
      } catch {
        Alert.alert("Error", "Couldn't load the quest.")
      } finally {
        hideLoader()
      }
    })()
  }, [id, user])

  const m = Number(minutes)
  const validMinutes = m >= 5 && m <= 240
  const xp = validMinutes ? questXp(m) : 0

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Enter a name for the quest.")
      return
    }
    if (!validMinutes) {
      Alert.alert("Invalid time", "Enter between 5 and 240 minutes.")
      return
    }
    try {
      showLoader()
      if (id) {
        await updateQuest(user!.uid, id, title.trim(), m)
      } else {
        await createQuest(user!.uid, bossId, title.trim(), m)
      }
      router.back()
    } catch {
      Alert.alert("Error", "Couldn't save the quest. Try again.")
    } finally {
      hideLoader()
    }
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 24, paddingTop: insets.top + 12 }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="mb-4 h-11 justify-center self-start"
        >
          <Text className="font-bold text-primary">← Back</Text>
        </TouchableOpacity>

        <Text className="mb-6 text-3xl font-bold text-ink">
          {id ? "Edit quest" : "New quest"}
        </Text>

        <Text className="mb-1 text-ink">Quest name</Text>
        <TextInput
          className="mb-4 rounded-xl border border-line/40 bg-card/60 px-4 py-3 text-ink"
          placeholder="e.g. Build the login screen"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
        />

        <Text className="mb-1 text-ink">Focus time (minutes)</Text>
        <TextInput
          className="mb-1 rounded-xl border border-line/40 bg-card/60 px-4 py-3 text-ink"
          placeholder="e.g. 60"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={minutes}
          onChangeText={setMinutes}
        />
        <Text className="mb-6 text-muted">
          {validMinutes
            ? `Reward: +${xp} XP, +${questCoins(xp)} coins. Deals ${m} damage to the boss.`
            : "Between 5 and 240 minutes."}
        </Text>

        <TouchableOpacity
          onPress={handleSave}
          className="items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">
            {id ? "Save changes" : "Create quest"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
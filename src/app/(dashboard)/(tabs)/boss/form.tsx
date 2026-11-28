import { useEffect, useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { DateTimePickerAndroid } from "@react-native-community/datetimepicker"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useAuth } from "@/hooks/useAuth"
import { useLoader } from "@/hooks/useLoader"
import { createBoss, getBoss, updateBoss } from "@/service/boss.service"
import { Boss } from "@/types"
import { dateStr } from "@/utils/xp"

export default function BossForm() {
  const { id } = useLocalSearchParams<{ id?: string }>()
  const { user } = useAuth()
  const { showLoader, hideLoader } = useLoader()
  const router = useRouter()
  const insets = useSafeAreaInsets()

  const [existing, setExisting] = useState<Boss | null>(null)
  const [title, setTitle] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [hours, setHours] = useState("")

  useEffect(() => {
    if (!id || !user) return
    ;(async () => {
      try {
        showLoader()
        const boss = await getBoss(user.uid, id)
        if (boss) {
          setExisting(boss)
          setTitle(boss.title)
          setDueDate(boss.dueDate)
          setHours(String(boss.maxHp / 60))
        }
      } catch {
        Alert.alert("Error", "Couldn't load the boss.")
      } finally {
        hideLoader()
      }
    })()
  }, [id, user])

  const pickDate = () => {
    DateTimePickerAndroid.open({
      value: dueDate ? new Date(dueDate + "T12:00:00") : new Date(),
      mode: "date",
      minimumDate: new Date(),
      onChange: (e, d) => {
        if (e.type === "set" && d) setDueDate(dateStr(d))
      }
    })
  }

  const handleSave = async () => {
    const h = Number(hours)
    if (!title.trim() || !dueDate) {
      Alert.alert("Missing info", "Enter a title and pick a due date.")
      return
    }
    if (!h || h <= 0 || h > 200) {
      Alert.alert("Invalid hours", "Enter study hours between 1 and 200.")
      return
    }
    try {
      showLoader()
      if (existing) {
        await updateBoss(user!.uid, existing, title.trim(), dueDate, h)
      } else {
        await createBoss(user!.uid, title.trim(), dueDate, h)
      }
      router.back()
    } catch {
      Alert.alert("Error", "Couldn't save the boss. Try again.")
    } finally {
      hideLoader()
    }
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-bg"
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
          {id ? "Edit boss" : "New boss"}
        </Text>

        <Text className="mb-1 text-ink">Assignment / exam name</Text>
        <TextInput
          className="mb-4 rounded-xl border border-line bg-card px-4 py-3 text-ink"
          placeholder="e.g. AMD Final Project"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
        />

        <Text className="mb-1 text-ink">Due date</Text>
        <TouchableOpacity
          onPress={pickDate}
          className="mb-4 rounded-xl border border-line bg-card px-4 py-3"
        >
          <Text className={dueDate ? "text-ink" : "text-muted"}>
            {dueDate || "Pick a date"}
          </Text>
        </TouchableOpacity>

        <Text className="mb-1 text-ink">Study hours needed</Text>
        <TextInput
          className="mb-1 rounded-xl border border-line bg-card px-4 py-3 text-ink"
          placeholder="e.g. 10"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={hours}
          onChangeText={setHours}
        />
        <Text className="mb-6 text-muted">
          This becomes the boss's HP. Each focused minute deals 1 damage.
        </Text>

        <TouchableOpacity
          onPress={handleSave}
          className="items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">
            {id ? "Save changes" : "Create boss"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
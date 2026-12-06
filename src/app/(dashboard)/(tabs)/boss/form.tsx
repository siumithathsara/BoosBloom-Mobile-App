import { useEffect, useState } from "react"

import { useAuth } from "@/hooks/useAuth"
import { useLoader } from "@/hooks/useLoader"
import { createBoss, getBoss, updateBoss } from "@/service/boss.service"
import { scheduleBossReminders } from "@/service/notify.service"
import { Boss } from "@/types"
import { dailyTarget, dateStr, formatMinutes } from "@/utils/xp"
import { DateTimePickerAndroid } from "@react-native-community/datetimepicker"
import { useLocalSearchParams, useRouter } from "expo-router"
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
import { useSafeAreaInsets } from "react-native-safe-area-context"

const presets = [
  { label: "Small task", hours: 2 },
  { label: "Assignment", hours: 6 },
  { label: "Project", hours: 15 },
  { label: "Exam", hours: 20 }
]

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
  const hoursNum = Number(hours)
  const perDay =
    hoursNum > 0 && dueDate ? dailyTarget(hoursNum * 60, dueDate) : 0

  useEffect(() => {
    if (!id || !user) return
      ; (async () => {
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
           let bossId = existing?.id
      if (existing) {
        await updateBoss(user!.uid, existing, title.trim(), dueDate, h)
      } else {
        const ref = await createBoss(user!.uid, title.trim(), dueDate, h)
        bossId = ref.id
      }
      if (bossId) {
        await scheduleBossReminders({
          id: bossId,
          title: title.trim(),
          dueDate
        })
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
          {id ? "Edit boss" : "New boss"}
        </Text>

        <Text className="mb-1 text-ink">Assignment / exam name</Text>
        <TextInput
          className="mb-4 rounded-xl border border-line/40 bg-card/60 px-4 py-3 text-ink"
          placeholder="e.g. AMD Final Project"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
        />

        <Text className="mb-1 text-ink">Due date</Text>
        <TouchableOpacity
          onPress={pickDate}
          className="mb-4 rounded-xl border border-line/40 bg-card/60 px-4 py-3"
        >
          <Text className={dueDate ? "text-ink" : "text-muted"}>
            {dueDate || "Pick a date"}
          </Text>
        </TouchableOpacity>

               <Text className="mb-1 text-ink">How long will it take? (hours)</Text>
        <View className="mb-2 flex-row flex-wrap gap-2">
          {presets.map((p) => (
            <TouchableOpacity
              key={p.label}
              onPress={() => setHours(String(p.hours))}
              className={`h-11 justify-center rounded-xl border px-4 ${
                hoursNum === p.hours
                  ? "border-primary bg-primary"
                  : "border-line/40 bg-card/60"
              }`}
            >
              <Text
                className={
                  hoursNum === p.hours ? "font-bold text-white" : "text-ink"
                }
              >
                {p.label} · {p.hours}h
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TextInput
          className="mb-1 rounded-xl border border-line/40 bg-card/60 px-4 py-3 text-ink"
          placeholder="Or type your own, e.g. 10"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={hours}
          onChangeText={setHours}
        />
        <Text className="mb-6 text-muted">
          {perDay
            ? `About ${formatMinutes(perDay)} per day until the due date. Your best guess is fine, you can edit it later.`
            : "Your best guess is fine. You can edit it later."}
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
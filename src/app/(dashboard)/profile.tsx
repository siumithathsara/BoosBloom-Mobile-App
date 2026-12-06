import Avatar from "@/components/Avatar"
import { isDemoMode, setDemoMode } from "@/constants/config"
import { GARDEN_LEVELS, levelOf } from "@/constants/garden"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { useLoader } from "@/hooks/useLoader"
import { logout } from "@/service/auth.service"
import {
    getDailyReminder,
    sendTestNotification,
    setDailyReminder
} from "@/service/notify.service"
import { saveName, savePhoto } from "@/service/user.service"
import { pickPhoto } from "@/utils/photo"
import {
    currentStreak,
    formatMinutes,
    levelTitle,
    xpForNextLevel
} from "@/utils/xp"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useRouter } from "expo-router"
import { useColorScheme } from "nativewind"
import { useEffect, useState } from "react"
import {
    Alert,
    KeyboardAvoidingView,
    Linking,
    Platform,
    ScrollView,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Pref = "light" | "dark" | "system"

const themeOptions: { label: string; value: Pref }[] = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" }
]

const Stat = ({ label, value }: { label: string; value: string }) => (
  <View className="mb-3 w-[48%] rounded-2xl border border-line/40 bg-card/60 p-4">
    <Text className="text-muted">{label}</Text>
    <Text className="mt-1 text-xl font-bold text-ink">{value}</Text>
  </View>
)

export default function Profile() {
  const { user } = useAuth()
  const { profile } = useGame()
  const { showLoader, hideLoader } = useLoader()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { setColorScheme } = useColorScheme()

  const [name, setName] = useState("")
  const [pref, setPref] = useState<Pref>("system")
  const [daily, setDaily] = useState(false)
  const [demo, setDemo] = useState(isDemoMode())

  useEffect(() => {
    if (profile) setName(profile.name)
  }, [profile?.name])

  useEffect(() => {
    AsyncStorage.getItem("theme")
      .then((v) => {
        if (v === "light" || v === "dark" || v === "system") setPref(v)
      })
      .catch(() => { })
  }, [])

  const choosePhoto = async (source: "camera" | "gallery") => {
    if (!user) return
    try {
      showLoader()
      const data = await pickPhoto(source)
      if (data) await savePhoto(user.uid, data)
    } catch {
      Alert.alert("Error", "Couldn't update your photo. Try a different picture.")
    } finally {
      hideLoader()
    }
  }

  const removePhoto = async () => {
    if (!user) return
    try {
      showLoader()
      await savePhoto(user.uid, null)
    } catch {
      Alert.alert("Error", "Couldn't remove your photo.")
    } finally {
      hideLoader()
    }
  }

  const trimmed = name.trim()
  const canSave = trimmed.length > 0 && trimmed !== profile?.name

  const handleSaveName = async () => {
    if (!user) return
    if (trimmed.length > 30) {
      Alert.alert("Name too long", "Use 30 characters or fewer.")
      return
    }
    try {
      showLoader()
      await saveName(user.uid, trimmed)
    } catch {
      Alert.alert("Error", "Couldn't save your name.")
    } finally {
      hideLoader()
    }
  }

  const chooseTheme = async (v: Pref) => {
    setPref(v)
    setColorScheme(v)
    try {
      await AsyncStorage.setItem("theme", v)
      useEffect(() => {
        getDailyReminder().then(setDaily)
      }, [])
    } catch { }
  }

  const openSettingsAlert = () =>
    Alert.alert(
      "Notifications are off",
      "Allow notifications in your phone settings to get reminders.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Open settings", onPress: () => Linking.openSettings() }
      ]
    )

  const toggleDaily = async (on: boolean) => {
    setDaily(on)
    const ok = await setDailyReminder(on)
    if (on && !ok) {
      setDaily(false)
      openSettingsAlert()
    }
  }

  const handleTest = async () => {
    const ok = await sendTestNotification()
    if (ok) {
      Alert.alert("Sent", "A test reminder will arrive in about 5 seconds.")
    } else {
      openSettingsAlert()
    }
  }

  const handleLogout = () =>
    Alert.alert("Sign out?", "You can log back in any time.", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: () => logout() }
    ])

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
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

        {/* Photo */}
        <View className="items-center">
          <Avatar
            name={profile?.name ?? user?.displayName}
            photo={profile?.photo}
            size={110}
          />
          <Text className="mt-3 text-2xl font-bold text-ink">
            {profile?.name ?? user?.displayName}
          </Text>
          <Text className="text-muted">{user?.email}</Text>

          <View className="mt-4 flex-row gap-2">
            <TouchableOpacity
              onPress={() => choosePhoto("camera")}
              className="h-11 justify-center rounded-xl bg-primary px-5"
            >
              <Text className="font-bold text-white">Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => choosePhoto("gallery")}
              className="h-11 justify-center rounded-xl border border-line/40 bg-card/60 px-5"
            >
              <Text className="font-bold text-ink">Gallery</Text>
            </TouchableOpacity>
            {profile?.photo && (
              <TouchableOpacity
                onPress={removePhoto}
                className="h-11 justify-center rounded-xl border border-boss px-4"
              >
                <Text className="font-bold text-boss">Remove</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Name */}
        <Text className="mb-1 mt-8 text-ink">Display name</Text>
        <View className="flex-row gap-2">
          <TextInput
            className="flex-1 rounded-xl border border-line/40 bg-card/60 px-4 py-3 text-ink"
            placeholder="Your name"
            placeholderTextColor="#94A3B8"
            value={name}
            onChangeText={setName}
          />
          <TouchableOpacity
            disabled={!canSave}
            onPress={handleSaveName}
            className={`h-12 min-w-[76px] items-center justify-center rounded-xl px-4 ${canSave ? "bg-primary" : "bg-line/30"
              }`}
          >
            <Text className={canSave ? "font-bold text-white" : "font-bold text-muted"}>
              Save
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        {profile && (
          <>
            <Text className="mb-2 mt-8 text-lg font-bold text-ink">Your stats</Text>
            <View className="flex-row flex-wrap justify-between">
              <Stat
                label="Level"
                value={`${profile.level} · ${levelTitle(profile.level)}`}
              />
              <Stat
                label="XP"
                value={`${profile.xp} / ${xpForNextLevel(profile.level)}`}
              />
              <Stat label="Coins" value={String(profile.coins)} />
              <Stat
                label="Streak"
                value={`${currentStreak(profile.lastActiveDate, profile.streak)} days`}
              />
              <Stat label="Bosses defeated" value={String(profile.bossesDefeated)} />
              <Stat label="Focus time" value={formatMinutes(profile.focusMinutes)} />
              <Stat
                label="Garden"
                value={GARDEN_LEVELS[levelOf(profile.gardenLevel) - 1].name}
              />
            </View>
          </>
        )}

        {/* Reminders */}
        <Text className="mb-2 mt-5 text-lg font-bold text-ink">Reminders</Text>
        <View className="rounded-2xl border border-line/40 bg-card/60 p-4">
          <View className="flex-row items-center justify-between">
            <View className="mr-3 flex-1">
              <Text className="font-bold text-ink">Daily study reminder</Text>
              <Text className="text-muted">Every day at 7:00 PM</Text>
            </View>
            <Switch
              value={daily}
              onValueChange={toggleDaily}
              trackColor={{ true: "#10B981" }}
            />
          </View>
          <Text className="mt-3 text-muted">
            Boss deadline reminders are sent automatically the day before and on
            the due date.
          </Text>
          <TouchableOpacity
            onPress={handleTest}
            className="mt-3 h-11 items-center justify-center rounded-xl border border-line/40"
          >
            <Text className="font-bold text-ink">Send a test reminder</Text>
          </TouchableOpacity>
        </View>

        {/* Demo mode */}
        <Text className="mb-2 mt-5 text-lg font-bold text-ink">Demo mode</Text>
        <View className="rounded-2xl border border-line/40 bg-card/60 p-4">
          <View className="flex-row items-center justify-between">
            <View className="mr-3 flex-1">
              <Text className="font-bold text-ink">Fast focus timer</Text>
              <Text className="text-muted">
                1 minute counts as 1 second, for demos. Turns off when you
                close the app.
              </Text>
            </View>
            <Switch
              value={demo}
              onValueChange={(v) => {
                setDemo(v)
                setDemoMode(v)
              }}
              trackColor={{ true: "#10B981" }}
            />
          </View>
        </View>

        {/* Theme */}
        <Text className="mb-2 mt-5 text-lg font-bold text-ink">Theme</Text>
        <View className="flex-row gap-2">
          {themeOptions.map((o) => (
            <TouchableOpacity
              key={o.value}
              onPress={() => chooseTheme(o.value)}
              className={`h-11 flex-1 items-center justify-center rounded-xl border ${pref === o.value ? "border-primary bg-primary" : "border-line/40 bg-card/60"
                }`}
            >
              <Text
                className={
                  pref === o.value ? "font-bold text-white" : "font-bold text-ink"
                }
              >
                {o.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleLogout}
          className="mt-8 items-center rounded-xl bg-boss py-4"
        >
          <Text className="font-bold text-white">Sign out</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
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
import { useRouter } from "expo-router"
import { useColorScheme } from "nativewind"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Svg, { Circle, Path } from "react-native-svg"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { useLoader } from "@/hooks/useLoader"
import { logout } from "@/service/auth.service"
import { saveName, savePhoto } from "@/service/user.service"
import {
  getDailyReminder,
  sendTestNotification,
  setDailyReminder
} from "@/service/notify.service"
import { pickPhoto } from "@/utils/photo"
import { GARDEN_LEVELS, levelOf } from "@/constants/garden"
import {
  currentStreak,
  formatMinutes,
  levelTitle,
  xpForNextLevel
} from "@/utils/xp"
import Avatar from "@/components/Avatar"

type Pref = "light" | "dark" | "system"

const themeOptions: { label: string; value: Pref }[] = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" }
]

const Tile = ({
  label,
  value,
  color
}: {
  label: string
  value: string
  color: string
}) => (
  <View className="flex-1 rounded-2xl border border-line/40 bg-card/60 px-3 py-3">
    <Text className={`text-lg font-bold ${color}`} numberOfLines={1}>
      {value}
    </Text>
    <Text className="text-muted" numberOfLines={1}>
      {label}
    </Text>
  </View>
)

const Section = ({ title }: { title: string }) => (
  <Text className="mb-2 mt-6 text-xs font-bold uppercase tracking-widest text-muted">
    {title}
  </Text>
)

export default function Profile() {
  const { user } = useAuth()
  const { profile } = useGame()
  const { showLoader, hideLoader } = useLoader()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { colorScheme, setColorScheme } = useColorScheme()
  const icon = colorScheme === "dark" ? "#F1F8F4" : "#12301F"

  const [name, setName] = useState("")
  const [pref, setPref] = useState<Pref>("system")
  const [daily, setDaily] = useState(false)

  useEffect(() => {
    if (profile) setName(profile.name)
  }, [profile?.name])

  useEffect(() => {
    AsyncStorage.getItem("theme")
      .then((v) => {
        if (v === "light" || v === "dark" || v === "system") setPref(v)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    getDailyReminder().then(setDaily)
  }, [])

  // ---------- Photo ----------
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

  const photoMenu = () => {
    const camera = { text: "Camera", onPress: () => choosePhoto("camera") }
    const gallery = { text: "Gallery", onPress: () => choosePhoto("gallery") }
    if (profile?.photo) {
      Alert.alert(
        "Profile photo",
        undefined,
        [
          camera,
          gallery,
          { text: "Remove", style: "destructive", onPress: removePhoto }
        ],
        { cancelable: true }
      )
    } else {
      Alert.alert(
        "Profile photo",
        undefined,
        [{ text: "Cancel", style: "cancel" }, camera, gallery],
        { cancelable: true }
      )
    }
  }

  // ---------- Name ----------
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

  // ---------- Theme ----------
  const chooseTheme = async (v: Pref) => {
    setPref(v)
    setColorScheme(v)
    try {
      await AsyncStorage.setItem("theme", v)
    } catch {}
  }

  // ---------- Reminders ----------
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

  const needed = profile ? xpForNextLevel(profile.level) : 1
  const pct = profile ? Math.min(Math.round((profile.xp / needed) * 100), 100) : 0

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* ස්ථාවර header */}
      <View
        className="flex-row items-center px-5 pb-2"
        style={{ paddingTop: insets.top + 12 }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Back"
          className="h-11 w-11 items-center justify-center rounded-full border border-line/40 bg-card/60"
        >
          <Svg
            width={22}
            height={22}
            viewBox="0 0 24 24"
            fill="none"
            stroke={icon}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <Path d="M15 18l-6-6 6-6" />
          </Svg>
        </TouchableOpacity>
        <Text className="ml-4 text-2xl font-bold text-ink">Profile</Text>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
      >
        {/* Hero */}
        <View className="mt-2 items-center rounded-3xl border border-line/40 bg-card/60 px-5 pb-5 pt-6">
          <View>
            <View className="rounded-full border-2 border-primary p-1">
              <Avatar
                name={profile?.name ?? user?.displayName}
                photo={profile?.photo}
                size={104}
              />
            </View>
            <TouchableOpacity
              onPress={photoMenu}
              accessibilityLabel="Change photo"
              className="absolute bottom-0 right-0 h-10 w-10 items-center justify-center rounded-full border-2 border-bg bg-primary"
            >
              <Svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <Circle cx={12} cy={13} r={4} />
              </Svg>
            </TouchableOpacity>
          </View>

          <Text className="mt-3 text-2xl font-bold text-ink">
            {profile?.name ?? user?.displayName}
          </Text>
          <Text className="text-muted">{user?.email}</Text>

          {profile && (
            <>
              <View className="mt-3 rounded-full bg-xp/20 px-4 py-1">
                <Text className="font-bold text-xp">
                  Level {profile.level} · {levelTitle(profile.level)}
                </Text>
              </View>
              <View className="mt-4 h-2 w-full overflow-hidden rounded-full bg-line/30">
                <View
                  className="h-2 rounded-full bg-xp"
                  style={{ width: `${pct}%` }}
                />
              </View>
              <Text className="mt-1 text-muted">
                {profile.xp} / {needed} XP
              </Text>
            </>
          )}
        </View>

        {/* Stats */}
        {profile && (
          <>
            <Section title="Your journey" />
            <View className="flex-row" style={{ gap: 10 }}>
              <Tile label="Coins" value={String(profile.coins)} color="text-gold" />
              <Tile
                label="Streak"
                value={`${currentStreak(profile.lastActiveDate, profile.streak)} days`}
                color="text-gold"
              />
              <Tile
                label="Bosses"
                value={String(profile.bossesDefeated)}
                color="text-boss"
              />
            </View>
            <View className="mt-2.5 flex-row" style={{ gap: 10 }}>
              <Tile
                label="Focus time"
                value={formatMinutes(profile.focusMinutes)}
                color="text-primary"
              />
              <Tile
                label="Garden"
                value={GARDEN_LEVELS[levelOf(profile.gardenLevel) - 1].name}
                color="text-primary"
              />
            </View>
          </>
        )}

        {/* Account */}
        <Section title="Account" />
        <View className="rounded-2xl border border-line/40 bg-card/60 p-4">
          <Text className="mb-1 text-muted">Display name</Text>
          <View className="flex-row items-center" style={{ gap: 8 }}>
            <TextInput
              className="h-11 flex-1 rounded-xl border border-line/40 px-3 text-ink"
              placeholder="Your name"
              placeholderTextColor="#94A3B8"
              value={name}
              onChangeText={setName}
            />
            <TouchableOpacity
              disabled={!canSave}
              onPress={handleSaveName}
              className={`h-11 items-center justify-center rounded-xl px-5 ${
                canSave ? "bg-primary" : "bg-line/30"
              }`}
            >
              <Text
                className={canSave ? "font-bold text-white" : "font-bold text-muted"}
              >
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Preferences */}
        <Section title="Preferences" />
        <View className="rounded-2xl border border-line/40 bg-card/60 px-4">
          <View className="flex-row items-center justify-between py-3">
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

          <View className="h-px bg-line/30" />

          <TouchableOpacity
            onPress={handleTest}
            className="flex-row items-center justify-between py-3"
          >
            <Text className="font-bold text-ink">Send a test reminder</Text>
            <Text className="text-lg text-muted">›</Text>
          </TouchableOpacity>

          <View className="h-px bg-line/30" />

          <View className="py-3">
            <Text className="mb-2 font-bold text-ink">Theme</Text>
            <View className="flex-row rounded-xl border border-line/40 p-1">
              {themeOptions.map((o) => (
                <TouchableOpacity
                  key={o.value}
                  onPress={() => chooseTheme(o.value)}
                  className={`h-10 flex-1 items-center justify-center rounded-lg ${
                    pref === o.value ? "bg-primary" : ""
                  }`}
                >
                  <Text
                    className={
                      pref === o.value
                        ? "font-bold text-white"
                        : "font-bold text-ink"
                    }
                  >
                    {o.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleLogout}
          className="mt-6 h-12 items-center justify-center rounded-2xl border border-boss/60"
        >
          <Text className="font-bold text-boss">Sign out</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
import { Text, TouchableOpacity, View } from "react-native"
import { useRouter } from "expo-router"
import { useColorScheme } from "nativewind"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useAuth } from "@/hooks/useAuth"
import { logout } from "@/service/auth.service"

const options = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" }
] as const

export default function Profile() {
  const { user } = useAuth()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { colorScheme, setColorScheme } = useColorScheme()

  return (
    <View
      className="flex-1 bg-bg px-6"
      style={{ paddingTop: insets.top + 12 }}
    >
      <TouchableOpacity
        onPress={() => router.back()}
        className="mb-4 h-11 justify-center self-start"
      >
        <Text className="font-bold text-primary">← Back</Text>
      </TouchableOpacity>

      <Text className="text-3xl font-bold text-ink">{user?.displayName}</Text>
      <Text className="mb-8 text-muted">{user?.email}</Text>

      <Text className="mb-2 font-bold text-ink">Theme</Text>
      <View className="mb-2 flex-row gap-2">
        {options.map((o) => (
          <TouchableOpacity
            key={o.value}
            onPress={() => setColorScheme(o.value)}
            className="flex-1 items-center rounded-xl border border-line bg-card py-3"
          >
            <Text className="text-ink">{o.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text className="mb-8 text-muted">Current: {colorScheme}</Text>

      <TouchableOpacity
        onPress={logout}
        className="items-center rounded-xl bg-boss py-4"
      >
        <Text className="font-bold text-white">Logout</Text>
      </TouchableOpacity>
    </View>
  )
}
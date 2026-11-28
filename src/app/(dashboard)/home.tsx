import { Text, TouchableOpacity, View } from "react-native"
import { useAuth } from "@/hooks/useAuth"
import { logout } from "@/service/auth.service"

export default function Home() {
  const { user } = useAuth()

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-bg">
      <Text className="text-2xl font-bold text-ink">
        Welcome, {user?.displayName}
      </Text>
      <TouchableOpacity
        onPress={logout}
        className="rounded-xl bg-boss px-6 py-3"
      >
        <Text className="font-bold text-white">Logout</Text>
      </TouchableOpacity>
    </View>
  )
}
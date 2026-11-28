import { Text, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
import { useAuth } from "@/hooks/useAuth"

export default function AvatarButton() {
  const { user } = useAuth()
  const router = useRouter()
  const initial = (user?.displayName ?? user?.email ?? "?")
    .charAt(0)
    .toUpperCase()

  return (
    <TouchableOpacity
      onPress={() => router.push("/profile")}
      accessibilityLabel="Open profile"
      className="h-11 w-11 items-center justify-center rounded-full bg-primary"
    >
      <Text className="text-lg font-bold text-white">{initial}</Text>
    </TouchableOpacity>
  )
}
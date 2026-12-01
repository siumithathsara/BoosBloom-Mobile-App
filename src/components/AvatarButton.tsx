import { Text, TouchableOpacity } from "react-native"
import { useAuth } from "@/hooks/useAuth"
import { useMenu } from "@/hooks/useMenu"

export default function AvatarButton() {
  const { user } = useAuth()
  const { openMenu } = useMenu()
  const initial = (user?.displayName ?? user?.email ?? "?")
    .charAt(0)
    .toUpperCase()

  return (
    <TouchableOpacity
      onPress={openMenu}
      accessibilityLabel="Open menu"
      className="h-11 w-11 items-center justify-center rounded-full bg-primary"
    >
      <Text className="text-lg font-bold text-white">{initial}</Text>
    </TouchableOpacity>
  )
}
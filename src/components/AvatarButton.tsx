import { TouchableOpacity } from "react-native"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { useMenu } from "@/hooks/useMenu"
import Avatar from "@/components/Avatar"

export default function AvatarButton() {
  const { user } = useAuth()
  const { profile } = useGame()
  const { openMenu } = useMenu()

  return (
    <TouchableOpacity
      onPress={openMenu}
      accessibilityLabel="Open menu"
      className="h-11 w-11 items-center justify-center"
    >
      <Avatar
        name={profile?.name ?? user?.displayName ?? user?.email}
        photo={profile?.photo}
        size={44}
      />
    </TouchableOpacity>
  )
}
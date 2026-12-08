import { View } from "react-native"
import BellButton from "@/components/BellButton"
import AvatarButton from "@/components/AvatarButton"

export default function HeaderRight() {
  return (
    <View className="flex-row items-center">
      <View style={{ marginRight: 18 }}>
        <BellButton />
      </View>
      <AvatarButton />
    </View>
  )
}
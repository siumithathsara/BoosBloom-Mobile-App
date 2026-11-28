import { Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import AvatarButton from "@/components/AvatarButton"

type Props = { title: string; subtitle?: string }

export default function ScreenHeader({ title, subtitle }: Props) {
  const insets = useSafeAreaInsets()

  return (
    <View
      className="flex-row items-center justify-between px-5 pb-3"
      style={{ paddingTop: insets.top + 12 }}
    >
      <View className="flex-1">
        <Text className="text-3xl font-bold text-ink">{title}</Text>
        {subtitle ? <Text className="text-muted">{subtitle}</Text> : null}
      </View>
      <AvatarButton />
    </View>
  )
}
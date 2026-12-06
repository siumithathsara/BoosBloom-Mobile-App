import { Image, Text, View } from "react-native"

export default function Logo({
  size = 96,
  showName = true
}: {
  size?: number
  showName?: boolean
}) {
  return (
    <View className="items-center">
      <Image
        source={require("../../assets/images/logo.png")}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessibilityLabel="BossBloom logo"
      />
      {showName && (
        <Text className="mt-2 text-3xl font-bold text-primary">BossBloom</Text>
      )}
    </View>
  )
}
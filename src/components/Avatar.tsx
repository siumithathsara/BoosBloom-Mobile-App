import { Image, Text, View } from "react-native"

export default function Avatar({
  name,
  photo,
  size = 44
}: {
  name?: string | null
  photo?: string | null
  size?: number
}) {
  const initial = (name || "?").charAt(0).toUpperCase()

  if (photo) {
    return (
      <Image
        source={{ uri: photo }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    )
  }

  return (
    <View
      className="items-center justify-center bg-primary"
      style={{ width: size, height: size, borderRadius: size / 2 }}
    >
      <Text className="font-bold text-white" style={{ fontSize: size * 0.42 }}>
        {initial}
      </Text>
    </View>
  )
}
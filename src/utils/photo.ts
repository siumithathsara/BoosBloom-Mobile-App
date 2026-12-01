import { Alert, Linking } from "react-native"
import * as ImagePicker from "expo-image-picker"
import { ImageManipulator, SaveFormat } from "expo-image-manipulator"

const toDataUri = async (uri: string) => {
  const ctx = ImageManipulator.manipulate(uri)
  ctx.resize({ width: 256 })
  const ref = await ctx.renderAsync()
  const out = await ref.saveAsync({
    format: SaveFormat.JPEG,
    compress: 0.5,
    base64: true
  })
  const data = `data:image/jpeg;base64,${out.base64}`
  if (data.length > 200_000) throw new Error("photo-too-large")
  return data
}

export const pickPhoto = async (
  source: "camera" | "gallery"
): Promise<string | null> => {
  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8
  }

  let result: ImagePicker.ImagePickerResult

  if (source === "camera") {
    const perm = await ImagePicker.requestCameraPermissionsAsync()
    if (!perm.granted) {
      Alert.alert(
        "Camera permission needed",
        "Allow camera access in your phone settings to take a photo.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open settings", onPress: () => Linking.openSettings() }
        ]
      )
      return null
    }
    result = await ImagePicker.launchCameraAsync(options)
  } else {
    result = await ImagePicker.launchImageLibraryAsync(options)
  }

  if (result.canceled || !result.assets?.[0]) return null
  return toDataUri(result.assets[0].uri)
}
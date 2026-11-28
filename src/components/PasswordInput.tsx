import { useState } from "react"
import { TextInput, TextInputProps, TouchableOpacity, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"

export default function PasswordInput(props: TextInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <View className="mb-4 flex-row items-center rounded-xl border border-line bg-card px-4">
      <TextInput
        {...props}
        secureTextEntry={!visible}
        autoCapitalize="none"
        placeholderTextColor="#94A3B8"
        className="flex-1 py-3 text-ink"
      />
      <TouchableOpacity
        onPress={() => setVisible(!visible)}
        accessibilityLabel={visible ? "Hide password" : "Show password"}
        hitSlop={10}
      >
        <Ionicons
          name={visible ? "eye-off-outline" : "eye-outline"}
          size={22}
          color="#94A3B8"
        />
      </TouchableOpacity>
    </View>
  )
}
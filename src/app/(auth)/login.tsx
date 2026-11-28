import { useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native"
import { Link } from "expo-router"
import { login } from "@/service/auth.service"
import { useLoader } from "@/hooks/useLoader"
import { authErrorMessage } from "@/utils/authError"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { showLoader, hideLoader } = useLoader()

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing info", "Enter your email and password.")
      return
    }
    try {
      showLoader()
      await login(email.trim(), password)
    } catch (e: any) {
      Alert.alert("Login failed", authErrorMessage(e.code))
    } finally {
      hideLoader()
    }
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-bg"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24 }}
      >
        <Text className="text-4xl font-bold text-primary">BossBloom</Text>
        <Text className="mb-8 mt-1 text-muted">
          Defeat your deadlines. Grow your garden.
        </Text>

        <Text className="mb-1 text-ink">Email</Text>
        <TextInput
          className="mb-4 rounded-xl border border-line bg-card px-4 py-3 text-ink"
          placeholder="you@example.com"
          placeholderTextColor="#94A3B8"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text className="mb-1 text-ink">Password</Text>
        <TextInput
          className="mb-6 rounded-xl border border-line bg-card px-4 py-3 text-ink"
          placeholder="Your password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={handleLogin}
          className="items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">Login</Text>
        </TouchableOpacity>

        <View className="mt-6 flex-row justify-center">
          <Text className="text-muted">No account? </Text>
          <Link href="/register" className="font-bold text-primary">
            Register
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
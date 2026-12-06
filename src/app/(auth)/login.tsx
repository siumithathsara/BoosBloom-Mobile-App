import { useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native"
import { Link } from "expo-router"
import { login } from "@/service/auth.service"
import { useLoader } from "@/hooks/useLoader"
import { authErrorMessage } from "@/utils/authError"
import Logo from "@/components/Logo"
import AuthInput from "@/components/AuthInput"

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
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24 }}
      >
        <View className="mb-8">
          <Logo />
          <Text className="mt-1 text-center text-muted">
            Defeat your deadlines. Grow your garden.
          </Text>
        </View>

        <AuthInput
          label="Email"
          placeholder="you@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <AuthInput
          label="Password"
          placeholder="Your password"
          password
          value={password}
          onChangeText={setPassword}
        />

        <Link href="/forgot-password" asChild>
          <TouchableOpacity className="mb-6 h-11 justify-center self-end">
            <Text className="font-bold text-primary">Forgot password?</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity
          onPress={handleLogin}
          className="items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">Login</Text>
        </TouchableOpacity>

        <View className="mt-6 flex-row items-center justify-center">
          <Text className="text-muted">No account? </Text>
          <Link href="/register" asChild>
            <TouchableOpacity className="h-11 justify-center">
              <Text className="font-bold text-primary">Register</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
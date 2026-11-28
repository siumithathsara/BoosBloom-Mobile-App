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
import { register } from "@/service/auth.service"
import { useLoader } from "@/hooks/useLoader"
import { authErrorMessage } from "@/utils/authError"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const { showLoader, hideLoader } = useLoader()

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert("Missing info", "Fill in all the fields.")
      return
    }
    if (password !== confirm) {
      Alert.alert("Passwords don't match", "Re-enter your password.")
      return
    }
    try {
      showLoader()
      await register(name.trim(), email.trim(), password)
    } catch (e: any) {
      Alert.alert("Registration failed", authErrorMessage(e.code))
    } finally {
      hideLoader()
    }
  }

  const input = "mb-4 rounded-xl border border-line bg-card px-4 py-3 text-ink"

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-bg"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24 }}
      >
        <Text className="mb-8 text-3xl font-bold text-ink">Create account</Text>

        <Text className="mb-1 text-ink">Name</Text>
        <TextInput
          className={input}
          placeholder="Your name"
          placeholderTextColor="#94A3B8"
          value={name}
          onChangeText={setName}
        />

        <Text className="mb-1 text-ink">Email</Text>
        <TextInput
          className={input}
          placeholder="you@example.com"
          placeholderTextColor="#94A3B8"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text className="mb-1 text-ink">Password</Text>
        <TextInput
          className={input}
          placeholder="At least 6 characters"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text className="mb-1 text-ink">Confirm password</Text>
        <TextInput
          className="mb-6 rounded-xl border border-line bg-card px-4 py-3 text-ink"
          placeholder="Repeat password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
        />

        <TouchableOpacity
          onPress={handleRegister}
          className="items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">Register</Text>
        </TouchableOpacity>

        <View className="mt-6 flex-row justify-center">
          <Text className="text-muted">Already have an account? </Text>
          <Link href="/login" className="font-bold text-primary">
            Login
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
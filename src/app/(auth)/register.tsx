import Logo from "@/components/Logo"
import PasswordInput from "@/components/PasswordInput"
import { useLoader } from "@/hooks/useLoader"
import { register } from "@/service/auth.service"
import { authErrorMessage } from "@/utils/authError"
import { Link } from "expo-router"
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

  const input = "mb-4 rounded-xl border border-line/40 bg-card/60 px-4 py-3 text-ink"

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24 }}
      >
        <View className="mb-6">
          <Logo size={72} showName={false} />
          <Text className="mt-3 text-center text-3xl font-bold text-ink">
            Create account
          </Text>
        </View>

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
        <PasswordInput
          placeholder="At least 6 characters"
          value={password}
          onChangeText={setPassword}
        />

        <Text className="mb-1 text-ink">Confirm password</Text>
        <PasswordInput
          placeholder="Repeat password"
          value={confirm}
          onChangeText={setConfirm}
        />

        <TouchableOpacity
          onPress={handleRegister}
          className="mt-2 items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">Register</Text>
        </TouchableOpacity>

        <View className="mt-6 flex-row items-center justify-center">
          <Text className="text-muted">Already have an account? </Text>
          <Link href="/login" asChild>
            <TouchableOpacity>
              <Text className="font-bold text-primary">Login</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
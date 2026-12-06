import { useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity
} from "react-native"
import { useRouter } from "expo-router"
import { resetPassword } from "@/service/auth.service"
import { useLoader } from "@/hooks/useLoader"
import { authErrorMessage } from "@/utils/authError"
import AuthInput from "@/components/AuthInput"

export default function ForgotPassword() {
  const [email, setEmail] = useState("")
  const { showLoader, hideLoader } = useLoader()
  const router = useRouter()

  const handleSend = async () => {
    if (!email.trim()) {
      Alert.alert("Missing email", "Enter your email address.")
      return
    }
    try {
      showLoader()
      await resetPassword(email.trim())
      Alert.alert(
        "Check your inbox",
        "If an account exists for this email, we sent a reset link. Check your spam folder too.",
        [{ text: "OK", onPress: () => router.back() }]
      )
    } catch (e: any) {
      Alert.alert("Couldn't send email", authErrorMessage(e.code))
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
        <Text className="text-3xl font-bold text-ink">Forgot password?</Text>
        <Text className="mb-8 mt-2 text-muted">
          Enter your email and we'll send you a link to reset your password.
        </Text>

        <AuthInput
          label="Email"
          placeholder="you@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
          onPress={handleSend}
          className="mt-2 items-center rounded-xl bg-primary py-4"
        >
          <Text className="text-base font-bold text-white">Send reset link</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6 h-11 items-center justify-center"
        >
          <Text className="font-bold text-primary">Back to login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
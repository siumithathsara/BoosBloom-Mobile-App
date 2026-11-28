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
import Logo from "@/components/Logo"
import PasswordInput from "@/components/PasswordInput"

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
                <View className="mb-8">
                    <Logo />
                    <Text className="mt-1 text-center text-muted">
                        Defeat your deadlines. Grow your garden.
                    </Text>
                </View>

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
                <PasswordInput
                    placeholder="Your password"
                    value={password}
                    onChangeText={setPassword}
                />

                <Link href={"/forgot-password" as any} asChild>
                    <TouchableOpacity className="mb-6 self-end">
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
                        <TouchableOpacity>
                            <Text className="font-bold text-primary">Register</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

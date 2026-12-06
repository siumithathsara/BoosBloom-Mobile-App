import { Redirect, Stack } from "expo-router"
import { useAuth } from "@/hooks/useAuth"

export default function AuthLayout() {
  const { user, initializing } = useAuth()

  if (initializing) return null
  if (user) return <Redirect href="/home" />

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "transparent" }
      }}
    />
  )
}
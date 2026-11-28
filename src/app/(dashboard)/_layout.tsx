import { Redirect, Stack } from "expo-router"
import { useAuth } from "@/hooks/useAuth"

export default function DashboardLayout() {
  const { user, initializing } = useAuth()

  if (initializing) return null
  if (!user) return <Redirect href="/login" />

  return <Stack screenOptions={{ headerShown: false }} />
}
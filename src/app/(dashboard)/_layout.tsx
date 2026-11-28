import { Redirect, Tabs } from "expo-router"
import { useAuth } from "@/hooks/useAuth"

export default function DashboardLayout() {
  const { user, initializing } = useAuth()

  if (initializing) return null
  if (!user) return <Redirect href="/login" />

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: "Home" }} />
    </Tabs>
  )
}
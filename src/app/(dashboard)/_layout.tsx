import { Redirect, Tabs } from "expo-router"
import { useColorScheme } from "nativewind"
import { useAuth } from "@/hooks/useAuth"
import { palette } from "@/constants/theme"
import TabIcon from "@/components/TabIcon"

export default function DashboardLayout() {
  const { user, initializing } = useAuth()
  const { colorScheme } = useColorScheme()
  const c = palette[colorScheme ?? "light"]

  if (initializing) return null
  if (!user) return <Redirect href="/login" />

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.muted,
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.line }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabIcon name="home" color={color as string} />
        }}
      />
      <Tabs.Screen
        name="boss"
        options={{
          title: "Bosses",
          tabBarIcon: ({ color }) => <TabIcon name="boss" color={color as string} />
        }}
      />
      <Tabs.Screen
        name="focus"
        options={{
          title: "Focus",
          tabBarIcon: ({ color }) => <TabIcon name="focus" color={color as string} />
        }}
      />
      <Tabs.Screen
        name="garden"
        options={{
          title: "Garden",
          tabBarIcon: ({ color }) => <TabIcon name="garden" color={color as string} />
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <TabIcon name="profile" color={color as string} />
        }}
      />
    </Tabs>
  )
}
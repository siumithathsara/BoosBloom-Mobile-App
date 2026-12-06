import { Tabs } from "expo-router"
import { useColorScheme } from "nativewind"
import { palette } from "@/constants/theme"
import TabIcon from "@/components/TabIcon"

export default function TabsLayout() {
  const { colorScheme } = useColorScheme()
  const c = palette[colorScheme ?? "light"]

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: "transparent" },
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.muted,
        tabBarStyle: { backgroundColor: c.tab, borderTopColor: c.line }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabIcon name="home" color={color} />
        }}
      />
      <Tabs.Screen
        name="boss"
        options={{
          title: "Bosses",
          tabBarIcon: ({ color }) => <TabIcon name="boss" color={color} />
        }}
      />
      <Tabs.Screen
        name="focus"
        options={{
          title: "Focus",
          tabBarIcon: ({ color }) => <TabIcon name="focus" color={color} />
        }}
      />
      <Tabs.Screen
        name="garden"
        options={{
          title: "Garden",
          tabBarIcon: ({ color }) => <TabIcon name="garden" color={color} />
        }}
      />
    </Tabs>
  )
}
import { Redirect, Stack } from "expo-router"
import { View } from "react-native"
import { useAuth } from "@/hooks/useAuth"
import { MenuProvider } from "@/context/MenuContext"
import { AlertsProvider } from "@/context/AlertsContext"
import SideMenu from "@/components/SideMenu"

export default function DashboardLayout() {
  const { user, initializing } = useAuth()

  if (initializing) return null
  if (!user) return <Redirect href="/welcome" />

  return (
    <MenuProvider>
      <AlertsProvider>
        <View style={{ flex: 1 }}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: "transparent" }
            }}
          />
          <SideMenu />
        </View>
      </AlertsProvider>
    </MenuProvider>
  )
}
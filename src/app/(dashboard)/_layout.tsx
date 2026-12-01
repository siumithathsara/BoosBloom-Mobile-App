import { Redirect, Stack } from "expo-router"
import { View } from "react-native"
import { useAuth } from "@/hooks/useAuth"
import { MenuProvider } from "@/context/MenuContext"
import SideMenu from "@/components/SideMenu"

export default function DashboardLayout() {
  const { user, initializing } = useAuth()

  if (initializing) return null
  if (!user) return <Redirect href="/login" />

  return (
    <MenuProvider>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
        <SideMenu />
      </View>
    </MenuProvider>
  )
}
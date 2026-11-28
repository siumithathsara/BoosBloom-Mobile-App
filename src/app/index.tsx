import { ActivityIndicator, View } from "react-native"
import { Redirect } from "expo-router"
import { useAuth } from "@/hooks/useAuth"

export default function Index() {
  const { user, initializing } = useAuth()

  if (initializing) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <ActivityIndicator size="large" color="#10B981" />
      </View>
    )
  }

  return <Redirect href={user ? "/home" : "/login"} />
}
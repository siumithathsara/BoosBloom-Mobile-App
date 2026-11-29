import "../global.css"
import { Slot } from "expo-router"
import { View } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { useColorScheme } from "nativewind"
import { themes } from "@/constants/theme"
import { LoaderProvider } from "@/context/LoaderContext"
import { AuthProvider } from "@/context/AuthContext"

export default function RootLayout() {
  const { colorScheme } = useColorScheme()

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={themes[colorScheme ?? "light"]} className="flex-1 bg-bg">
        <LoaderProvider>
          <AuthProvider>
            <Slot />
          </AuthProvider>
        </LoaderProvider>
      </View>
    </GestureHandlerRootView>
  )
}
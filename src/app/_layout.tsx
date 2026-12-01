import "../global.css"
import { useEffect } from "react"
import { Slot } from "expo-router"
import { View } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useColorScheme } from "nativewind"
import { themes } from "@/constants/theme"
import { LoaderProvider } from "@/context/LoaderContext"
import { AuthProvider } from "@/context/AuthContext"
import { GameProvider } from "@/context/GameContext"

export default function RootLayout() {
  const { colorScheme, setColorScheme } = useColorScheme()

  useEffect(() => {
    AsyncStorage.getItem("theme")
      .then((v) => {
        if (v === "light" || v === "dark" || v === "system") setColorScheme(v)
      })
      .catch(() => {})
  }, [])

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={themes[colorScheme ?? "light"]} className="flex-1 bg-bg">
        <LoaderProvider>
          <AuthProvider>
            <GameProvider>
              <Slot />
            </GameProvider>
          </AuthProvider>
        </LoaderProvider>
      </View>
    </GestureHandlerRootView>
  )
}
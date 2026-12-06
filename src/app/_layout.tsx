import "../global.css"
import { useEffect } from "react"
import { Slot } from "expo-router"
import { StyleSheet, View } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { LinearGradient } from "expo-linear-gradient"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useColorScheme } from "nativewind"
import { palette, themes } from "@/constants/theme"
import { LoaderProvider } from "@/context/LoaderContext"
import { AuthProvider } from "@/context/AuthContext"
import { GameProvider } from "@/context/GameContext"
import { initNotifications } from "@/service/notify.service"

export default function RootLayout() {
  const { colorScheme, setColorScheme } = useColorScheme()
  const mode = colorScheme ?? "light"

  useEffect(() => {
    AsyncStorage.getItem("theme")
      .then((v) => {
        if (v === "light" || v === "dark" || v === "system") setColorScheme(v)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    initNotifications()
  }, [])

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={[{ flex: 1 }, themes[mode]]}>
        <LinearGradient
          colors={palette[mode].gradient}
          style={StyleSheet.absoluteFill}
        />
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
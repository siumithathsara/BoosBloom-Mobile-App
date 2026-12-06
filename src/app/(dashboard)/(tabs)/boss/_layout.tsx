import { Stack } from "expo-router"

export default function BossLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "transparent" }
      }}
    />
  )
}
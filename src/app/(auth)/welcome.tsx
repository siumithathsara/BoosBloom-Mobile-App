import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native"
import { useRouter } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Logo from "@/components/Logo"

export default function Welcome() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { width, height } = Dimensions.get("screen")

  return (
    <View style={{ flex: 1, backgroundColor: "#0E4430" }}>
      <Image
        source={require("../../../assets/images/welcome-bg.jpg")}
        style={{ position: "absolute", left: 0, top: 0, width, height }}
        resizeMode="cover"
      />

      <View
        className="flex-1 justify-between px-7"
        style={{ paddingTop: insets.top + 40, paddingBottom: insets.bottom + 28 }}
      >
        <View>
          <Logo size={76} showName={false} />
        </View>

        <View>
          <Text className="text-5xl font-bold text-white">BossBloom</Text>
          <Text className="mt-4 text-xl leading-7 text-white/90">
            Turn every deadline into a boss. Grow a garden with every focus
            session.
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/register")}
            className="mt-8 items-center rounded-2xl bg-white py-4"
          >
            <Text className="text-lg font-bold text-[#0E6B47]">Get started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/login")}
            className="mt-3 items-center rounded-2xl border border-white/50 py-4"
          >
            <Text className="text-lg font-bold text-white">
              I already have an account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
import Avatar from "@/components/Avatar"
import ShopIcon from "@/components/ShopIcon"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { useMenu } from "@/hooks/useMenu"
import { logout } from "@/service/auth.service"
import { levelTitle } from "@/utils/xp"
import { useRouter } from "expo-router"
import { useEffect } from "react"
import {
    Alert,
    BackHandler,
    Pressable,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from "react-native"
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming
} from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Svg, { Circle, Path } from "react-native-svg"

const UserIcon = ({ color }: { color: string }) => (
    <Svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <Circle cx={12} cy={7} r={4} />
    </Svg>
)

const OutIcon = ({ color }: { color: string }) => (
    <Svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <Path d="M16 17l5-5-5-5" />
        <Path d="M21 12H9" />
    </Svg>
)

const Row = ({
    icon,
    label,
    onPress,
    danger
}: {
    icon: React.ReactNode
    label: string
    onPress: () => void
    danger?: boolean
}) => (
    <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        className="mb-1 h-14 flex-row items-center rounded-2xl px-4"
    >
        {icon}
        <Text
            className={`ml-4 text-base font-bold ${danger ? "text-boss" : "text-ink"}`}
        >
            {label}
        </Text>
    </TouchableOpacity>
)

export default function SideMenu() {
    const { open, closeMenu } = useMenu()
    const { user } = useAuth()
    const { profile } = useGame()
    const router = useRouter()
    const insets = useSafeAreaInsets()
    const { width } = useWindowDimensions()
    const panelW = Math.min(width * 0.78, 320)

    const progress = useSharedValue(0)

    useEffect(() => {
        progress.value = withTiming(open ? 1 : 0, { duration: 250 })
    }, [open])

    useEffect(() => {
        if (!open) return
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            closeMenu()
            return true
        })
        return () => sub.remove()
    }, [open])

    const panelStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: (progress.value - 1) * panelW }]
    }))
    const backdropStyle = useAnimatedStyle(() => ({
        opacity: progress.value * 0.5
    }))

    const go = (path: string) => {
        closeMenu()
        router.push(path as any)
    }

    const signOut = () =>
        Alert.alert("Sign out?", "You can log back in any time.", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Sign out",
                style: "destructive",
                onPress: () => {
                    closeMenu()
                    logout()
                }
            }
        ])

    const name = profile?.name ?? user?.displayName ?? "Hero"

    return (
        <View
            pointerEvents={open ? "auto" : "none"}
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 100,
                elevation: 100
            }}
        >
            <Animated.View
                style={[
                    { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "#000" },
                    backdropStyle
                ]}
            >
                <Pressable style={{ flex: 1 }} onPress={closeMenu} />
            </Animated.View>

            <Animated.View
                       className="border-r border-line/40 bg-solid"
                style={[
                    {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        bottom: 0,
                        width: panelW,
                        paddingTop: insets.top + 16,
                        paddingBottom: insets.bottom + 16
                    },
                    panelStyle
                ]}
            >
                <View className="border-b border-line/40 px-5 pb-5">
                    <Avatar name={name} photo={profile?.photo} size={64} />
                    <Text className="mt-3 text-xl font-bold text-ink">{name}</Text>
                    <Text className="text-muted">{user?.email}</Text>
                    {profile && (
                        <Text className="mt-1 font-bold text-xp">
                            Level {profile.level} · {levelTitle(profile.level)}
                        </Text>
                    )}
                </View>

                <View className="flex-1 px-3 pt-4">
                    <Row
                        icon={<UserIcon color="#10B981" />}
                        label="Profile & settings"
                        onPress={() => go("/profile")}
                    />
                    <Row
                        icon={<ShopIcon size={26} />}
                        label="Garden shop"
                        onPress={() => go("/shop")}
                    />
                </View>

                <View className="border-t border-line/40 px-3 pt-3">
                    <Row
                        icon={<OutIcon color="#F43F5E" />}
                        label="Sign out"
                        onPress={signOut}
                        danger
                    />
                    <Text className="mt-2 text-center text-muted">Version 1.0.0</Text>
                </View>
            </Animated.View>
        </View>
    )
}
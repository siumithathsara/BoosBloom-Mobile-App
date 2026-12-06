import GardenWorld, { clampPos, treeKind } from "@/components/GardenWorld"
import ScreenHeader from "@/components/ScreenHeader"
import ShopIcon from "@/components/ShopIcon"
import TreeSprite from "@/components/TreeSprite"
import { boundsFor, levelOf } from "@/constants/garden"
import { DECOR, FenceStyle, isDecor } from "@/constants/shop"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import {
    deleteTree,
    getTrees,
    placeTree,
    unplaceTree
} from "@/service/tree.service"
import { Tree as TreeData } from "@/types"
import * as Haptics from "expo-haptics"
import { useFocusEffect, useRouter } from "expo-router"
import { useCallback, useState } from "react"
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native"

export default function Garden() {
  const { user } = useAuth()
  const { profile } = useGame()
  const router = useRouter()
  const [trees, setTrees] = useState<TreeData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const [trayId, setTrayId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const level = levelOf(profile?.gardenLevel)

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError("")
      const b = boundsFor(level)
      const list = await getTrees(user.uid)
      const fixed = await Promise.all(
        list.map(async (t) => {
          if (t.x == null || t.y == null) {
            if (t.status === "withered") {
              const p = {
                x: b.minX + Math.random() * (b.maxX - b.minX),
                y: b.minY + Math.random() * (b.maxY - b.minY)
              }
              await placeTree(user.uid, t.id, p.x, p.y)
              return { ...t, ...p }
            }
            return t
          }
         
          const p = clampPos(t.x, t.y, level)
          if (p.x !== t.x || p.y !== t.y) {
            await placeTree(user.uid, t.id, p.x, p.y)
            return { ...t, ...p }
          }
          return t
        })
      )
      setTrees(fixed)
    } catch {
      setError("Couldn't load your garden.")
    } finally {
      setLoading(false)
    }
  }, [user, level])

  useFocusEffect(
    useCallback(() => {
      load()
    }, [load])
  )

  const isPlaced = (t: TreeData) => t.x != null && t.y != null
  const placed = trees.filter(isPlaced)
  const tray = trees.filter((t) => t.status === "grown" && !isPlaced(t))
  const grownCount = trees.filter(
    (t) => t.status === "grown" && !isDecor(t.type)
  ).length
  const witheredCount = trees.filter((t) => t.status === "withered").length
  const selected = trees.find((t) => t.id === selectedId && isPlaced(t))
  const fence = (profile?.fenceStyle ?? "wood") as FenceStyle

  const save = async (id: string, x: number, y: number) => {
    setTrees((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)))
    try {
      await placeTree(user!.uid, id, x, y)
    } catch {
      Alert.alert("Error", "Couldn't save the position.")
      load()
    }
  }

  const onTapGround = (px: number, py: number) => {
    if (trayId) {
      const p = clampPos(px, py, level)
      const id = trayId
      setTrayId(null)
      save(id, p.x, p.y)
    } else {
      setSelectedId(null)
    }
  }

  const onTapTree = (t: TreeData) => {
    setTrayId(null)
    setSelectedId((prev) => (prev === t.id ? null : t.id))
  }

  const toTray = async () => {
    if (!selectedId) return
    const id = selectedId
    setSelectedId(null)
    setTrees((prev) =>
      prev.map((t) => (t.id === id ? { ...t, x: null, y: null } : t))
    )
    try {
      await unplaceTree(user!.uid, id)
    } catch {
      Alert.alert("Error", "Couldn't move it.")
      load()
    }
  }

  const clearSelected = async () => {
    if (!selectedId) return
    const id = selectedId
    setSelectedId(null)
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    setTrees((prev) => prev.filter((t) => t.id !== id))
    try {
      await deleteTree(user!.uid, id)
    } catch {
      Alert.alert("Error", "Couldn't clear the tree.")
      load()
    }
  }

  const label = (t: TreeData) =>
    isDecor(t.type) ? DECOR[t.type].name : `${t.minutes} min`

  const btn = "h-11 flex-1 items-center justify-center rounded-xl"

  return (
    <View className="flex-1">
      <ScreenHeader
        title="Garden"
        subtitle={`${grownCount} trees grown · ${witheredCount} withered`}
      />

      {loading ? (
        <ActivityIndicator className="mt-10" size="large" color="#10B981" />
      ) : error ? (
        <View className="items-center px-5 pt-10">
          <Text className="mb-3 text-muted">{error}</Text>
          <TouchableOpacity
            onPress={load}
            className="h-11 justify-center rounded-xl border border-line/40 px-6"
          >
            <Text className="font-bold text-ink">Try again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View
            className="flex-1"
            onLayout={(e) => {
              const { width, height } = e.nativeEvent.layout
              setSize((p) =>
                p && p.w === width && p.h === height ? p : { w: width, h: height }
              )
            }}
          >
            {size && (
              <GardenWorld
                width={size.w}
                height={size.h}
                trees={placed}
                selectedId={selectedId}
                fence={fence}
                level={level}
                onTapTree={onTapTree}
                onMoveTree={(t, x, y) => save(t.id, x, y)}
                onTapGround={onTapGround}
              />
            )}
            <TouchableOpacity
              onPress={() => router.push("/shop" as any)}
              className="absolute right-3 top-3 h-12 flex-row items-center gap-2 rounded-full border border-line/40 bg-card/60 pl-2 pr-4"
            >
              <ShopIcon size={30} />
              <Text className="font-bold text-ink">Shop</Text>
              <Text className="font-bold text-gold">{profile?.coins ?? 0}</Text>
            </TouchableOpacity>
          </View>

          <View className="border-t border-line/40 bg-card/60 px-4 py-3">
            {selected ? (
              <View>
                <Text className="mb-2 font-bold text-ink">
                  {selected.status === "withered"
                    ? "Withered tree"
                    : isDecor(selected.type)
                      ? DECOR[selected.type].name
                      : `Tree · ${selected.minutes} min`}
                </Text>
                <View className="flex-row gap-2">
                  {selected.status === "withered" ? (
                    <TouchableOpacity
                      onPress={clearSelected}
                      className={`${btn} bg-boss`}
                    >
                      <Text className="font-bold text-white">Clear tree</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={toTray}
                      className={`${btn} border border-line/40`}
                    >
                      <Text className="font-bold text-ink">Send to tray</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    onPress={() => setSelectedId(null)}
                    className="h-11 items-center justify-center px-3"
                  >
                    <Text className="text-muted">Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : trayId ? (
              <View className="flex-row items-center justify-between">
                <Text className="flex-1 text-ink">
                  Tap inside the fence to place it.
                </Text>
                <TouchableOpacity
                  onPress={() => setTrayId(null)}
                  className="h-11 justify-center px-3"
                >
                  <Text className="font-bold text-primary">Cancel</Text>
                </TouchableOpacity>
              </View>
            ) : tray.length === 0 ? (
              <Text className="text-muted">
                {trees.length === 0
                  ? "Finish a focus session to grow your first tree."
                  : "Hold a tree, then drag to move it. Tap a tree to select it."}
              </Text>
            ) : (
              <View>
                <Text className="mb-2 text-muted">
                  In your tray ({tray.length}). Tap one, then tap the garden.
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {tray.map((t) => (
                    <TouchableOpacity
                      key={t.id}
                      onPress={() => {
                        setSelectedId(null)
                        setTrayId(t.id)
                      }}
                      className="mr-3 items-center rounded-2xl border border-line/40 bg-bg p-2"
                    >
                      <TreeSprite kind={treeKind(t)} size={52} />
                      <Text className="text-muted">{label(t)}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>
        </>
      )}
    </View>
  )
}
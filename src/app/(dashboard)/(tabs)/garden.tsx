import { useCallback, useState } from "react"
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native"
import { useFocusEffect } from "expo-router"
import * as Haptics from "expo-haptics"
import { useAuth } from "@/hooks/useAuth"
import {
  deleteTree,
  getTrees,
  placeTree,
  unplaceTree
} from "@/service/tree.service"
import { Tree as TreeData } from "@/types"
import ScreenHeader from "@/components/ScreenHeader"
import TreeSprite from "@/components/TreeSprite"
import GardenWorld, { clampPos, treeKind } from "@/components/GardenWorld"

const randPos = () => ({
  x: 0.16 + Math.random() * 0.68,
  y: 0.45 + Math.random() * 0.4
})

export default function Garden() {
  const { user } = useAuth()
  const [trees, setTrees] = useState<TreeData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const [trayId, setTrayId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError("")
      const list = await getTrees(user.uid)
      const fixed = await Promise.all(
        list.map(async (t) => {
          if (t.x == null || t.y == null) {
            if (t.status === "withered") {
              const p = randPos()
              await placeTree(user.uid, t.id, p.x, p.y)
              return { ...t, ...p }
            }
            return t
          }
         
          const p = clampPos(t.x, t.y)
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
  }, [user])

  useFocusEffect(
    useCallback(() => {
      load()
    }, [load])
  )

  const isPlaced = (t: TreeData) => t.x != null && t.y != null
  const placed = trees.filter(isPlaced)
  const tray = trees.filter((t) => t.status === "grown" && !isPlaced(t))
  const grownCount = trees.filter((t) => t.status === "grown").length
  const witheredCount = trees.filter((t) => t.status === "withered").length
  const selected = trees.find((t) => t.id === selectedId && isPlaced(t))

  const save = async (id: string, x: number, y: number) => {
    setTrees((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)))
    try {
      await placeTree(user!.uid, id, x, y)
    } catch {
      Alert.alert("Error", "Couldn't save the tree position.")
      load()
    }
  }

  const onTapGround = (px: number, py: number) => {
    if (trayId) {
      const p = clampPos(px, py)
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
      Alert.alert("Error", "Couldn't move the tree.")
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

  const btn = "h-11 flex-1 items-center justify-center rounded-xl"

  return (
    <View className="flex-1 bg-bg">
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
            className="h-11 justify-center rounded-xl border border-line px-6"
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
                onTapTree={onTapTree}
                onMoveTree={(t, x, y) => save(t.id, x, y)}
                onTapGround={onTapGround}
              />
            )}
          </View>

          <View className="border-t border-line bg-card px-4 py-3">
            {selected ? (
              <View>
                <Text className="mb-2 font-bold text-ink">
                  {selected.status === "withered"
                    ? "Withered tree"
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
                      className={`${btn} border border-line`}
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
                  Tap inside the fence to plant your tree.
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
                  New trees ({tray.length}). Tap one, then tap the garden.
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {tray.map((t) => (
                    <TouchableOpacity
                      key={t.id}
                      onPress={() => {
                        setSelectedId(null)
                        setTrayId(t.id)
                      }}
                      className="mr-3 items-center rounded-2xl border border-line bg-bg p-2"
                    >
                      <TreeSprite kind={treeKind(t)} size={52} />
                      <Text className="text-muted">{t.minutes} min</Text>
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
import { useCallback, useState } from "react"
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions
} from "react-native"
import { useFocusEffect } from "expo-router"
import { useAuth } from "@/hooks/useAuth"
import {
  clearWithered,
  deleteTree,
  getTrees,
  placeTree,
  unplaceTree
} from "@/service/tree.service"
import { Tree as TreeData } from "@/types"
import ScreenHeader from "@/components/ScreenHeader"
import TreeSvg, { TreeKind } from "@/components/Tree"

const COLS = 4
const ROWS = 5

const kindOf = (t: TreeData): TreeKind =>
  t.status === "withered" ? "wilt" : t.type === "round" ? "big" : t.type

export default function Garden() {
  const { user } = useAuth()
  const { width } = useWindowDimensions()
  const [trees, setTrees] = useState<TreeData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError("")
      setTrees(await getTrees(user.uid))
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

  const grown = trees.filter((t) => t.status === "grown")
  const placed = grown.filter((t) => t.row !== null && t.col !== null)
  const tray = grown.filter((t) => t.row === null)
  const withered = trees.filter((t) => t.status === "withered")
  const spots = new Map(placed.map((t) => [`${t.row}-${t.col}`, t]))

  const cell = Math.floor((width - 40 - 16) / COLS)

  const place = async (row: number, col: number) => {
    if (!user || !selectedId) return
    const id = selectedId
    setSelectedId(null)
    setTrees((prev) => prev.map((t) => (t.id === id ? { ...t, row, col } : t)))
    try {
      await placeTree(user.uid, id, row, col)
    } catch {
      Alert.alert("Error", "Couldn't place the tree.")
      load()
    }
  }

  const unplace = (tree: TreeData) => {
    Alert.alert("Move tree?", "Send this tree back to your tray?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Move",
        onPress: async () => {
          setTrees((prev) =>
            prev.map((t) =>
              t.id === tree.id ? { ...t, row: null, col: null } : t
            )
          )
          try {
            await unplaceTree(user!.uid, tree.id)
          } catch {
            Alert.alert("Error", "Couldn't move the tree.")
            load()
          }
        }
      }
    ])
  }

  const onCell = (row: number, col: number) => {
    const existing = spots.get(`${row}-${col}`)
    if (existing) unplace(existing)
    else if (selectedId) place(row, col)
  }

  const clearOne = (tree: TreeData) => {
    Alert.alert("Clear tree?", "Remove this withered tree.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          setTrees((prev) => prev.filter((t) => t.id !== tree.id))
          try {
            await deleteTree(user!.uid, tree.id)
          } catch {
            Alert.alert("Error", "Couldn't clear the tree.")
            load()
          }
        }
      }
    ])
  }

  const clearAll = () => {
    Alert.alert("Clear all?", `Remove all ${withered.length} withered trees.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear all",
        style: "destructive",
        onPress: async () => {
          const ids = withered.map((t) => t.id)
          setTrees((prev) => prev.filter((t) => t.status !== "withered"))
          try {
            await clearWithered(user!.uid, ids)
          } catch {
            Alert.alert("Error", "Couldn't clear the trees.")
            load()
          }
        }
      }
    ])
  }

  return (
    <View className="flex-1 bg-bg">
      <ScreenHeader
        title="Garden"
        subtitle={`${grown.length} trees grown`}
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
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          {trees.length === 0 && (
            <Text className="mb-4 text-center text-muted">
              Finish a focus session to grow your first tree.
            </Text>
          )}

          {/* Grid */}
          <View className="rounded-2xl border border-line bg-card p-2">
            {Array.from({ length: ROWS }).map((_, r) => (
              <View key={r} className="flex-row">
                {Array.from({ length: COLS }).map((__, c) => {
                  const tree = spots.get(`${r}-${c}`)
                  return (
                    <TouchableOpacity
                      key={c}
                      onPress={() => onCell(r, c)}
                      activeOpacity={0.7}
                      style={{ width: cell, height: cell }}
                      className={`items-center justify-center rounded-xl border border-dashed ${
                        !tree && selectedId
                          ? "border-primary"
                          : "border-line"
                      }`}
                    >
                      {tree && <TreeSvg kind={kindOf(tree)} size={cell * 0.7} />}
                    </TouchableOpacity>
                  )
                })}
              </View>
            ))}
          </View>

          {/* Tray */}
          <Text className="mb-2 mt-6 text-lg font-bold text-ink">
            Tray ({tray.length})
          </Text>
          {tray.length === 0 ? (
            <Text className="text-muted">
              No new trees. Complete a focus session to grow one.
            </Text>
          ) : (
            <>
              <Text className="mb-2 text-muted">
                Tap a tree, then tap an empty spot in the garden.
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {tray.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    onPress={() =>
                      setSelectedId(selectedId === t.id ? null : t.id)
                    }
                    className={`mr-3 items-center rounded-2xl border-2 bg-card p-2 ${
                      selectedId === t.id ? "border-primary" : "border-line"
                    }`}
                  >
                    <TreeSvg kind={kindOf(t)} size={64} />
                    <Text className="text-muted">{t.minutes} min</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}

      
          {withered.length > 0 && (
            <>
              <View className="mb-2 mt-6 flex-row items-center justify-between">
                <Text className="text-lg font-bold text-boss">
                  Withered ({withered.length})
                </Text>
                <TouchableOpacity
                  onPress={clearAll}
                  className="h-11 justify-center px-2"
                >
                  <Text className="font-bold text-boss">Clear all</Text>
                </TouchableOpacity>
              </View>
              <Text className="mb-2 text-muted">
                These trees withered. Tap one to clear it.
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {withered.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    onPress={() => clearOne(t)}
                    className="mr-3 items-center rounded-2xl border border-boss bg-card p-2"
                  >
                    <TreeSvg kind="wilt" size={56} />
                    <Text className="text-muted">{t.minutes} min</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}
        </ScrollView>
      )}
    </View>
  )
}
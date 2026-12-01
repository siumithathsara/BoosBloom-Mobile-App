import { collection, doc, runTransaction } from "firebase/firestore"
import { db } from "./firebase"
import { DECOR, DecorKind, FENCES, FenceStyle } from "@/constants/shop"
import { GARDEN_LEVELS, MAX_GARDEN_LEVEL, levelOf } from "@/constants/garden"

export const buyDecor = (uid: string, kind: DecorKind) =>
  runTransaction(db, async (tx) => {
    const userRef = doc(db, "users", uid)
    const snap = await tx.get(userRef)
    const coins: number = snap.data()?.coins ?? 0
    const price = DECOR[kind].price
    if (coins < price) throw new Error("not-enough-coins")

    tx.update(userRef, { coins: coins - price })
    tx.set(doc(collection(db, "users", uid, "trees")), {
      type: kind,
      status: "grown",
      minutes: 0,
      x: null,
      y: null,
      createdAt: new Date().toISOString()
    })
  })

export const chooseFence = (uid: string, style: FenceStyle) =>
  runTransaction(db, async (tx) => {
    const userRef = doc(db, "users", uid)
    const snap = await tx.get(userRef)
    const data = snap.data() ?? {}
    const owned: string[] = data.fences ?? ["wood"]

    if (owned.includes(style)) {
      tx.update(userRef, { fenceStyle: style })
      return
    }

    if (levelOf(data.gardenLevel) < FENCES[style].minLevel) {
      throw new Error("level-too-low")
    }

    const coins: number = data.coins ?? 0
    const price = FENCES[style].price
    if (coins < price) throw new Error("not-enough-coins")

    tx.update(userRef, {
      coins: coins - price,
      fences: [...owned, style],
      fenceStyle: style
    })
  })

export const upgradeGarden = (uid: string) =>
  runTransaction(db, async (tx) => {
    const userRef = doc(db, "users", uid)
    const snap = await tx.get(userRef)
    const data = snap.data() ?? {}
    const level = levelOf(data.gardenLevel)
    if (level >= MAX_GARDEN_LEVEL) throw new Error("max-level")

    const next = GARDEN_LEVELS[level] 
    const coins: number = data.coins ?? 0
    if (coins < next.price) throw new Error("not-enough-coins")

    tx.update(userRef, { coins: coins - next.price, gardenLevel: level + 1 })
  })
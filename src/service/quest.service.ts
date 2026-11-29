import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where
} from "firebase/firestore"
import { db } from "./firebase"
import { Quest } from "@/types"
import { questXp } from "@/utils/xp"

const questsRef = (uid: string) => collection(db, "users", uid, "quests")
const questDoc = (uid: string, id: string) =>
  doc(db, "users", uid, "quests", id)

export const getQuests = async (uid: string, bossId: string) => {
  const snap = await getDocs(
    query(questsRef(uid), where("bossId", "==", bossId))
  )
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as Quest)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export const getOpenQuests = async (uid: string) => {
  const snap = await getDocs(
    query(questsRef(uid), where("isComplete", "==", false))
  )
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Quest)
}

export const getQuest = async (uid: string, id: string) => {
  const snap = await getDoc(questDoc(uid, id))
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Quest) : null
}

export const createQuest = (
  uid: string,
  bossId: string,
  title: string,
  minutes: number
) =>
  addDoc(questsRef(uid), {
    title,
    bossId,
    minutes,
    damage: minutes,
    xpReward: questXp(minutes),
    isComplete: false,
    createdAt: new Date().toISOString()
  })

export const updateQuest = (
  uid: string,
  id: string,
  title: string,
  minutes: number
) =>
  updateDoc(questDoc(uid, id), {
    title,
    minutes,
    damage: minutes,
    xpReward: questXp(minutes)
  })

export const deleteQuest = (uid: string, id: string) =>
  deleteDoc(questDoc(uid, id))
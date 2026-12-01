import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
  writeBatch
} from "firebase/firestore"
import { db } from "./firebase"
import { Boss } from "@/types"
import { bossMaxHp } from "@/utils/xp"

const bossesRef = (uid: string) => collection(db, "users", uid, "bosses")
const bossDoc = (uid: string, id: string) => doc(db, "users", uid, "bosses", id)

export const getBosses = async (uid: string) => {
  const snap = await getDocs(query(bossesRef(uid), orderBy("dueDate", "asc")))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Boss)
}

export const getBoss = async (uid: string, id: string) => {
  const snap = await getDoc(bossDoc(uid, id))
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Boss) : null
}

export const createBoss = (
  uid: string,
  title: string,
  dueDate: string,
  hours: number
) => {
  const maxHp = bossMaxHp(hours)
  return addDoc(bossesRef(uid), {
    title,
    dueDate,
    maxHp,
    hp: maxHp,
    status: "active",
    createdAt: new Date().toISOString()
  })
}

export const updateBoss = (
  uid: string,
  boss: Boss,
  title: string,
  dueDate: string,
  hours: number
) => {
  const maxHp = bossMaxHp(hours)
  const done = boss.maxHp - boss.hp 
  const hp = Math.max(maxHp - done, 0)
  return updateDoc(bossDoc(uid, boss.id), { title, dueDate, maxHp, hp })
}

export const deleteBoss = async (uid: string, id: string) => {
  const quests = await getDocs(
    query(collection(db, "users", uid, "quests"), where("bossId", "==", id))
  )
  const batch = writeBatch(db)
  quests.docs.forEach((d) => batch.delete(d.ref))
  batch.delete(bossDoc(uid, id))
  await batch.commit()
}
export const watchBosses = (
  uid: string,
  onData: (b: Boss[]) => void,
  onError: () => void
) =>
  onSnapshot(
    query(bossesRef(uid), orderBy("dueDate", "asc")),
    (snap) =>
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Boss)),
    () => onError()
  )
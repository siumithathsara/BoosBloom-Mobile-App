import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  writeBatch
} from "firebase/firestore"
import { db } from "./firebase"
import { Tree } from "@/types"

const treesRef = (uid: string) => collection(db, "users", uid, "trees")
const treeDoc = (uid: string, id: string) => doc(db, "users", uid, "trees", id)

export const getTrees = async (uid: string) => {
  const snap = await getDocs(treesRef(uid))
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as Tree)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export const placeTree = (uid: string, id: string, row: number, col: number) =>
  updateDoc(treeDoc(uid, id), { row, col })

export const unplaceTree = (uid: string, id: string) =>
  updateDoc(treeDoc(uid, id), { row: null, col: null })

export const deleteTree = (uid: string, id: string) =>
  deleteDoc(treeDoc(uid, id))

export const clearWithered = async (uid: string, ids: string[]) => {
  const batch = writeBatch(db)
  ids.forEach((id) => batch.delete(treeDoc(uid, id)))
  await batch.commit()
}
import { doc, onSnapshot, updateDoc } from "firebase/firestore"
import { updateProfile } from "firebase/auth"
import { auth, db } from "./firebase"
import { UserProfile } from "@/types"

export const watchProfile = (
  uid: string,
  onData: (p: UserProfile | null) => void,
  onError: () => void
) =>
  onSnapshot(
    doc(db, "users", uid),
    (snap) => onData(snap.exists() ? (snap.data() as UserProfile) : null),
    () => onError()
  )

export const saveName = async (uid: string, name: string) => {
  await updateDoc(doc(db, "users", uid), { name })
  if (auth.currentUser) await updateProfile(auth.currentUser, { displayName: name })
}

export const savePhoto = (uid: string, photo: string | null) =>
  updateDoc(doc(db, "users", uid), { photo })
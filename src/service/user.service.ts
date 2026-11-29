import { doc, onSnapshot } from "firebase/firestore"
import { db } from "./firebase"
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
import { createContext, ReactNode, useEffect, useState } from "react"
import { onAuthStateChanged, User } from "firebase/auth"
import { auth } from "@/service/firebase"

interface AuthContextType {
  user: User | null
  initializing: boolean
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  initializing: true
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setInitializing(false)
    })
    return unsubscribe
  }, [])

  return (
    <AuthContext.Provider value={{ user, initializing }}>
      {children}
    </AuthContext.Provider>
  )
}
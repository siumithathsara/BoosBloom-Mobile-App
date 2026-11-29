import { createContext, ReactNode, useEffect, useState } from "react"
import { useAuth } from "@/hooks/useAuth"
import { watchProfile } from "@/service/user.service"
import { UserProfile } from "@/types"

interface GameContextType {
  profile: UserProfile | null
  loading: boolean
  error: string
}

export const GameContext = createContext<GameContextType>({
  profile: null,
  loading: true,
  error: ""
})

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!user) {
      setProfile(null)
      setError("")
      setLoading(false)
      return
    }
    setLoading(true)
    const unsubscribe = watchProfile(
      user.uid,
      (p) => {
        setProfile(p)
        setError("")
        setLoading(false)
      },
      () => {
        setError("Couldn't load your stats.")
        setLoading(false)
      }
    )
    return unsubscribe
  }, [user?.uid])

  return (
    <GameContext.Provider value={{ profile, loading, error }}>
      {children}
    </GameContext.Provider>
  )
}
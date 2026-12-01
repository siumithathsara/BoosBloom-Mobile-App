import {
  createContext,
  ReactNode,
  useEffect,
  useMemo,
  useState
} from "react"
import { AppState } from "react-native"
import { useAuth } from "@/hooks/useAuth"
import { useGame } from "@/hooks/useGame"
import { watchBosses } from "@/service/boss.service"
import { Boss } from "@/types"
import { AppAlert, buildAlerts } from "@/utils/alerts"
import { todayStr } from "@/utils/xp"

interface AlertsContextType {
  alerts: AppAlert[]
}

export const AlertsContext = createContext<AlertsContextType>({ alerts: [] })

export const AlertsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const { profile } = useGame()
  const [bosses, setBosses] = useState<Boss[]>([])
  const [day, setDay] = useState(todayStr())

  useEffect(() => {
    if (!user) {
      setBosses([])
      return
    }
    return watchBosses(user.uid, setBosses, () => {})
  }, [user?.uid])

  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => {
      if (s === "active") setDay(todayStr())
    })
    return () => sub.remove()
  }, [])

  const alerts = useMemo(
    () => buildAlerts(bosses, profile),
    [bosses, profile, day]
  )

  return (
    <AlertsContext.Provider value={{ alerts }}>
      {children}
    </AlertsContext.Provider>
  )
}
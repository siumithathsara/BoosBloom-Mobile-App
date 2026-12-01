import { useContext } from "react"
import { AlertsContext } from "@/context/AlertsContext"

export const useAlerts = () => useContext(AlertsContext)
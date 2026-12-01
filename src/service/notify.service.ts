import { Platform } from "react-native"
import * as Notifications from "expo-notifications"
import AsyncStorage from "@react-native-async-storage/async-storage"

const CHANNEL = "reminders"
const DAILY_ID = "daily-study"
const DAILY_KEY = "dailyReminder"

export const initNotifications = async () => {
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: false,
        shouldSetBadge: false
      })
    })
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync(CHANNEL, {
        name: "Reminders",
        importance: Notifications.AndroidImportance.HIGH
      })
    }
  } catch {}
}

export const ensurePermission = async () => {
  try {
    const cur = await Notifications.getPermissionsAsync()
    if (cur.granted) return true
    if (!cur.canAskAgain) return false
    const req = await Notifications.requestPermissionsAsync()
    return req.granted
  } catch {
    return false
  }
}

const at = (dueDate: string, offsetDays: number, hour: number) => {
  const [y, m, d] = dueDate.split("-").map(Number)
  return new Date(y, m - 1, d + offsetDays, hour, 0, 0)
}

export const cancelBossReminders = async (bossId: string) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(`boss-${bossId}-1d`)
    await Notifications.cancelScheduledNotificationAsync(`boss-${bossId}-0d`)
  } catch {}
}

export const scheduleBossReminders = async (boss: {
  id: string
  title: string
  dueDate: string
}) => {
  try {
    await cancelBossReminders(boss.id)
    if (!(await ensurePermission())) return

    const plan = [
      {
        id: `boss-${boss.id}-1d`,
        date: at(boss.dueDate, -1, 9),
        body: `"${boss.title}" is due tomorrow. Time to fight the boss!`
      },
      {
        id: `boss-${boss.id}-0d`,
        date: at(boss.dueDate, 0, 8),
        body: `"${boss.title}" is due today. Give it everything you've got!`
      }
    ]

    for (const p of plan) {
      if (p.date.getTime() <= Date.now()) continue
      await Notifications.scheduleNotificationAsync({
        identifier: p.id,
        content: { title: "Boss deadline", body: p.body },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: p.date,
          channelId: CHANNEL
        }
      })
    }
  } catch {}
}

export const getDailyReminder = async () => {
  try {
    return (await AsyncStorage.getItem(DAILY_KEY)) === "1"
  } catch {
    return false
  }
}

// true = සාර්ථකයි, false = notifications permission නෑ
export const setDailyReminder = async (on: boolean) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(DAILY_ID)
    if (!on) {
      await AsyncStorage.setItem(DAILY_KEY, "0")
      return true
    }
    if (!(await ensurePermission())) return false

    await Notifications.scheduleNotificationAsync({
      identifier: DAILY_ID,
      content: {
        title: "Time to focus",
        body: "Your garden is waiting. Finish a focus session to keep your streak alive."
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 19,
        minute: 0,
        channelId: CHANNEL
      }
    })
    await AsyncStorage.setItem(DAILY_KEY, "1")
    return true
  } catch {
    return false
  }
}

export const sendTestNotification = async () => {
  try {
    if (!(await ensurePermission())) return false
    await Notifications.scheduleNotificationAsync({
      content: { title: "BossBloom", body: "Reminders are working!" },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
        channelId: CHANNEL
      }
    })
    return true
  } catch {
    return false
  }
}
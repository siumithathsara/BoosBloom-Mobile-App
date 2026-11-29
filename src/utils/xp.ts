// ---------- Rules ----------
export const XP_MULTIPLIER = 1 
export const BOSS_BONUS_XP = 100
export const BOSS_BONUS_COINS = 50

// ---------- Rewards ----------
export const questXp = (minutes: number) =>
  Math.round(minutes / 3) * XP_MULTIPLIER

export const questCoins = (xp: number) => Math.floor(xp / 5)

export const bossMaxHp = (hours: number) => hours * 60

// ---------- Level ----------
export const xpForNextLevel = (level: number) => 100 * level

export const addXp = (level: number, xp: number, gained: number) => {
  let newLevel = level
  let newXp = xp + gained

  while (newXp >= xpForNextLevel(newLevel)) {
    newXp -= xpForNextLevel(newLevel)
    newLevel++
  }

  return { level: newLevel, xp: newXp, leveledUp: newLevel > level }
}

// ---------- Tree ----------
export const treeTypeFor = (minutes: number): "round" | "pine" | "bloom" => {
  if (minutes >= 60) return "bloom"
  if (minutes >= 25) return "pine"
  return "round"
}

// ---------- Streak ----------
export const todayStr = () => {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${m}-${day}`
}

const dayDiff = (from: string, to: string) =>
  Math.round(
    (new Date(to + "T12:00:00").getTime() -
      new Date(from + "T12:00:00").getTime()) /
      86400000
  )

export const updateStreak = (last: string, today: string, streak: number) => {
  if (!last) return 1
  const diff = dayDiff(last, today)
  if (diff === 0) return streak || 1
  if (diff === 1) return streak + 1
  return 1
}

// ---------- Daily Target ----------
export const dailyTarget = (remainingHp: number, dueDate: string) => {
  const diff = dayDiff(todayStr(), dueDate)
  const daysLeft = Math.max(diff, 1)
  return Math.ceil(remainingHp / daysLeft)
}
// ---------- Helpers ----------
export const dateStr = (d: Date) => {
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${m}-${day}`
}

export const daysLeft = (dueDate: string) => dayDiff(todayStr(), dueDate)

export const formatMinutes = (m: number) => {
  const h = Math.floor(m / 60)
  const r = m % 60
  if (h && r) return `${h}h ${r}m`
  if (h) return `${h}h`
  return `${r}m`
}
// ---------- Display helpers ----------
export const levelTitle = (level: number) => {
  if (level >= 10) return "Master"
  if (level >= 5) return "Scholar"
  if (level >= 3) return "Apprentice"
  return "Novice"
}

export const currentStreak = (last: string, streak: number) => {
  if (!last) return 0
  return dayDiff(last, todayStr()) <= 1 ? streak : 0
}
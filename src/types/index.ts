export interface UserProfile {
  name: string
  email: string
  photo: string | null
  xp: number
  level: number
  coins: number
  streak: number
  lastActiveDate: string
  focusMinutes: number
  bossesDefeated: number
}

export interface Boss {
  id: string
  title: string
  dueDate: string
  maxHp: number
  hp: number
  status: "active" | "defeated"
  createdAt: string
}

export interface Quest {
  id: string
  title: string
  bossId: string
  minutes: number
  damage: number
  xpReward: number
  isComplete: boolean
  createdAt: string
}

export interface Tree {
  id: string
  type: "round" | "pine" | "bloom"
  status: "grown" | "withered"
  minutes: number
  row: number | null
  col: number | null
  createdAt: string
}
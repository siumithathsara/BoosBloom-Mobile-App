import { addDoc, collection, doc, getDoc, getDocs, runTransaction } from "firebase/firestore"
import { db } from "./firebase"
import { Boss, Quest, UserProfile } from "@/types"
import { boundsFor } from "@/constants/garden"
import {
    BOSS_BONUS_COINS,
    BOSS_BONUS_XP,
    addXp,
    questCoins,
    questXp,
    todayStr,
    treeTypeFor,
    updateStreak
} from "@/utils/xp"

export interface FocusResult {
    xp: number
    coins: number
    level: number
    leveledUp: boolean
    bossTitle: string
    bossHp: number
    defeated: boolean
    treeType: "round" | "pine" | "bloom"
}

export const completeQuest = (uid: string, quest: Quest) =>
    runTransaction(db, async (tx): Promise<FocusResult> => {
        const userRef = doc(db, "users", uid)
        const bossRef = doc(db, "users", uid, "bosses", quest.bossId)
        const questRef = doc(db, "users", uid, "quests", quest.id)

        const [userSnap, bossSnap, questSnap] = await Promise.all([
            tx.get(userRef),
            tx.get(bossRef),
            tx.get(questRef)
        ])
        if (!userSnap.exists() || !bossSnap.exists() || !questSnap.exists()) {
            throw new Error("Missing data")
        }
        if (questSnap.data().isComplete) throw new Error("Already complete")

        const profile = userSnap.data() as UserProfile
        const boss = bossSnap.data() as Boss

        const newHp = Math.max(boss.hp - quest.damage, 0)
        const defeated = newHp === 0 && boss.status === "active"

        let xp = questXp(quest.minutes)
        let coins = questCoins(xp)
        if (defeated) {
            xp += BOSS_BONUS_XP
            coins += BOSS_BONUS_COINS
        }

        const lvl = addXp(profile.level, profile.xp, xp)
        const today = todayStr()
        const treeType = treeTypeFor(quest.minutes)

        tx.update(userRef, {
            xp: lvl.xp,
            level: lvl.level,
            coins: profile.coins + coins,
            streak: updateStreak(profile.lastActiveDate, today, profile.streak),
            lastActiveDate: today,
            focusMinutes: profile.focusMinutes + quest.minutes,
            bossesDefeated: profile.bossesDefeated + (defeated ? 1 : 0)
        })
        tx.update(bossRef, {
            hp: newHp,
            status: defeated ? "defeated" : boss.status
        })
        tx.update(questRef, { isComplete: true })
        tx.set(doc(collection(db, "users", uid, "trees")), {
            type: treeType,
            status: "grown",
            minutes: quest.minutes,
            row: null,
            col: null,
            createdAt: new Date().toISOString()
        })

        return {
            xp,
            coins,
            level: lvl.level,
            leveledUp: lvl.leveledUp,
            bossTitle: boss.title,
            bossHp: newHp,
            defeated,
            treeType
        }
    })
    
export const failSession = async (uid: string, quest: Quest) => {
  const userSnap = await getDoc(doc(db, "users", uid))
  const b = boundsFor(userSnap.data()?.gardenLevel)

  const snap = await getDocs(collection(db, "users", uid, "trees"))
  const taken = snap.docs
    .map((d) => d.data())
    .filter((t) => t.x != null && t.y != null)
    .map((t) => ({ x: t.x as number, y: t.y as number }))

  let spot = { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 }
  for (let i = 0; i < 25; i++) {
    const c = {
      x: b.minX + Math.random() * (b.maxX - b.minX),
      y: b.minY + Math.random() * (b.maxY - b.minY)
    }
    spot = c
    if (taken.every((p) => Math.hypot(p.x - c.x, p.y - c.y) > 0.09)) break
  }

  return addDoc(collection(db, "users", uid, "trees"), {
    type: treeTypeFor(quest.minutes),
    status: "withered",
    minutes: quest.minutes,
    x: spot.x,
    y: spot.y,
    createdAt: new Date().toISOString()
  })
}
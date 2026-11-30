export const MAX_GARDEN_LEVEL = 4
export const GROUND_BOTTOM = 1160

export const GARDEN_LEVELS = [
  { level: 1, name: "Small yard", price: 0, half: 250, top: 860 },
  { level: 2, name: "Medium garden", price: 60, half: 310, top: 740 },
  { level: 3, name: "Large garden", price: 120, half: 350, top: 630 },
  { level: 4, name: "Estate", price: 200, half: 390, top: 520 }
]

export const levelOf = (l?: number) =>
  Math.min(Math.max(l ?? MAX_GARDEN_LEVEL, 1), MAX_GARDEN_LEVEL)

export const layoutFor = (level?: number) => {
  const g = GARDEN_LEVELS[levelOf(level) - 1]
  return { L: 500 - g.half, R: 500 + g.half, T: g.top, B: GROUND_BOTTOM }
}

export const boundsFor = (level?: number) => {
  const { L, R, T } = layoutFor(level)
  return {
    minX: (L + 30) / 1000,
    maxX: (R - 30) / 1000,
    minY: (T + 39) / 1300,
    maxY: 1118 / 1300
  }
}
export type DecorKind = "bench" | "lantern" | "flowers" | "fountain" | "hut"
export type FenceStyle = "wood" | "stone" | "white" | "gold"

export const DECOR: Record<
  DecorKind,
  { name: string; price: number; scale: number; desc: string }
> = {
  flowers: { name: "Flower bed", price: 10, scale: 0.9, desc: "A splash of colour." },
  lantern: { name: "Lantern", price: 15, scale: 0.8, desc: "Lights up your nights." },
  bench: { name: "Bench", price: 20, scale: 1, desc: "A quiet place to rest." },
  fountain: { name: "Fountain", price: 60, scale: 1.3, desc: "The heart of a garden." },
  hut: { name: "Garden hut", price: 80, scale: 1.5, desc: "A cosy little cottage." }
}

export const isDecor = (t: string): t is DecorKind => t in DECOR

export const FENCES: Record<
  FenceStyle,
  { name: string; price: number; wood: string; rail: string; cap: string }
> = {
  wood: { name: "Wooden", price: 0, wood: "#A67C52", rail: "#B98B5E", cap: "#C99A68" },
  stone: { name: "Stone", price: 40, wood: "#8E98A3", rail: "#A7B0BA", cap: "#C3CBD3" },
  white: { name: "White picket", price: 60, wood: "#E8E2D5", rail: "#F4EFE4", cap: "#FFFFFF" },
  gold: { name: "Golden", price: 120, wood: "#C9962B", rail: "#E8B84A", cap: "#FFE08A" }
}
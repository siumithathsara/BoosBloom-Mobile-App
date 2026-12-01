export type DecorKind =
  | "flowers"
  | "signpost"
  | "lantern"
  | "haystack"
  | "bench"
  | "scarecrow"
  | "swing"
  | "well"
  | "fountain"
  | "hut"

export type FenceStyle =
  | "wood"
  | "bamboo"
  | "stone"
  | "hedge"
  | "white"
  | "iron"
  | "gold"

export const DECOR: Record<
  DecorKind,
  { name: string; price: number; scale: number; desc: string }
> = {
  flowers: { name: "Flower bed", price: 10, scale: 0.9, desc: "A splash of colour." },
  signpost: { name: "Signpost", price: 12, scale: 0.9, desc: "Show visitors the way." },
  lantern: { name: "Lantern", price: 15, scale: 0.8, desc: "Lights up your nights." },
  haystack: { name: "Haystack", price: 18, scale: 1, desc: "Golden and cosy." },
  bench: { name: "Bench", price: 20, scale: 1, desc: "A quiet place to rest." },
  scarecrow: { name: "Scarecrow", price: 25, scale: 1.1, desc: "Keeps the crows away." },
  swing: { name: "Swing", price: 45, scale: 1.2, desc: "Fun for little visitors." },
  well: { name: "Stone well", price: 50, scale: 1.2, desc: "Fresh water for the garden." },
  fountain: { name: "Fountain", price: 60, scale: 1.3, desc: "The heart of a garden." },
  hut: { name: "Garden hut", price: 80, scale: 1.5, desc: "A cosy little cottage." }
}

export const isDecor = (t: string): t is DecorKind => t in DECOR

export const FENCES: Record<
  FenceStyle,
  {
    name: string
    price: number
    minLevel: number
    wood: string
    rail: string
    cap: string
  }
> = {
  wood: { name: "Wooden", price: 0, minLevel: 1, wood: "#A67C52", rail: "#B98B5E", cap: "#C99A68" },
  bamboo: { name: "Bamboo", price: 30, minLevel: 1, wood: "#C8B560", rail: "#D9C97A", cap: "#E8DB93" },
  stone: { name: "Stone", price: 40, minLevel: 2, wood: "#8E98A3", rail: "#A7B0BA", cap: "#C3CBD3" },
  hedge: { name: "Hedge", price: 50, minLevel: 2, wood: "#3F8F55", rail: "#4FA566", cap: "#6FCF97" },
  white: { name: "White picket", price: 60, minLevel: 3, wood: "#E8E2D5", rail: "#F4EFE4", cap: "#FFFFFF" },
  iron: { name: "Iron", price: 90, minLevel: 3, wood: "#374151", rail: "#4B5563", cap: "#6B7280" },
  gold: { name: "Golden", price: 120, minLevel: 4, wood: "#C9962B", rail: "#E8B84A", cap: "#FFE08A" }
}
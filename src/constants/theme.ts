import { vars } from "nativewind"

export const themes = {
  light: vars({
    "--color-bg": "232 245 236",
    "--color-card": "255 255 255",
    "--color-solid": "246 252 248",
    "--color-line": "60 110 85",
    "--color-primary": "31 138 91",
    "--color-xp": "108 92 231",
    "--color-gold": "180 83 9",
    "--color-boss": "225 29 72",
    "--color-ink": "18 48 31",
    "--color-muted": "79 107 92"
  }),
  dark: vars({
    "--color-bg": "11 42 32",
    "--color-card": "30 70 54",
    "--color-solid": "14 51 38",
    "--color-line": "150 220 190",
    "--color-primary": "16 185 129",
    "--color-xp": "139 92 246",
    "--color-gold": "251 191 36",
    "--color-boss": "244 63 94",
    "--color-ink": "241 248 244",
    "--color-muted": "163 191 178"
  })
}

export const palette = {
  light: {
    bg: "#E8F5EC",
    card: "#FFFFFF",
    line: "rgba(60,110,85,0.30)",
    primary: "#1F8A5B",
    muted: "#4F6B5C",
    tab: "rgba(240,249,243,0.94)",
    gradient: ["#F0FAF3", "#D6EEDF", "#C2E6D0"] as const
  },
  dark: {
    bg: "#0B2A20",
    card: "#1E4636",
    line: "rgba(150,220,190,0.30)",
    primary: "#10B981",
    muted: "#A3BFB2",
    tab: "rgba(11,42,32,0.94)",
    gradient: ["#071F18", "#0C3628", "#0B2E33"] as const
  }
}
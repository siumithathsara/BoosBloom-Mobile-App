import { vars } from "nativewind"

export const themes = {
  light: vars({
    "--color-bg": "247 245 238",
    "--color-card": "255 255 255",
    "--color-line": "230 225 211",
    "--color-primary": "46 125 91",
    "--color-xp": "108 92 231",
    "--color-gold": "245 158 11",
    "--color-boss": "225 29 72",
    "--color-ink": "30 41 59",
    "--color-muted": "100 116 139"
  }),
  dark: vars({
    "--color-bg": "15 23 42",
    "--color-card": "30 41 59",
    "--color-line": "51 65 85",
    "--color-primary": "16 185 129",
    "--color-xp": "139 92 246",
    "--color-gold": "251 191 36",
    "--color-boss": "244 63 94",
    "--color-ink": "248 250 252",
    "--color-muted": "148 163 184"
  })
}
export const palette = {
  light: {
    bg: "#F7F5EE",
    card: "#FFFFFF",
    line: "#E6E1D3",
    primary: "#2E7D5B",
    muted: "#64748B"
  },
  dark: {
    bg: "#0F172A",
    card: "#1E293B",
    line: "#334155",
    primary: "#10B981",
    muted: "#94A3B8"
  }
}
import { createContext, useContext } from "react"

export type Theme = "dark" | "light" | "system"

export interface ThemeContextValue {
  /** The stored preference, which may be "system". */
  theme: Theme
  /** The theme actually on screen. */
  resolvedTheme: "dark" | "light"
  setTheme: (theme: Theme) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within a ThemeProvider")
  return context
}

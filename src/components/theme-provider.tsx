import {
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"

import { ThemeContext, type Theme } from "@/hooks/use-theme"

// Keep in sync with the inline script in index.html.
const STORAGE_KEY = "vite-ui-theme"

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === "light" || stored === "dark") return stored
  } catch {
    // Storage can be blocked; fall back to the system preference.
  }
  return "system"
}

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)")

function subscribeToSystemTheme(onChange: () => void) {
  darkQuery.addEventListener("change", onChange)
  return () => darkQuery.removeEventListener("change", onChange)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readStoredTheme)
  const systemIsDark = useSyncExternalStore(
    subscribeToSystemTheme,
    () => darkQuery.matches
  )
  const resolvedTheme =
    theme === "system" ? (systemIsDark ? "dark" : "light") : theme

  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(resolvedTheme)
  }, [resolvedTheme])

  const setTheme = (next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice still applies for this visit.
    }
    setThemeState(next)
  }

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

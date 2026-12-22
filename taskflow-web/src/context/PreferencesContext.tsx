import { createContext, use, useEffect, useMemo, useCallback, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export interface Preferences {
  darkMode: boolean
  compactView: boolean
  sidebarCollapsed: boolean
}

interface PreferencesState extends Preferences {
  setDarkMode: (v: boolean) => void
  setCompactView: (v: boolean) => void
  setSidebarCollapsed: (v: boolean) => void
  toggleDarkMode: () => void
  toggleSidebar: () => void
}

const PREFS_KEY = 'taskflow-prefs'

const prefersDark = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false

const PreferencesContext = createContext<PreferencesState | null>(null)

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useLocalStorage<Preferences>(PREFS_KEY, {
    darkMode: prefersDark(),
    compactView: false,
    sidebarCollapsed: false,
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.darkMode)
  }, [prefs.darkMode])

  const setDarkMode = useCallback((darkMode: boolean) => setPrefs((p) => ({ ...p, darkMode })), [setPrefs])
  const setCompactView = useCallback((compactView: boolean) => setPrefs((p) => ({ ...p, compactView })), [setPrefs])
  const setSidebarCollapsed = useCallback((sidebarCollapsed: boolean) => setPrefs((p) => ({ ...p, sidebarCollapsed })), [setPrefs])
  const toggleDarkMode = useCallback(() => setPrefs((p) => ({ ...p, darkMode: !p.darkMode })), [setPrefs])
  const toggleSidebar = useCallback(() => setPrefs((p) => ({ ...p, sidebarCollapsed: !p.sidebarCollapsed })), [setPrefs])

  const value = useMemo(
    () => ({ ...prefs, setDarkMode, setCompactView, setSidebarCollapsed, toggleDarkMode, toggleSidebar }),
    [prefs, setDarkMode, setCompactView, setSidebarCollapsed, toggleDarkMode, toggleSidebar],
  )

  return <PreferencesContext value={value}>{children}</PreferencesContext>
}

export function usePreferences(): PreferencesState {
  const ctx = use(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used within a PreferencesProvider')
  return ctx
}

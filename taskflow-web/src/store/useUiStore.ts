import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UiState {
  darkMode: boolean
  compactView: boolean
  sidebarCollapsed: boolean
  notificationsOpen: boolean
  quickAddOpen: boolean
  toggleDarkMode: () => void
  setDarkMode: (v: boolean) => void
  setCompactView: (v: boolean) => void
  toggleSidebar: () => void
  setNotificationsOpen: (v: boolean) => void
  setQuickAddOpen: (v: boolean) => void
}

const prefersDark = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false

export const applyDarkClass = (dark: boolean) => {
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('dark', dark)
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      darkMode: prefersDark(),
      compactView: false,
      sidebarCollapsed: false,
      notificationsOpen: false,
      quickAddOpen: false,
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setDarkMode: (darkMode) => set({ darkMode }),
      setCompactView: (compactView) => set({ compactView }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setNotificationsOpen: (notificationsOpen) => set({ notificationsOpen }),
      setQuickAddOpen: (quickAddOpen) => set({ quickAddOpen }),
    }),
    {
      name: 'taskflow-ui',
      partialize: (s) => ({
        darkMode: s.darkMode,
        compactView: s.compactView,
        sidebarCollapsed: s.sidebarCollapsed,
      }),
    },
  ),
)

// Keep the <html class="dark"> in sync with the store (initial hydrate + every change).
applyDarkClass(useUiStore.getState().darkMode)
useUiStore.subscribe((s) => applyDarkClass(s.darkMode))

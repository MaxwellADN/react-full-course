import { createContext, use, useState, type ReactNode } from 'react'

type Theme = 'dark' | 'light'
interface ThemeValue { theme: Theme; toggle: () => void }

const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  // React 19: render the context itself as the provider (no .Provider).
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>
}

export function useTheme() {
  const ctx = use(ThemeContext) // use() can read context, even conditionally
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

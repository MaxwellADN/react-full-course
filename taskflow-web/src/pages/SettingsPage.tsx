import { useShallow } from 'zustand/react/shallow'
import { useUiStore } from '../store/useUiStore'

function Toggle({ label, description, checked, onChange }: { label: string; description: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-6 py-4">
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-slate-600 dark:text-slate-300">{description}</span>
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full bg-slate-300 transition peer-checked:bg-indigo-600 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2 after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5 dark:bg-slate-600" />
    </label>
  )
}

export default function SettingsPage() {
  const { darkMode, compactView, setDarkMode, setCompactView } = useUiStore(
    useShallow((s) => ({ darkMode: s.darkMode, compactView: s.compactView, setDarkMode: s.setDarkMode, setCompactView: s.setCompactView })),
  )
  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">Settings</h2>
      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900">
        <Toggle label="Dark mode" description="Use a dark color scheme across the app." checked={darkMode} onChange={setDarkMode} />
        <Toggle label="Compact card view" description="Show denser task cards without descriptions." checked={compactView} onChange={setCompactView} />
      </div>
    </div>
  )
}

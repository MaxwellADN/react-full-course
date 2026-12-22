import { NavLink } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { ChevronsLeft, ChevronsRight, FolderKanban, Settings } from 'lucide-react'
import { useProjects, prefetchTasks } from '../hooks/useTasks'
import { useUiStore } from '../store/useUiStore'

const link = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
    isActive
      ? 'bg-indigo-600 text-white shadow'
      : 'text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-800'
  }`

export function Sidebar() {
  const qc = useQueryClient()
  const { data: projects, isPending, isError } = useProjects()
  const collapsed = useUiStore((s) => s.sidebarCollapsed)
  const toggle = useUiStore((s) => s.toggleSidebar)

  return (
    <nav aria-label="Primary" className={`flex shrink-0 flex-col border-r border-slate-200 bg-white p-3 transition-all dark:border-slate-800 dark:bg-slate-900 ${collapsed ? 'w-[4.5rem]' : 'w-64'}`}>
      <div className={`mb-4 flex items-center px-2 py-2 ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-black text-white" aria-hidden="true">T</span>
        {!collapsed && <span className="text-lg font-bold tracking-tight">TaskFlow</span>}
      </div>
      {!collapsed && <h2 className="px-3 pb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Projects</h2>}
      <ul className="flex-1 space-y-1">
        {isPending && !collapsed && <li className="px-3 py-2 text-sm text-slate-500">Loading…</li>}
        {isError && !collapsed && <li className="px-3 py-2 text-sm text-red-600 dark:text-red-400">Failed to load projects</li>}
        {projects?.map((p) => (
          <li key={p.id}>
            <NavLink to={`/projects/${p.id}`} className={link} title={p.name} onMouseEnter={() => prefetchTasks(qc, p.id)} onFocus={() => prefetchTasks(qc, p.id)}>
              <FolderKanban size={18} aria-hidden="true" className="shrink-0" />
              {collapsed ? <span className="sr-only">{p.name}</span> : <span className="truncate">{p.name}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="space-y-1 border-t border-slate-200 pt-3 dark:border-slate-800">
        <NavLink to="/settings" className={link} title="Settings">
          <Settings size={18} aria-hidden="true" className="shrink-0" />
          {collapsed ? <span className="sr-only">Settings</span> : <span>Settings</span>}
        </NavLink>
        <button type="button" onClick={toggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800">
          {collapsed ? <ChevronsRight size={18} aria-hidden="true" /> : <><ChevronsLeft size={18} aria-hidden="true" />Collapse</>}
        </button>
      </div>
    </nav>
  )
}

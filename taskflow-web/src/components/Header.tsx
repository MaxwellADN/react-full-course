import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Bell, LogOut, Moon, Plus, Sun } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { useAuth } from '../context/AuthContext'
import { useUiStore } from '../store/useUiStore'
import { useAppSelector } from '../store/reduxStore'
import { selectUnreadCount } from '../store/notificationsSlice'

const btn = 'relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'

export function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const { darkMode, toggleDarkMode, setNotificationsOpen, setQuickAddOpen } = useUiStore(
    useShallow((s) => ({ darkMode: s.darkMode, toggleDarkMode: s.toggleDarkMode, setNotificationsOpen: s.setNotificationsOpen, setQuickAddOpen: s.setQuickAddOpen })),
  )
  const unread = useAppSelector(selectUnreadCount)

  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-xl font-bold tracking-tight">Board</h1>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setQuickAddOpen(true)} className="mr-2 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-500">
          <Plus size={16} aria-hidden="true" /> New Task
        </button>
        <button type="button" className={btn} onClick={toggleDarkMode} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
          {darkMode ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
        <button type="button" className={btn} onClick={() => setNotificationsOpen(true)} aria-label={`Notifications, ${unread} unread`}>
          <Bell size={20} aria-hidden="true" />
          {unread > 0 && (
            <span data-testid="unread-badge" className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">{unread}</span>
          )}
        </button>
        <div className="relative">
          <button type="button" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)} className="flex h-10 items-center gap-2 rounded-lg px-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white" aria-hidden="true">{user?.name.charAt(0) ?? '?'}</span>
            <span className="hidden text-sm font-medium sm:inline">{user?.name}</span>
          </button>
          {menu && (
            <div role="menu" className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-700 dark:bg-slate-800">
              <div className="px-3 py-2 text-xs text-slate-500 dark:text-slate-400">{user?.email}</div>
              <button role="menuitem" type="button" onClick={() => { logout(); navigate('/login') }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700">
                <LogOut size={16} aria-hidden="true" /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

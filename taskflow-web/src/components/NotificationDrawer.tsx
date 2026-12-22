import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { useUiStore } from '../store/useUiStore'
import { useAppDispatch, useAppSelector } from '../store/reduxStore'
import { markAllRead, selectUnreadCount, selectUnreadNotifications } from '../store/notificationsSlice'

export function NotificationDrawer() {
  const { open, setOpen } = useUiStore(useShallow((s) => ({ open: s.notificationsOpen, setOpen: s.setNotificationsOpen })))
  const unread = useAppSelector(selectUnreadNotifications)
  const count = useAppSelector(selectUnreadCount)
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-40" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <aside role="dialog" aria-label="Notifications" className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
          <h2 className="text-lg font-bold">Notifications <span className="text-sm font-medium text-slate-500 dark:text-slate-400">({count} unread)</span></h2>
          <button type="button" aria-label="Close notifications" onClick={() => setOpen(false)} className="rounded-md p-1 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <ul className="flex-1 space-y-2 overflow-y-auto p-4">
          {unread.length === 0 && <li className="py-10 text-center text-slate-500 dark:text-slate-400">You're all caught up.</li>}
          {unread.map((n) => (
            <li key={n.id} className={`rounded-lg border-l-4 bg-slate-50 p-3 text-sm dark:bg-slate-800 ${n.kind === 'error' ? 'border-red-500' : n.kind === 'success' ? 'border-emerald-500' : 'border-indigo-500'}`}>
              {n.message}
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{new Date(n.createdAt).toLocaleTimeString()}</div>
            </li>
          ))}
        </ul>
        <footer className="border-t border-slate-200 p-4 dark:border-slate-700">
          <button type="button" disabled={count === 0} onClick={() => dispatch(markAllRead())} className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">
            Mark All Read
          </button>
        </footer>
      </aside>
    </div>
  )
}

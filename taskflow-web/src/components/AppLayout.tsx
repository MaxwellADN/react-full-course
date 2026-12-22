import { useState } from 'react'
import { Outlet, useParams } from 'react-router'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { NotificationDrawer } from './NotificationDrawer'
import { QuickAddModal } from './QuickAddModal'

export function AppLayout() {
  const [open, setOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const { projectId } = useParams()
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onOpenNotifications={() => setNotificationsOpen(true)} onOpenQuickAdd={() => setOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <NotificationDrawer open={notificationsOpen} setOpen={setNotificationsOpen} />
      {open && <QuickAddModal projectId={Number(projectId ?? 1)} onClose={() => setOpen(false)} />}
    </div>
  )
}

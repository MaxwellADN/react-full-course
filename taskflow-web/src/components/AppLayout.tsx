import { Outlet, useParams } from 'react-router'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { NotificationDrawer } from './NotificationDrawer'
import { QuickAddModal } from './QuickAddModal'
import { useUiStore } from '../store/useUiStore'

export function AppLayout() {
  const open = useUiStore((s) => s.quickAddOpen)
  const setOpen = useUiStore((s) => s.setQuickAddOpen)
  const { projectId } = useParams()
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <NotificationDrawer />
      {open && <QuickAddModal projectId={Number(projectId ?? 1)} onClose={() => setOpen(false)} />}
    </div>
  )
}

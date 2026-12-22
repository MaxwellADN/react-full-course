import { Suspense, useMemo, useState } from 'react'
import { useDeferredValue } from 'react'
import { useParams } from 'react-router'
import { ErrorBoundary } from 'react-error-boundary'
import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { BoardColumn } from '../components/BoardColumn'
import { FilterBar, initialFilters, type Filters } from '../components/FilterBar'
import { useDeleteTask, useMoveTask, useProjects, useSuspenseTasks } from '../hooks/useTasks'
import { usePreferences } from '../context/PreferencesContext'
import { STATUSES, type Task } from '../types'

function Board({ projectId, filters }: { projectId: string; filters: Filters }) {
  const { data: tasks } = useSuspenseTasks(projectId)
  const compact = usePreferences().compactView
  const move = useMoveTask(projectId)
  const del = useDeleteTask(projectId)
  const deferred = useDeferredValue(filters)

  const visible = useMemo(() => {
    const q = deferred.search.trim().toLowerCase()
    return tasks.filter((t: Task) =>
      (!q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)) &&
      (deferred.priority === 'all' || t.priority === deferred.priority) &&
      (deferred.assignee === 'all' || (deferred.assignee === '__none' ? !t.assignee : t.assignee === deferred.assignee)),
    )
  }, [tasks, deferred])

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {STATUSES.map((s) => (
        <BoardColumn key={s.id} status={s.id} title={s.label} compact={compact}
          tasks={visible.filter((t) => t.status === s.id)}
          onMove={(t, status) => move.mutate({ id: t.id, status })}
          onDelete={(t) => del.mutate(t)} />
      ))}
    </div>
  )
}

function Assignees({ projectId, onChange }: { projectId: string; onChange: (f: Filters) => void }) {
  const { data: tasks } = useSuspenseTasks(projectId)
  const names = useMemo(() => [...new Set(tasks.map((t) => t.assignee).filter((a): a is string => !!a))].sort(), [tasks])
  return <FilterBar assignees={names} onChange={onChange} />
}

function Skeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3" aria-busy="true" aria-label="Loading tasks">
      {[0, 1, 2].map((i) => <div key={i} className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />)}
    </div>
  )
}

export default function ProjectPage() {
  const { projectId = '1' } = useParams()
  const { reset } = useQueryErrorResetBoundary()
  const { data: projects } = useProjects()
  const project = projects?.find((p) => p.id === Number(projectId))
  const [filters, setFilters] = useState<Filters>(initialFilters)

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{project?.name ?? 'Project'}</h2>
        {project && <p className="mt-1 text-slate-600 dark:text-slate-300">{project.description}</p>}
      </div>
      <ErrorBoundary resetKeys={[projectId]} onReset={reset}
        fallbackRender={({ error, resetErrorBoundary }) => (
          <div role="alert" className="rounded-2xl border border-red-300 bg-red-50 p-6 text-red-800 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200">
            <p className="font-semibold">Couldn't load tasks</p>
            <p className="mt-1 text-sm">{error instanceof Error ? error.message : 'Unknown error'}</p>
            <button type="button" onClick={resetErrorBoundary} className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-500">Try again</button>
          </div>
        )}>
        <Suspense fallback={<Skeleton />}>
          <Assignees projectId={projectId} onChange={setFilters} />
          <Board projectId={projectId} filters={filters} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

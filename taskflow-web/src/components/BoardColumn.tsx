import type { Task, TaskStatus } from '../types'
import { TaskCard } from './TaskCard'

const accent: Record<TaskStatus, string> = {
  todo: 'bg-slate-400',
  in_progress: 'bg-indigo-500',
  done: 'bg-emerald-500',
}

interface Props {
  status: TaskStatus
  title: string
  tasks: Task[]
  compact: boolean
  onMove: (task: Task, status: TaskStatus) => void
  onDelete: (task: Task) => void
}

export function BoardColumn({ status, title, tasks, compact, onMove, onDelete }: Props) {
  return (
    <section
      aria-labelledby={`col-${status}`}
      className="flex min-h-64 flex-col rounded-2xl border border-slate-200 bg-slate-100/80 p-3 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <header className="mb-3 flex items-center justify-between px-1.5 pt-1">
        <h2 id={`col-${status}`} className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200">
          <span className={`h-2.5 w-2.5 rounded-full ${accent[status]}`} aria-hidden="true" />
          {title}
        </h2>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
          {tasks.length}
        </span>
      </header>
      <p role="status" aria-live="polite" className="sr-only">
        {title}: {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
      </p>
      <ul className={`flex flex-1 flex-col ${compact ? 'gap-2' : 'gap-3'}`}>
        {tasks.map((t) => (
          <li key={t.id}>
            <TaskCard task={t} compact={compact} onMove={onMove} onDelete={onDelete} />
          </li>
        ))}
        {tasks.length === 0 && (
          <li className="rounded-xl border border-dashed border-slate-300 px-3 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No tasks here
          </li>
        )}
      </ul>
    </section>
  )
}

import { ArrowLeft, ArrowRight, Trash2 } from 'lucide-react'
import { STATUSES, type Task, type TaskPriority, type TaskStatus } from '../types'

const priorityStyles: Record<TaskPriority, string> = {
  high: 'bg-red-100 text-red-800 ring-red-300 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/40',
  medium: 'bg-amber-100 text-amber-900 ring-amber-300 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/40',
  low: 'bg-emerald-100 text-emerald-800 ring-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/40',
}

interface Props {
  task: Task
  compact?: boolean
  onMove: (task: Task, status: TaskStatus) => void
  onDelete: (task: Task) => void
}

const iconBtn =
  'inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white'

export function TaskCard({ task, compact = false, onMove, onDelete }: Props) {
  const idx = STATUSES.findIndex((s) => s.id === task.status)
  const prev = STATUSES[idx - 1]
  const next = STATUSES[idx + 1]

  return (
    <article
      aria-label={task.title}
      className={`group rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-50">{task.title}</h3>
        <span
          data-testid="priority-badge"
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>
      {!compact && task.description && (
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{task.description}</p>
      )}
      <div className={`flex items-center justify-between gap-2 ${compact ? 'mt-2' : 'mt-3'}`}>
        <span className="flex min-w-0 items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          {task.assignee ? (
            <>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white"
              >
                {task.assignee.charAt(0).toUpperCase()}
              </span>
              <span className="truncate">{task.assignee}</span>
            </>
          ) : (
            <span className="italic text-slate-500 dark:text-slate-400">Unassigned</span>
          )}
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
          {prev && (
            <button type="button" className={iconBtn} aria-label={`Move "${task.title}" to ${prev.label}`} onClick={() => onMove(task, prev.id)}>
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
          )}
          {next && (
            <button type="button" className={iconBtn} aria-label={`Move "${task.title}" to ${next.label}`} onClick={() => onMove(task, next.id)}>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className={`${iconBtn} hover:!bg-red-100 hover:!text-red-700 dark:hover:!bg-red-500/20 dark:hover:!text-red-300`}
            aria-label={`Delete "${task.title}"`}
            onClick={() => onDelete(task)}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

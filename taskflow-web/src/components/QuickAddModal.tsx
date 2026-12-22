import { useEffect, useRef, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import { TextField } from './TextField'
import { useCreateTask } from '../hooks/useTasks'
import type { TaskPriority } from '../types'

export function QuickAddModal({ projectId, onClose }: { projectId: number; onClose: () => void }) {
  const titleRef = useRef<HTMLInputElement>(null)
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')
  const [error, setError] = useState('')
  const create = useCreateTask(projectId)

  useEffect(() => {
    titleRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return setError('Title is required')
    create.mutate(
      { title: title.trim(), priority, assignee: assignee.trim() || null },
      { onSuccess: onClose },
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/60 p-4 pt-[15vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-add-title"
        onSubmit={submit}
        className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-800"
      >
        <div className="flex items-center justify-between">
          <h2 id="quick-add-title" className="text-lg font-bold text-slate-900 dark:text-white">New task</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <TextField ref={titleRef} label="Title" value={title} onChange={(e) => { setTitle(e.target.value); setError('') }} error={error} placeholder="What needs doing?" />
        <TextField label="Assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="Optional" />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="qa-priority" className="text-sm font-medium text-slate-700 dark:text-slate-200">Priority</label>
          <select id="qa-priority" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        {create.isError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{create.error.message}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700">Cancel</button>
          <button type="submit" disabled={create.isPending} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-500 disabled:opacity-60">
            {create.isPending ? 'Adding…' : 'Add task'}
          </button>
        </div>
      </form>
    </div>
  )
}

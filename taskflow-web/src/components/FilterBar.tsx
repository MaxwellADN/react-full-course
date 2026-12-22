import { useEffect, useReducer } from 'react'
import { Search } from 'lucide-react'
import { useDebounce } from '../hooks/useDebounce'
import type { TaskPriority } from '../types'

export interface Filters {
  search: string
  priority: TaskPriority | 'all'
  assignee: string
}

export const initialFilters: Filters = { search: '', priority: 'all', assignee: 'all' }

type Action =
  | { type: 'search'; value: string }
  | { type: 'priority'; value: Filters['priority'] }
  | { type: 'assignee'; value: string }
  | { type: 'reset' }

function reducer(state: Filters, a: Action): Filters {
  switch (a.type) {
    case 'search': return { ...state, search: a.value }
    case 'priority': return { ...state, priority: a.value }
    case 'assignee': return { ...state, assignee: a.value }
    case 'reset': return initialFilters
  }
}

const selectCls =
  'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'

export function FilterBar({ assignees, onChange }: { assignees: string[]; onChange: (f: Filters) => void }) {
  const [state, dispatch] = useReducer(reducer, initialFilters)
  const debouncedSearch = useDebounce(state.search, 250)

  useEffect(() => {
    onChange({ ...state, search: debouncedSearch })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, state.priority, state.assignee])

  const dirty = state.search !== '' || state.priority !== 'all' || state.assignee !== 'all'

  return (
    <div role="search" className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-64 flex-1">
        <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          aria-label="Filter tasks"
          placeholder="Filter tasks…"
          value={state.search}
          onChange={(e) => dispatch({ type: 'search', value: e.target.value })}
          className={`${selectCls} w-full pl-9 placeholder:text-slate-500`}
        />
      </div>
      <select aria-label="Priority" className={selectCls} value={state.priority} onChange={(e) => dispatch({ type: 'priority', value: e.target.value as Filters['priority'] })}>
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <select aria-label="Assignee" className={selectCls} value={state.assignee} onChange={(e) => dispatch({ type: 'assignee', value: e.target.value })}>
        <option value="all">All assignees</option>
        <option value="__none">Unassigned</option>
        {assignees.map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>
      {dirty && (
        <button type="button" onClick={() => dispatch({ type: 'reset' })} className="text-sm font-medium text-indigo-700 hover:underline dark:text-indigo-300">
          Clear filters
        </button>
      )}
    </div>
  )
}

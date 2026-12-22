import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './queryClient'
import { usePrefetchTasks, useTasks, useToggleTask } from './hooks/useTasks'
import { useState } from 'react'

function Tasks() {
  const { data, isPending, isFetching, error } = useTasks()
  const toggle = useToggleTask()

  if (isPending) return <p>Loading tasks…</p>
  if (error) return <p style={{ color: '#f87171' }}>{error.message}</p>

  return (
    <>
      <p style={{ color: '#94a3b8' }}>{isFetching ? 'Syncing…' : 'Up to date'}</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data.map((t) => (
          <li key={t.id} style={{ margin: '8px 0' }}>
            <label style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={t.done} onChange={() => toggle.mutate(t.id)} />{' '}
              <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
            </label>
          </li>
        ))}
      </ul>
      {toggle.isError && (
        <p style={{ color: '#f87171' }}>Rolled back: {toggle.error.message}</p>
      )}
    </>
  )
}

function Panel() {
  const [show, setShow] = useState(false)
  const prefetch = usePrefetchTasks()
  return (
    <>
      <button onMouseEnter={prefetch} onClick={() => setShow((s) => !s)}>
        {show ? 'Hide' : 'Show'} tasks (hover to prefetch)
      </button>
      {show && <Tasks />}
    </>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1>TanStack Query</h1>
      <p style={{ color: '#94a3b8' }}>Toggle a task: UI updates optimistically; task 3 sometimes fails and rolls back.</p>
      <Panel />
    </QueryClientProvider>
  )
}

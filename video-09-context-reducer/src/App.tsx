import { useReducer, useState } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { useDebounce } from './hooks/useDebounce'
import { useLocalStorage } from './hooks/useLocalStorage'

interface Task { id: number; title: string; done: boolean }
type Filter = 'all' | 'open' | 'done'
type Action =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number }
  | { type: 'clearDone' }

function reducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'add': return [...tasks, { id: Date.now(), title: action.title, done: false }]
    case 'toggle': return tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
    case 'remove': return tasks.filter((t) => t.id !== action.id)
    case 'clearDone': return tasks.filter((t) => !t.done)
  }
}

const seed: Task[] = [
  { id: 1, title: 'Learn useReducer', done: true },
  { id: 2, title: 'Share state with Context', done: false },
  { id: 3, title: 'Debounce the search box', done: false },
]

function TaskBoard() {
  const { theme, toggle } = useTheme()
  const [tasks, dispatch] = useReducer(reducer, seed)
  const [filter, setFilter] = useLocalStorage<Filter>('taskflow:filter', 'all')
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const debounced = useDebounce(search, 300)

  const shown = tasks.filter(
    (t) =>
      (filter === 'all' || (filter === 'done') === t.done) &&
      t.title.toLowerCase().includes(debounced.toLowerCase()),
  )

  return (
    <div className={theme === 'light' ? 'light-theme' : ''} style={{ minHeight: '100vh', padding: 40 }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h1>Context &amp; Reducer</h1>
          <button className="ghost" onClick={toggle}>Theme: {theme}</button>
        </div>

        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            if (title.trim()) dispatch({ type: 'add', title: title.trim() })
            setTitle('')
          }}
        >
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task" aria-label="New task" style={{ flex: 1 }} />
          <button type="submit">Add</button>
        </form>

        <div className="row" style={{ margin: '12px 0' }}>
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search (debounced)" aria-label="Search" />
          {(['all', 'open', 'done'] as const).map((f) => (
            <button key={f} className={filter === f ? '' : 'ghost'} onClick={() => setFilter(f)}>{f}</button>
          ))}
          <button className="ghost" onClick={() => dispatch({ type: 'clearDone' })}>Clear done</button>
        </div>
        <p className="muted">Searching for “{debounced}” · filter saved in localStorage</p>

        <ul className="card">
          {shown.map((t) => (
            <li key={t.id}>
              <label>
                <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: 'toggle', id: t.id })} />{' '}
                <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
              </label>
              <button className="ghost" onClick={() => dispatch({ type: 'remove', id: t.id })} aria-label={`Remove ${t.title}`}>✕</button>
            </li>
          ))}
          {shown.length === 0 && <li className="muted">No tasks match.</li>}
        </ul>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskBoard />
    </ThemeProvider>
  )
}

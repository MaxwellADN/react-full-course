import { useEffect, useEffectEvent, useMemo, useState } from 'react'

interface Todo { id: number; title: string; completed: boolean }

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('ocean')
  const [log, setLog] = useState<string[]>([])

  // Derived state: computed during render — no useEffect + extra setState needed.
  const openCount = todos.filter((t) => !t.completed).length
  const visible = useMemo(
    () => todos.filter((t) => t.title.toLowerCase().includes(query.toLowerCase())),
    [todos, query],
  )

  // 1. Sync an external system (document.title) with state.
  useEffect(() => {
    document.title = `(${openCount}) open tasks`
  }, [openCount])

  // 2. Event listener with cleanup.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // 3. Fetch with AbortController cleanup (also safe under StrictMode double-run).
  useEffect(() => {
    const controller = new AbortController()
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=8', { signal: controller.signal })
      .then((r) => r.json() as Promise<Todo[]>)
      .then((data) => { setTodos(data); setStatus('ready') })
      .catch((err: unknown) => {
        if ((err as Error).name !== 'AbortError') setStatus('error')
      })
    return () => controller.abort()
  }, [])

  // 4. useEffectEvent: reads the latest `theme` without re-subscribing when it changes.
  const onTick = useEffectEvent(() => {
    setLog((l) => [...l.slice(-3), `tick (theme=${theme})`])
  })
  useEffect(() => {
    const id = setInterval(() => onTick(), 2000)
    return () => clearInterval(id)
  }, [])

  function toggle(id: number) {
    setTodos((ts) => ts.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  return (
    <>
      <h1>Effects</h1>
      <p>Tab title shows <strong>{openCount}</strong> open tasks.</p>

      <div className="card row">
        <input placeholder="Filter (derived state)…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="ghost" onClick={() => setOpen(true)}>Open panel</button>
      </div>
      {open && (
        <div className="card" role="dialog" aria-label="Demo panel">
          Press <kbd>Esc</kbd> to close (keydown listener is cleaned up).
        </div>
      )}

      {status === 'loading' && <p>Loading…</p>}
      {status === 'error' && <p className="error">Could not load todos.</p>}
      <ul className="card">
        {visible.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.completed} onChange={() => toggle(t.id)} /> {t.title}
            </label>
          </li>
        ))}
      </ul>

      <h2>useEffectEvent</h2>
      <div className="card">
        <select value={theme} onChange={(e) => setTheme(e.target.value)} aria-label="Theme">
          <option>ocean</option><option>forest</option><option>sunset</option>
        </select>
        <p>Changing theme doesn’t restart the interval, yet ticks see the latest value:</p>
        {log.map((l, i) => <div key={i} className="muted">{l}</div>)}
      </div>
    </>
  )
}

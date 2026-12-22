import { useState } from 'react'
import { CounterDemo } from './CounterDemo'

interface Task { id: number; title: string; done: boolean }

function loadInitialTasks(): Task[] {
  console.log('Lazy initializer ran once!')
  return [
    { id: 1, title: 'Learn useState snapshot model', done: true },
    { id: 2, title: 'Update arrays immutably', done: false },
    { id: 3, title: 'Lift search state to parent', done: false },
  ]
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadInitialTasks)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(1)

  const filtered = tasks.filter((t) => t.title.toLowerCase().includes(query.toLowerCase()))

  function toggleTask(id: number) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <div style={{ maxWidth: 680 }}>
      <h1 style={{ marginTop: 0 }}>State, Events & Re-rendering</h1>
      <CounterDemo />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search tasks (lifted state)..."
        style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #334155', background: '#1e293b', color: '#fff', marginBottom: 16 }}
      />
      {filtered.map((task) => (
        <div
          key={task.id}
          onClick={() => setSelectedId(task.id)}
          style={{
            background: selectedId === task.id ? '#312e81' : '#1e293b',
            padding: '12px 16px',
            borderRadius: 10,
            marginBottom: 8,
            display: 'flex',
            justifyContent: 'space-between',
            cursor: 'pointer',
          }}
        >
          <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</span>
          <button onClick={(e) => { e.stopPropagation(); toggleTask(task.id) }}>
            {task.done ? 'Undo' : 'Done'}
          </button>
        </div>
      ))}
    </div>
  )
}

import { useState } from 'react'
import styles from './Button.module.css'
import { TaskEditor } from './TaskEditor'

interface Task { id: string; title: string; urgent?: boolean; done: boolean }

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', title: 'Fix header alignment', urgent: true, done: false },
    { id: 't2', title: 'Add Tailwind CSS v4', done: true },
    { id: 't3', title: 'Audit stable keys in lists', done: false },
  ])
  const [selected, setSelected] = useState<Task>(tasks[0])

  function addAtTop() {
    const next: Task = { id: 't' + Date.now(), title: 'New urgent task', urgent: true, done: false }
    setTasks((prev) => [next, ...prev])
  }

  return (
    <div style={{ maxWidth: 680 }}>
      <h1 style={{ marginTop: 0 }}>Conditional Rendering, Lists & Keys</h1>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
        <button className={styles.primary} onClick={addAtTop}>Add at Top</button>
        {tasks.length > 0 && <span style={{ color: '#94a3b8' }}>{tasks.length} tasks</span>}
      </div>
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => setSelected(task)}
            style={{ background: '#1e293b', padding: '12px 16px', borderRadius: 10, marginBottom: 8, display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
          >
            <span>
              {task.title}{' '}
              {task.urgent && <strong style={{ color: '#f87171', marginLeft: 8 }}>URGENT</strong>}
            </span>
            <span style={{ color: task.done ? '#4ade80' : '#fbbf24' }}>
              {task.done ? 'Done' : 'Open'}
            </span>
          </div>
        ))
      )}
      <TaskEditor key={selected.id} initialTitle={selected.title} />
    </div>
  )
}

import { useState } from 'react'
import { TaskForm } from './components/TaskForm'

export default function App() {
  const [tasks, setTasks] = useState<string[]>([])
  return (
    <main>
      <h1>Testing &amp; Accessibility</h1>
      <p style={{ color: '#94a3b8' }}>Run <code>npx vitest run</code> to test the form.</p>
      <TaskForm onAdd={(t, p) => setTasks((x) => [...x, `${t} (${p})`])} />
      <ul>{tasks.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </main>
  )
}

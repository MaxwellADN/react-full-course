import { useActionState, useOptimistic, useState } from 'react'
import SubmitButton from './components/SubmitButton'

interface Task {
  id: number
  title: string
  pending?: boolean
}

interface FormState {
  error?: string
  result?: string
}

const MAX = 60
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function App() {
  const [draft, setDraft] = useState('')
  const [tasks, setTasks] = useState<Task[]>([{ id: 1, title: 'Learn React 19 actions' }])

  // Optimistic list: shows the new task instantly, reverts if the action throws/finishes.
  const [optimisticTasks, addOptimistic] = useOptimistic(
    tasks,
    (current, title: string): Task[] => [...current, { id: -Date.now(), title, pending: true }],
  )

  async function createTask(_prev: FormState, formData: FormData): Promise<FormState> {
    const title = String(formData.get('title') ?? '').trim()
    if (title.length < 3) return { error: 'Title must be at least 3 characters.' }

    addOptimistic(title)
    await sleep(1200) // pretend network call
    if (title.toLowerCase().includes('fail')) return { error: 'Server rejected that title.' }

    setTasks((t) => [...t, { id: Date.now(), title }])
    setDraft('')
    return { result: `Created “${title}”` }
  }

  const [state, formAction] = useActionState(createTask, {})

  return (
    <>
      <h1>Forms &amp; Actions</h1>
      <p>Controlled input, <code>&lt;form action&gt;</code>, useActionState &amp; useOptimistic.</p>

      <form action={formAction} className="card">
        <label htmlFor="title">New task</label>
        <div className="row" style={{ margin: '8px 0' }}>
          <input
            id="title"
            name="title"
            value={draft}
            maxLength={MAX}
            onChange={(e) => setDraft(e.target.value)}
            placeholder='Try "fail" to see an error'
            style={{ flex: 1 }}
          />
          <SubmitButton label="Add task" />
        </div>
        <span className="muted" aria-live="polite">{draft.length}/{MAX} characters</span>
        {state.error && <p className="error" role="alert">{state.error}</p>}
        {state.result && <p className="ok" role="status">{state.result}</p>}
      </form>

      <h2>Tasks ({optimisticTasks.length})</h2>
      <ul className="card">
        {optimisticTasks.map((t) => (
          <li key={t.id} className={t.pending ? 'pending' : ''}>
            <span>{t.title}</span>
            {t.pending && <span className="muted">saving…</span>}
          </li>
        ))}
      </ul>
    </>
  )
}

import { useState, type FormEvent } from 'react'

interface Props {
  onAdd: (title: string, priority: string) => void
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Title is required')
      setStatus('')
      return
    }
    onAdd(title.trim(), priority)
    setError('')
    setStatus(`Added "${title.trim()}"`)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="New task">
      <div style={{ margin: '12px 0' }}>
        <label htmlFor="title">Title</label>
        <br />
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? 'title-error' : undefined}
        />
        {error && (
          <p id="title-error" role="alert" style={{ color: '#f87171', margin: '4px 0' }}>
            {error}
          </p>
        )}
      </div>
      <div style={{ margin: '12px 0' }}>
        <label htmlFor="priority">Priority</label>
        <br />
        <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button type="submit">Add task</button>
      {/* Polite live region: screen readers announce status without stealing focus */}
      <p aria-live="polite" role="status" style={{ color: '#4ade80' }}>
        {status}
      </p>
    </form>
  )
}

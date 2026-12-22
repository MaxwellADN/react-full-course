import { useState } from 'react'

export function TaskEditor({ initialTitle }: { initialTitle: string }) {
  const [draft, setDraft] = useState(initialTitle)
  return (
    <div style={{ background: '#1e293b', padding: 16, borderRadius: 12, marginTop: 16 }}>
      <label style={{ display: 'block', marginBottom: 8, color: '#94a3b8' }}>
        Edit task (state resets cleanly when key changes):
      </label>
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#0f172a', color: '#fff', border: '1px solid #334155' }}
      />
    </div>
  )
}
